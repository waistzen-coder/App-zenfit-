"""Publica un reel en YouTube, TikTok, Instagram y Facebook con la API de Upload-Post.

Uso (desde youtube-canal/video):
    python herramientas/publicar.py comprobar
        Comprueba la clave, el plan, las subidas que quedan, las cuentas conectadas y lo que ya está programado.

    python herramientas/publicar.py estadisticas --perfil Asivivian
        Nombre del canal y datos de cada vídeo que hay en él ahora mismo, también los subidos a mano,
        y aviso de los que subimos y ya no están. Míralo antes de hacer un reel: el canal puede haber cambiado.

    python herramientas/publicar.py r01-sueldo --perfil asivivian --redes youtube,instagram,facebook
        Publica ya en esas redes (tiktok exige plan de pago en Upload-Post).

    python herramientas/publicar.py r01-sueldo --perfil asivivian --redes youtube --privado
        Prueba: YouTube en privado y TikTok solo para ti (Instagram y Facebook no tienen modo privado).

    python herramientas/publicar.py r02-cerveza --perfil asivivian --redes youtube,instagram --programar "2026-12-13 20:00"
        Programa la publicación (hora de Madrid).

    python herramientas/publicar.py ficha r05-banos --programar "2026-12-17 20:00"
        Sin Upload-Post: escribe out/<reel>-subir.txt, con los textos listos para subirlo a mano en
        YouTube Studio o para pegárselo a Claude en tu ordenador (ver SUBIR-DESDE-TU-ORDENADOR.md).

Textos: src/reels/<reel>/publicar.json. Vídeo y portada: out/<reel>.mp4 y out/<reel>-portada.png.
Resultado de cada publicación: out/publicaciones.jsonl.

Clave: en la nube la pone el proxy de la sesión (no hace falta nada). En tu ordenador,
exporta UPLOAD_POST_API_KEY antes de ejecutar.
"""

import argparse
import json
import mimetypes
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from datetime import datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://api.upload-post.com/api"
REDES = {"youtube", "tiktok", "instagram", "facebook"}
ZONA = "Europe/Madrid"


def cabeceras() -> dict:
    # En la sesión en la nube el proxy sustituye este valor por la clave guardada.
    clave = os.environ.get("UPLOAD_POST_API_KEY", "la-pone-el-proxy")
    return {"Authorization": f"Apikey {clave}"}


def pedir(metodo: str, ruta: str, cuerpo: bytes | None = None, tipo: str | None = None, espera: int = 60) -> tuple[int, dict]:
    h = cabeceras()
    if tipo:
        h["Content-Type"] = tipo
    req = urllib.request.Request(f"{API}{ruta}", data=cuerpo, method=metodo, headers=h)
    try:
        with urllib.request.urlopen(req, timeout=espera) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        texto = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(texto)
        except json.JSONDecodeError:
            return e.code, {"message": texto[:500]}


def multipart(campos: list[tuple[str, str]], archivos: list[tuple[str, Path]]) -> tuple[bytes, str]:
    limite = f"----asivivian{uuid.uuid4().hex}"
    partes: list[bytes] = []
    for nombre, valor in campos:
        partes.append(f'--{limite}\r\nContent-Disposition: form-data; name="{nombre}"\r\n\r\n'.encode() + valor.encode() + b"\r\n")
    for nombre, ruta in archivos:
        mime = mimetypes.guess_type(ruta.name)[0] or "application/octet-stream"
        partes.append(
            f'--{limite}\r\nContent-Disposition: form-data; name="{nombre}"; filename="{ruta.name}"\r\nContent-Type: {mime}\r\n\r\n'.encode()
            + ruta.read_bytes() + b"\r\n"
        )
    partes.append(f"--{limite}--\r\n".encode())
    return b"".join(partes), f"multipart/form-data; boundary={limite}"


def comprobar() -> None:
    codigo, yo = pedir("GET", "/uploadposts/me")
    if codigo != 200:
        sys.exit(f"La clave no funciona ({codigo}): {yo.get('message', yo)}")
    uso = yo.get("api_usage") or {}
    limite = "sin límite" if uso.get("unlimited") else f"{uso.get('remaining')} de {uso.get('limit')} (se renuevan {uso.get('resets_at')})"
    print(f"Clave correcta. Plan: {yo.get('plan')}. Subidas que quedan este mes: {limite}")
    codigo, usuarios = pedir("GET", "/uploadposts/users")
    if codigo != 200:
        sys.exit(f"No pude leer los perfiles ({codigo}): {usuarios.get('message', usuarios)}")
    perfiles = usuarios.get("profiles") or []
    if not perfiles:
        print("No hay perfiles. Crea uno en app.upload-post.com/manage-users y conecta tus redes.")
    for p in perfiles:
        cuentas = p.get("social_accounts") or {}
        partes = []
        for red, c in cuentas.items():
            if not c:
                continue
            nombre = c.get("handle") or c.get("display_name") or "" if isinstance(c, dict) else ""
            aviso = " (hay que reconectarla)" if isinstance(c, dict) and c.get("reauth_required") else ""
            partes.append(f"{red} {nombre}".strip() + aviso)
        print(f"Perfil «{p.get('username')}»: {', '.join(partes) or 'ninguna red conectada'}")
        codigo, prog = pedir("GET", "/uploadposts/schedule?" + urllib.parse.urlencode({"profile_username": p.get("username")}))
        if codigo == 200:
            for job in sorted(prog.get("scheduled_posts") or [], key=lambda j: j.get("scheduled_date") or ""):
                cuando = (job.get("original_scheduled_str") or job.get("scheduled_date") or "?").replace("T", " ")[:16]
                print(f"  Programado {cuando} (Madrid): {job.get('source_filename')} en {', '.join(job.get('platforms') or [])} · job {job.get('job_id')}")


def cancelar(job: str) -> None:
    """Cancela una publicación programada. Si aún no ha empezado, Upload-Post devuelve la subida al cupo del mes."""
    codigo, r = pedir("DELETE", f"/uploadposts/schedule/{urllib.parse.quote(job)}")
    if codigo != 200 or not r.get("success"):
        sys.exit(f"No se pudo cancelar ({codigo}): {r.get('error') or r.get('message') or r}")
    print(f"Cancelada. Subidas devueltas al cupo: {r.get('credits_refunded', '?')}")


def en_el_canal(perfil: str) -> list[dict]:
    """Lo que hay de verdad en el canal ahora mismo, también lo subido a mano."""
    ids, cursor = [], None
    while True:
        q = {"platform": "youtube", "user": perfil} | ({"cursor": cursor} if cursor else {})
        codigo, d = pedir("GET", "/uploadposts/media?" + urllib.parse.urlencode(q))
        if codigo != 200 or not d.get("success"):
            sys.exit(f"No pude leer los vídeos del canal ({codigo}): {d.get('error') or d.get('message') or d}")
        ids += [v["id"] for v in d.get("media") or []]
        pag = d.get("pagination") or {}
        siguiente = pag.get("next_cursor")
        if not pag.get("has_more") or not siguiente or siguiente == cursor:
            break
        cursor = siguiente
    videos = []
    for k in range(0, len(ids), 50):
        codigo, d = pedir("GET", "/uploadposts/youtube/videos?" + urllib.parse.urlencode({"user": perfil, "ids": ",".join(ids[k:k + 50])}))
        if codigo != 200 or not d.get("success"):
            sys.exit(f"No pude leer los detalles de los vídeos ({codigo}): {d.get('error') or d.get('message') or d}")
        videos += d.get("items") or []
    return videos


def estadisticas(perfil: str) -> None:
    """Datos de cada vídeo que hay en el canal, y aviso de los que subimos y ya no están."""
    codigo, hist = pedir("GET", "/uploadposts/history?" + urllib.parse.urlencode({"profile_username": perfil, "platform": "youtube"}))
    if codigo != 200:
        sys.exit(f"No pude leer el historial ({codigo}): {hist.get('message', hist)}")
    subidos = {h["platform_post_id"]: (h.get("request_id") or h["platform_post_id"]).rsplit("-", 1)[0]
               for h in hist.get("history") or [] if h.get("platform_post_id")}
    videos = en_el_canal(perfil)
    nombre = videos[0]["snippet"].get("channelTitle") if videos else "(sin vídeos)"
    print(f"Canal: {nombre} · {len(videos)} vídeos ahora mismo")
    print(f"{'publicado':16} {'estado':8} {'vistas':>7} {'me gusta':>9} {'coment.':>8} {'% gusta':>8} {'vista media':>14} {'subs':>5}  vídeo")
    for v in sorted(videos, key=lambda v: v["snippet"].get("publishedAt") or ""):
        vid, sn = v["id"], v["snippet"]
        cuando = (sn.get("publishedAt") or "")[:16].replace("T", " ")
        estado = {"public": "público", "private": "privado", "unlisted": "oculto"}.get((v.get("status") or {}).get("privacyStatus"), "?")
        titulo = subidos.get(vid) or (sn.get("title") or vid)[:60]
        codigo, d = pedir("GET", "/uploadposts/post-analytics?" + urllib.parse.urlencode({"platform_post_id": vid, "platform": "youtube", "user": perfil}))
        yt = (d.get("platforms") or {}).get("youtube") or {}
        m = yt.get("post_metrics") or {}
        if not m:  # sin métricas no son cero vistas: se dice por qué no se han podido leer
            print(f"{cuando:16} {estado:8} SIN DATOS: {yt.get('post_metrics_error') or d.get('message') or f'respuesta {codigo}'}  {titulo}")
            continue
        vistas, gusta = m.get("views") or 0, m.get("likes") or 0
        media, parte = m.get("average_view_duration_seconds"), m.get("average_view_percentage")
        pct = f"{100 * gusta / vistas:.1f} %" if vistas else "-"
        vista = f"{media:.0f} s ({parte:.0f} %)" if media and parte else f"{media:.0f} s" if media else "-"
        print(f"{cuando:16} {estado:8} {vistas:>7} {gusta:>9} {m.get('comments') or 0:>8} {pct:>8} {vista:>14} {m.get('subscribers_gained') or 0:>5}  {titulo}")
        for aviso in m.get("warnings") or []:
            print(f"    aviso: {aviso}")
    faltan = [r for vid, r in subidos.items() if vid not in {v["id"] for v in videos}]
    if faltan:
        print(f"AVISO: {len(faltan)} vídeos que subimos ya no están en el canal: {', '.join(faltan)}")


def portada_jpg(reel: str) -> Path:
    png = RAIZ / "out" / f"{reel}-portada.png"
    jpg = RAIZ / "out" / f"{reel}-portada.jpg"
    if not png.exists():
        sys.exit(f"Falta {png}: ejecuta antes node herramientas/render.mjs {reel}")
    if not jpg.exists() or jpg.stat().st_mtime < png.stat().st_mtime:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(png), "-q:v", "3", str(jpg)], check=True)
    return jpg


def publicar(reel: str, perfil: str, redes: list[str], privado: bool, programar: str | None) -> None:
    video = RAIZ / "out" / f"{reel}.mp4"
    textos_ruta = RAIZ / "src" / "reels" / reel / "publicar.json"
    if not video.exists():
        sys.exit(f"Falta {video}: ejecuta antes node herramientas/render.mjs {reel}")
    if not textos_ruta.exists():
        sys.exit(f"Falta {textos_ruta}")
    t = json.loads(textos_ruta.read_text(encoding="utf-8"))
    portada = portada_jpg(reel)
    pedido = f"{reel}-{datetime.now():%Y%m%d%H%M%S}"

    campos: list[tuple[str, str]] = [
        ("user", perfil),
        ("title", t["titulo"]),
        ("description", t["descripcion"]),
        ("async_upload", "true"),
        ("request_id", pedido),
        ("first_comment", t["comentario"]),
    ]
    campos += [("platform[]", r) for r in redes]
    archivos: list[tuple[str, Path]] = [("video", video)]

    if "youtube" in redes:
        campos += [
            ("youtube_title", t["titulo"]),
            ("youtube_description", t["descripcion"]),
            ("categoryId", "27"),  # Educación
            ("privacyStatus", "private" if privado else "public"),
            ("selfDeclaredMadeForKids", "false"),
            # Dibujos animados: no es realista. Las fotos hechas con IA (reels POV) sí se declaran.
            ("containsSyntheticMedia", "true" if t.get("ia_realista") else "false"),
            ("defaultLanguage", "es"),
            ("defaultAudioLanguage", "es-ES"),
        ]
        campos += [("tags[]", tag) for tag in t.get("tags", [])]
    if "tiktok" in redes:
        campos += [
            ("tiktok_title", t["tiktok"]),
            ("is_aigc", "true"),  # la voz es sintética: etiqueta de IA por precaución
            ("cover_timestamp", "500"),
        ]
        if privado:
            campos.append(("privacy_level", "SELF_ONLY"))
    if "instagram" in redes:
        campos += [("instagram_description", t["instagram"]), ("media_type", "REELS"), ("share_to_feed", "true")]
        archivos.append(("cover_image", portada))
    if "facebook" in redes:
        campos += [
            ("facebook_title", t["facebook_titulo"]),
            ("facebook_description", t["instagram"]),
            ("facebook_media_type", "REELS"),
        ]
        archivos.append(("facebook_thumbnail", portada))
    if programar:
        fecha = datetime.strptime(programar, "%Y-%m-%d %H:%M")
        campos += [("scheduled_date", fecha.strftime("%Y-%m-%dT%H:%M:%S")), ("timezone", ZONA)]

    cuerpo, tipo = multipart(campos, archivos)
    print(f"Subiendo {video.name} ({len(cuerpo) / 1e6:.1f} MB) a {', '.join(redes)}{' en privado' if privado else ''}…")
    codigo, r = pedir("POST", "/upload", cuerpo, tipo, espera=600)
    registro = RAIZ / "out" / "publicaciones.jsonl"
    with registro.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"reel": reel, "redes": redes, "privado": privado, "programado": programar, "codigo": codigo, "respuesta": r}, ensure_ascii=False) + "\n")
    if codigo not in (200, 202) or not r.get("success"):
        sys.exit(f"Upload-Post rechazó la subida ({codigo}): {r.get('message', r)}")
    if programar and r.get("job_id"):
        print(f"Programado para {programar} ({ZONA}). job_id={r['job_id']}")
        return
    if r.get("results"):
        mostrar(r["results"])
        return
    seguir(r.get("request_id") or pedido)


def mostrar(resultados: dict) -> None:
    for red, res in resultados.items():
        if res.get("success"):
            print(f"  ✔ {red}: {res.get('url') or res.get('post_url') or 'publicado'}")
        elif res.get("skipped"):
            print(f"  – {red}: no está conectada en este perfil")
        else:
            print(f"  ✘ {red}: {res.get('error') or res.get('message') or res}")


def seguir(peticion: str) -> None:
    print(f"En proceso (request_id={peticion}). Esperando a las redes…")
    for _ in range(90):
        time.sleep(20)
        codigo, s = pedir("GET", f"/uploadposts/status?request_id={urllib.parse.quote(peticion)}")
        estado = s.get("status")
        if estado in ("completed", "failed", "retryable", "not_found") or codigo >= 400:
            print(f"Estado: {estado}")
            resultados = s.get("results") or {}
            if isinstance(resultados, list):
                resultados = {x.get("platform", str(i)): x for i, x in enumerate(resultados)}
            mostrar(resultados)
            return
    print("Sigue en proceso; mira el estado más tarde en app.upload-post.com.")


def ficha(reel: str, programar: str | None) -> None:
    """Textos para subir el reel sin Upload-Post: a mano en YouTube Studio o con Claude en el ordenador del usuario."""
    datos = json.loads((RAIZ / "src/reels" / reel / "publicar.json").read_text())
    cuando = f"Programar para el {programar} (hora de Madrid)" if programar else "Publicar ya (Pública)"
    texto = f"""Sube a mi canal de YouTube el vídeo {reel}.mp4, que está en mi carpeta Descargas.
Usa YouTube Studio (studio.youtube.com) en mi navegador, donde ya tengo la sesión iniciada.
No inicies sesión, no cambies contraseñas ni ajustes del canal, y no abras otras webs.

1. Crear > Subir vídeos > elige {reel}.mp4.
2. Título (cópialo tal cual):
{datos["titulo"]}
3. Descripción (cópiala tal cual):
{datos["descripcion"]}
4. Público: «No, no es contenido creado para niños».
5. «Mostrar más»: en «Contenido alterado o sintético» {"marca SÍ (las imágenes son realistas y están hechas con IA)" if datos.get("ia_realista") else "marca No (son dibujos y la voz no imita a nadie real)"}.
   Etiquetas: {", ".join(datos.get("tags", []))}
6. Elementos del vídeo: en «Vídeo relacionado» elige el Short del canal con más visualizaciones
   (así quien termina este pasa a otro tuyo). Comprobaciones: sigue sin cambiar nada.
7. Visibilidad: {cuando}.
8. Antes de pulsar el último botón (Programar o Publicar), enséñame un resumen y espera a que te diga que sí.
9. Cuando esté subido, deja este comentario y fíjalo (en YouTube Studio > Comentarios, o en el vídeo cuando ya sea público):
{datos.get("comentario", "")}

--- Para que lo empuje el algoritmo (esto lo haces tú) ---
· La primera hora después de publicarse, contesta a cada comentario, mejor con una pregunta:
  cada respuesta cuenta como otro comentario y el vídeo se enseña a más gente.
· No lo borres ni lo vuelvas a subir si arranca lento: muchos Shorts despegan a los 2-3 días.
· Súbelo también a TikTok y a Instagram Reels el mismo día (mismo archivo, son tres oportunidades):

TikTok:
{datos.get("tiktok", "")}

Instagram Reels:
{datos.get("instagram", "")}
"""
    salida = RAIZ / "out" / f"{reel}-subir.txt"
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_text(texto)
    print(f"Ficha lista: {salida}")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("reel", help="comprobar, estadisticas, ficha, cancelar, o el reel a publicar (p. ej. r01-sueldo)")
    ap.add_argument("nombre", nargs="?", help="con ficha: el reel (p. ej. r05-banos); con cancelar: el job de comprobar")
    ap.add_argument("--perfil", help="nombre del perfil en Upload-Post")
    ap.add_argument("--redes", default="youtube,instagram,facebook", help="lista separada por comas")
    ap.add_argument("--privado", action="store_true", help="prueba: YouTube privado y TikTok solo para ti")
    ap.add_argument("--programar", help='fecha y hora de Madrid, "AAAA-MM-DD HH:MM"')
    a = ap.parse_args()
    if a.reel == "comprobar":
        comprobar()
        return
    if a.reel == "ficha":
        if not a.nombre:
            sys.exit('Uso: publicar.py ficha <reel> [--programar "AAAA-MM-DD HH:MM"]')
        ficha(a.nombre, a.programar)
        return
    if a.reel == "cancelar":
        if not a.nombre:
            sys.exit("Uso: publicar.py cancelar <job> (el job sale en «comprobar»)")
        cancelar(a.nombre)
        return
    if a.reel == "estadisticas":
        estadisticas(a.perfil or "Asivivian")
        return
    if not a.perfil:
        sys.exit("Falta --perfil (el nombre del perfil que creaste en Upload-Post).")
    redes = [r.strip() for r in a.redes.split(",") if r.strip()]
    if malas := set(redes) - REDES:
        sys.exit(f"Redes desconocidas: {', '.join(sorted(malas))}. Usa: {', '.join(sorted(REDES))}")
    publicar(a.reel, a.perfil, redes, a.privado, a.programar)


if __name__ == "__main__":
    main()
