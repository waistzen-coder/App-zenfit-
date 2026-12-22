"""Genera la voz en off de un reel y su línea de tiempo.

Uso (desde youtube-canal/video):
    python herramientas/voz.py r01-sueldo          # un reel
    python herramientas/voz.py todos               # todos los de src/reels

Lee   src/reels/<reel>/guion.json
Crea  public/<reel>/voz/<escena>-<n>.wav     una pista por frase
      src/reels/<reel>/timeline.json         fotogramas de cada escena, frase y palabra
      out/<reel>.srt                         subtítulos (por si la plataforma los pide)

Voz: por defecto Chatterbox Multilingual (MIT), más expresiva, con el timbre de
herramientas/voces/narrador.wav. Se instala sola en .venv-voz la primera vez. Las
frases que Whisper no entiende bien se vuelven a generar (hasta 3 intentos).
Con "voz": {"motor": "piper", ...} en el guion se usa la voz Piper de antes.

Si existe grabaciones/<reel>/<escena>-<n>.wav (tu propia voz, o una de ElevenLabs),
se usa esa grabación en vez de la voz sintética. Solo se vuelve a sintetizar
una frase cuando cambia su texto o la configuración de la voz.
"""

import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import unicodedata
import urllib.request
import wave
from pathlib import Path

import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
FPS = 30
# Ritmo por defecto (fotogramas). Un guion puede cambiarlo con "ritmo".
RITMO = {"entrada": 3, "entre_frases": 5, "salida": 3}
VOCES_HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main"
VENV_VOZ = RAIZ / ".venv-voz"
# Voz por defecto. Un guion puede cambiar cualquier valor en "voz".
VOZ = {"motor": "chatterbox", "referencia": "dave", "expresividad": 0.6, "expresividad_gancho": 0.8, "cfg": 0.5, "tempo": 1.15}
MIN_EXACTAS = 88  # por debajo, se repite la frase con otra semilla


def ruta_modelo(nombre: str) -> Path:
    carpeta = RAIZ / "herramientas" / "modelos"
    carpeta.mkdir(parents=True, exist_ok=True)
    onnx = carpeta / f"{nombre}.onnx"
    if not onnx.exists():
        idioma, region_voz, calidad = nombre.split("-")[0], nombre.split("-")[1], nombre.split("-")[2]
        familia = idioma.split("_")[0]
        base = f"{VOCES_HF}/{familia}/{idioma}/{region_voz}/{calidad}/{nombre}"
        for ext in (".onnx", ".onnx.json"):
            print(f"  descargando {nombre}{ext}")
            urllib.request.urlretrieve(base + ext, carpeta / f"{nombre}{ext}")
    return onnx


def sintetizar(voz, texto: str, velocidad: float, destino: Path):
    from piper import SynthesisConfig

    crudo = destino.with_suffix(".raw.wav")
    with wave.open(str(crudo), "wb") as w:
        voz.synthesize_wav(texto, w, syn_config=SynthesisConfig(length_scale=velocidad))
    masterizar(crudo, destino)
    crudo.unlink()


def masterizar(origen: Path, destino: Path, tempo: float = 1.0):
    """Quita silencios de los extremos, da cuerpo a la voz y la deja a -16 LUFS."""
    filtro = ",".join(([f"atempo={tempo}"] if tempo != 1.0 else []) + [
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05",
        "areverse",
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08",
        "areverse",
        "highpass=f=70",
        "equalizer=f=180:t=q:w=1:g=2",
        "equalizer=f=3500:t=q:w=1.2:g=2.5",
        "acompressor=threshold=-20dB:ratio=3:attack=5:release=80",
        "loudnorm=I=-16:TP=-1.5:LRA=7",
    ])
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(origen), "-af", filtro,
         "-ar", "48000", "-ac", "1", str(destino)],
        check=True,
    )


def duracion(ruta: Path) -> float:
    with wave.open(str(ruta)) as w:
        return w.getnframes() / w.getframerate()


def cargar_16k(ruta: Path) -> np.ndarray:
    crudo = subprocess.run(
        ["ffmpeg", "-v", "quiet", "-i", str(ruta), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(crudo, np.float32)


def normalizar(p: str) -> str:
    p = unicodedata.normalize("NFD", p.lower())
    return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in p if unicodedata.category(c) != "Mn"))


def tiempos_palabras(whisper, ruta: Path, texto: str, dur: float):
    """Asigna a cada palabra del texto su inicio y fin (segundos).

    Alinea el texto del guion con lo que oye Whisper: las palabras que
    coinciden se quedan con su tiempo exacto y las demás (números escritos
    con cifras, siglas...) se reparten entre sus vecinas por número de letras.
    Devuelve (palabras, porcentaje de palabras con tiempo exacto).
    """
    from difflib import SequenceMatcher

    tokens = texto.split()
    segmentos, _ = whisper.transcribe(cargar_16k(ruta), language="es", word_timestamps=True)
    oidas = [w for s in segmentos for w in s.words if normalizar(w.word)]
    norm_t = [normalizar(t) for t in tokens]
    norm_o = [normalizar(w.word) for w in oidas]
    tiempos = [None] * len(tokens)
    for a, b, n in SequenceMatcher(None, norm_t, norm_o, autojunk=False).get_matching_blocks():
        for k in range(n):
            if norm_t[a + k]:
                tiempos[a + k] = (oidas[b + k].start, oidas[b + k].end)
    exactas = sum(1 for t, n in zip(tiempos, norm_t) if t and n)
    total = max(1, sum(1 for n in norm_t if n))
    ini_hablado = oidas[0].start if oidas else 0.0
    fin_hablado = oidas[-1].end if oidas else dur
    # Rellena los huecos repartiendo el tramo entre la palabra anterior y la siguiente.
    i = 0
    while i < len(tokens):
        if tiempos[i] is not None:
            i += 1
            continue
        j = i
        while j < len(tokens) and tiempos[j] is None:
            j += 1
        desde = tiempos[i - 1][1] if i > 0 else ini_hablado
        hasta = tiempos[j][0] if j < len(tokens) else fin_hablado
        hasta = max(hasta, desde)
        pesos = [max(1, len(norm_t[k])) if norm_t[k] else 0 for k in range(i, j)]
        suma, acum = max(1, sum(pesos)), 0
        for k, p in zip(range(i, j), pesos):
            a = desde + (hasta - desde) * acum / suma
            acum += p
            tiempos[k] = (a, desde + (hasta - desde) * acum / suma)
        i = j
    return [(t, a, b) for t, (a, b) in zip(tokens, tiempos)], round(100 * exactas / total)


def recortar_cola(whisper, ruta: Path, texto: str, margen: float = 0.35) -> float:
    """Corta lo que suena después de la última palabra del guion y devuelve los segundos quitados.

    Chatterbox a veces sigue sonando al acabar la frase: respiraciones, murmullo
    o incluso palabras inventadas. Whisper dice dónde acaba de verdad la frase.
    Si las últimas palabras del guion no coinciden (números escritos con cifras),
    se conservan tantas palabras oídas como palabras del guion falten.
    """
    from difflib import SequenceMatcher

    segmentos, _ = whisper.transcribe(cargar_16k(ruta), language="es", word_timestamps=True)
    oidas = [w for s in segmentos for w in s.words if normalizar(w.word)]
    norm_t = [n for n in (normalizar(t) for t in texto.split()) if n]
    norm_o = [normalizar(w.word) for w in oidas]
    ultima_t = ultima_o = -1
    for a, b, n in SequenceMatcher(None, norm_t, norm_o, autojunk=False).get_matching_blocks():
        if n:
            ultima_t, ultima_o = a + n - 1, b + n - 1
    if ultima_o < 0:
        return 0.0
    faltan = len(norm_t) - 1 - ultima_t
    fin = oidas[min(len(oidas) - 1, ultima_o + faltan)].end + margen
    total = duracion(ruta)
    if total - fin < 0.25:
        return 0.0
    tmp = ruta.with_suffix(".cola.wav")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(ruta), "-t", f"{fin:.3f}",
         "-af", f"afade=t=out:st={max(0.0, fin - 0.12):.3f}:d=0.12", "-ar", "48000", "-ac", "1", str(tmp)],
        check=True,
    )
    tmp.replace(ruta)
    return total - fin


def srt_tiempo(seg: float) -> str:
    ms = int(round(seg * 1000))
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def escribir_srt(timeline, destino: Path):
    bloques = []
    for esc in timeline["escenas"]:
        for lin in esc["lineas"]:
            trozo = []
            for pal in lin["palabras"]:
                trozo.append(pal)
                texto = " ".join(p["t"] for p in trozo)
                corta = pal["t"][-1:] in ".?!…:" or len(texto) > 70
                if corta or pal is lin["palabras"][-1]:
                    bloques.append([trozo[0]["i"] / FPS, (trozo[-1]["f"] + 4) / FPS, texto])
                    trozo = []
    for actual, siguiente in zip(bloques, bloques[1:]):
        actual[1] = min(actual[1], siguiente[0])
    with open(destino, "w", encoding="utf-8") as f:
        for n, (a, b, t) in enumerate(bloques, 1):
            f.write(f"{n}\n{srt_tiempo(a)} --> {srt_tiempo(b)}\n{t}\n\n")


CLAVES_MOMENTO = {"en", "entra", "quitar_en", "en_boton", "en_siguiente", "en_traduccion", "efecto_en"}


def momentos(nodo, ruta=""):
    """Recorre una escena del guion y devuelve todas las palabras de sincronía que usa."""
    if isinstance(nodo, dict):
        for k, v in nodo.items():
            if k in CLAVES_MOMENTO:
                if isinstance(v, str):
                    yield f"{ruta}.{k}", v
                elif isinstance(v, dict) and "palabra" in v:
                    yield f"{ruta}.{k}", v["palabra"]
            elif k != "lineas":
                yield from momentos(v, f"{ruta}.{k}")
    elif isinstance(nodo, list):
        for i, v in enumerate(nodo):
            yield from momentos(v, f"{ruta}[{i}]")


def validar(guion, timeline):
    """Comprueba que cada palabra de sincronía aparece en el texto de su escena."""
    errores = []
    for esc, t in zip(guion["escenas"], timeline["escenas"]):
        dichas = [normalizar(p["t"]) for l in t["lineas"] for p in l["palabras"]]
        for donde, palabra in momentos(esc):
            if not any(d.startswith(normalizar(palabra)) for d in dichas):
                errores.append(f"  escena '{esc['id']}'{donde}: la palabra '{palabra}' no está en su texto")
    return errores


def python_voz() -> Path:
    """Python del entorno de Chatterbox (lo crea la primera vez: unos minutos y varios GB)."""
    py = VENV_VOZ / "bin" / "python"
    if py.exists():
        return py
    print("Instalando Chatterbox en .venv-voz (solo la primera vez)…", flush=True)
    req = RAIZ / "herramientas" / "requirements-voz.txt"
    uv = shutil.which("uv") or ("/root/.local/bin/uv" if Path("/root/.local/bin/uv").exists() else None)
    if uv:
        subprocess.run([uv, "venv", "--python", "3.12", str(VENV_VOZ)], check=True)
        subprocess.run([uv, "pip", "install", "--python", str(py), "-r", str(req)], check=True)
    else:
        subprocess.run(["python3.12", "-m", "venv", str(VENV_VOZ)], check=True)
        subprocess.run([str(py), "-m", "pip", "install", "-r", str(req)], check=True)
    return py


def generar_chatterbox(items, cfg_voz, whisper):
    """items: (ident, texto dicho, texto visible, wav, expresividad). Genera, masteriza y repite las dudosas."""
    ref = RAIZ / "herramientas" / "voces" / f"{cfg_voz['referencia']}.wav"
    mejores = {}
    pendientes = [(it, 1) for it in items]
    for intento in range(3):
        if not pendientes:
            break
        pedido = {
            "referencia": str(ref), "expresividad": cfg_voz["expresividad"], "cfg": cfg_voz["cfg"],
            "items": [{"texto": it[1], "destino": str(it[3].with_suffix(f".i{sem}.raw.wav")), "semilla": sem, "expresividad": it[4]}
                      for it, sem in pendientes],
        }
        print(f"  Chatterbox: {len(pendientes)} frases (intento {intento + 1})", flush=True)
        subprocess.run([str(python_voz()), str(RAIZ / "herramientas" / "voz_chatterbox.py")],
                       input=json.dumps(pedido), text=True, check=True)
        siguientes = []
        for it, sem in pendientes:
            ident, _dicho, visible, wav, _expr = it
            crudo = wav.with_suffix(f".i{sem}.raw.wav")
            candidato = wav.with_suffix(f".i{sem}.wav")
            masterizar(crudo, candidato, cfg_voz["tempo"])
            crudo.unlink()
            quitado = recortar_cola(whisper, candidato, visible)
            if quitado:
                print(f"    {ident}: quito {quitado:.1f} s de cola tras la última palabra", flush=True)
            _, exactas = tiempos_palabras(whisper, candidato, visible, duracion(candidato))
            previo = mejores.get(ident)
            if previo is None or exactas > previo[0]:
                if previo:
                    previo[1].unlink(missing_ok=True)
                mejores[ident] = (exactas, candidato)
            else:
                candidato.unlink()
            if mejores[ident][0] < MIN_EXACTAS and intento < 2:
                siguientes.append((it, sem + 1))
        pendientes = siguientes
    for it in items:
        exactas, ruta = mejores[it[0]]
        ruta.replace(it[3])
        print(f"  voz {it[0]}: {exactas} % de palabras reconocidas")


def procesar(reel, voz_cache, whisper):
    from piper import PiperVoice

    carpeta = RAIZ / "src" / "reels" / reel
    guion = json.loads((carpeta / "guion.json").read_text(encoding="utf-8"))
    ritmo = {**RITMO, **guion.get("ritmo", {})}
    dir_voz = RAIZ / "public" / reel / "voz"
    dir_voz.mkdir(parents=True, exist_ok=True)
    dir_grab = RAIZ / "grabaciones" / reel
    cache_ruta = dir_voz / "cache.json"
    cache = json.loads(cache_ruta.read_text()) if cache_ruta.exists() else {}

    cfg_voz = {**VOZ, **guion.get("voz", {})}
    piper = cfg_voz["motor"] == "piper"
    if piper:
        modelo = cfg_voz["modelo"]
        velocidad = cfg_voz.get("velocidad", 1.0)
        if modelo not in voz_cache:
            voz_cache[modelo] = PiperVoice.load(str(ruta_modelo(modelo)))
        voz = voz_cache[modelo]
        firma_voz = f"{modelo}|{velocidad}"
    else:
        firma_voz = "chatterbox|" + "|".join(str(cfg_voz[k]) for k in ("referencia", "expresividad", "cfg", "tempo"))

    def expresividad(esc, lin):
        # El gancho se dice con más energía que el resto (se puede fijar por frase con "expresividad").
        return lin.get("expresividad") or (cfg_voz["expresividad_gancho"] if esc["tipo"] == "gancho" else cfg_voz["expresividad"])

    def firma_sintetica(esc, lin, dicho):
        if piper:
            return hashlib.md5(f"{firma_voz}|{dicho}".encode()).hexdigest()
        return hashlib.md5(f"{firma_voz}|{expresividad(esc, lin)}|{dicho}".encode()).hexdigest()

    # Primero se generan todas las frases nuevas de Chatterbox de una vez (el modelo tarda en cargar).
    if not piper:
        nuevas = []
        for esc in guion["escenas"]:
            for n, lin in enumerate(esc["lineas"]):
                ident = f"{esc['id']}-{n}"
                wav = dir_voz / f"{ident}.wav"
                dicho = lin.get("voz") or lin["texto"]
                firma = firma_sintetica(esc, lin, dicho)
                if not (dir_grab / f"{ident}.wav").exists() and (cache.get(ident, {}).get("firma") != firma or not wav.exists()):
                    nuevas.append((ident, dicho, lin["texto"], wav, expresividad(esc, lin)))
        if nuevas:
            generar_chatterbox(nuevas, cfg_voz, whisper)
            for ident, *_ in nuevas:
                cache.pop(ident, None)

    cursor = 0
    timeline = {"fps": FPS, "reel": reel, "escenas": []}
    dudosas = []
    for esc in guion["escenas"]:
        inicio_esc = cursor
        cursor += ritmo["entrada"]
        lineas = []
        for n, lin in enumerate(esc["lineas"]):
            ident = f"{esc['id']}-{n}"
            wav = dir_voz / f"{ident}.wav"
            grabada = dir_grab / f"{ident}.wav"
            dicho = lin.get("voz") or lin["texto"]
            if grabada.exists():
                firma = "grabacion:" + hashlib.md5(grabada.read_bytes()).hexdigest()
                if cache.get(ident, {}).get("firma") != firma or not wav.exists():
                    masterizar(grabada, wav)
            else:
                firma = firma_sintetica(esc, lin, dicho)
                if piper and (cache.get(ident, {}).get("firma") != firma or not wav.exists()):
                    print(f"  voz {reel}/{ident}")
                    sintetizar(voz, dicho, velocidad, wav)
            d = duracion(wav)
            previo = cache.get(ident, {})
            if previo.get("firma") == firma and previo.get("texto") == lin["texto"] and "exactas" in previo:
                palabras, exactas = previo["palabras"], previo["exactas"]
            else:
                palabras, exactas = tiempos_palabras(whisper, wav, lin["texto"], d)
                cache[ident] = {"firma": firma, "texto": lin["texto"], "palabras": palabras, "exactas": exactas}
            if exactas < 80:
                dudosas.append(f"{ident} ({exactas} %)")
            frames = math.ceil(d * FPS)
            lineas.append({
                "id": ident,
                "archivo": f"{reel}/voz/{ident}.wav",
                "inicio": cursor,
                "duracion": frames,
                "texto": lin["texto"],
                "palabras": [
                    {"t": t, "i": cursor + int(a * FPS), "f": cursor + max(int(a * FPS) + 1, int(b * FPS))}
                    for t, a, b in palabras
                ],
            })
            # "pausa" (segundos) deja aire después de una frase, para que la animación respire.
            cursor += frames + ritmo["entre_frases"] + round(lin.get("pausa", 0) * FPS)
        cursor += -ritmo["entre_frases"] + ritmo["salida"] + round(esc.get("pausa_final", 0) * FPS)
        timeline["escenas"].append({
            "id": esc["id"], "tipo": esc["tipo"], "inicio": inicio_esc,
            "duracion": cursor - inicio_esc, "lineas": lineas,
        })
    timeline["total"] = cursor

    cache_ruta.write_text(json.dumps(cache, ensure_ascii=False))
    (carpeta / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=1), encoding="utf-8")
    (RAIZ / "out").mkdir(exist_ok=True)
    escribir_srt(timeline, RAIZ / "out" / f"{reel}.srt")
    seg = cursor / FPS
    aviso = "  <- formato corto: apunta a 35-45 s (quita escenas)" if seg > 50 else ""
    print(f"{reel}: {len(timeline['escenas'])} escenas, {cursor} fotogramas = {seg:.1f} s{aviso}")
    if dudosas:
        print("  Sincronía aproximada en:", ", ".join(dudosas))
    errores = validar(guion, timeline)
    if errores:
        print("  ERRORES de sincronía (corrige el guion):")
        print("\n".join(errores))


def main():
    if len(sys.argv) < 2:
        sys.exit("Uso: python herramientas/voz.py <reel>|todos")
    # El almacenamiento "xet" de Hugging Face puede estar bloqueado por la red: descarga normal.
    os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
    from faster_whisper import WhisperModel

    reels = sorted(p.name for p in (RAIZ / "src" / "reels").iterdir() if (p / "guion.json").exists())
    elegidos = reels if sys.argv[1] == "todos" else sys.argv[1:]
    whisper = WhisperModel("small", device="cpu", compute_type="int8")
    voces = {}
    for reel in elegidos:
        procesar(reel, voces, whisper)


if __name__ == "__main__":
    main()
