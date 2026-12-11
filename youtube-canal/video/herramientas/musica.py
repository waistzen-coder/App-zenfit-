"""Música de fondo y efectos de sonido ORIGINALES, sintetizados desde cero.

No usa muestras ni bancos de sonido de nadie: no hay derechos de terceros ni
reclamaciones de Content ID posibles. Para otra melodía, cambia SEMILLA o los
acordes.

Uso (desde youtube-canal/video):
    python herramientas/musica.py

Crea public/musica/fondo.wav y public/sfx/*.wav
"""

import subprocess
import wave
from pathlib import Path

import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
SR = 48000
SEMILLA = 7
rng = np.random.default_rng(SEMILLA)


def nota(n: str) -> float:
    """'A4' -> 440.0 · admite sostenidos ('G#3')."""
    nombres = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}
    semis = nombres[n[0]] + (1 if "#" in n else 0)
    octava = int(n[-1])
    return 440.0 * 2 ** ((semis + 12 * (octava - 4)) / 12)


def t_(dur):
    return np.arange(int(dur * SR)) / SR


def pulsada(f, dur, brillo=1.0):
    """Cuerda pulsada tipo lira: armónicos que se apagan antes cuanto más agudos."""
    t = t_(dur)
    s = np.zeros_like(t)
    for h in range(1, 9):
        fh = f * h * (1 + 0.0008 * h * h)
        s += (brillo ** (h - 1)) / h ** 1.3 * np.sin(2 * np.pi * fh * t) * np.exp(-t * (2.2 + 1.6 * h))
    ataque = np.minimum(1, t / 0.004)
    return s * ataque


def bajo(f, dur):
    t = t_(dur)
    tri = 2 * np.abs(2 * ((f * t) % 1) - 1) - 1
    return (0.8 * tri + 0.5 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3.0) * np.minimum(1, t / 0.006)


def colchon(fs, dur):
    """Acorde sostenido suave (sierras desafinadas filtradas)."""
    t = t_(dur)
    s = np.zeros_like(t)
    for f in fs:
        for d in (-0.15, 0.15):
            s += 2 * ((f * (1 + d / 100) * t) % 1) - 1
    # filtro paso bajo de un polo, vectorizado por bloques no hace falta: suavizado por media móvil
    k = 40
    s = np.convolve(s, np.ones(k) / k, mode="same")
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.4)
    return s * env / (len(fs) * 2)


def bombo(dur=0.35):
    t = t_(dur)
    f = 45 + 110 * np.exp(-t * 30)
    fase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(fase) * np.exp(-t * 9)


def palmas(dur=0.18):
    t = t_(dur)
    ruido = rng.standard_normal(len(t))
    ruido = ruido - np.convolve(ruido, np.ones(6) / 6, mode="same")  # quita graves
    env = np.exp(-t * 28) * (1 + 0.6 * np.exp(-((t - 0.012) ** 2) / 1e-5))
    return ruido * env * 0.5


def maraca(dur=0.06):
    t = t_(dur)
    ruido = rng.standard_normal(len(t))
    ruido = ruido - np.convolve(ruido, np.ones(3) / 3, mode="same")
    return ruido * np.exp(-t * 70) * 0.25


def poner(pista, sonido, seg, vol=1.0):
    i = int(seg * SR)
    fin = min(len(pista), i + len(sonido))
    if i < len(pista):
        pista[i:fin] += sonido[: fin - i] * vol


def guardar(ruta: Path, estereo: np.ndarray):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    estereo = estereo / (np.max(np.abs(estereo)) + 1e-9) * 0.89
    datos = (np.clip(estereo, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(ruta), "wb") as w:
        w.setnchannels(2 if estereo.ndim == 2 else 1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(datos.tobytes())


def musica_fondo():
    bpm = 104
    negra = 60 / bpm
    compas = 4 * negra
    # Cadencia andaluza (La menor · Sol · Fa · Mi): suena mediterránea y antigua.
    acordes = [
        ("A2", ["A3", "C4", "E4"]),
        ("G2", ["G3", "B3", "D4"]),
        ("F2", ["F3", "A3", "C4"]),
        ("E2", ["E3", "G#3", "B3"]),
    ]
    patrones = [[0, 2, 1, 2, 0, 2, 1, 2], [0, 1, 2, 3, 2, 1, 2, 3], [3, 2, 1, 2, 0, 2, 1, 0]]
    compases = 32
    dur = compases * compas + 2
    izq = np.zeros(int(dur * SR))
    der = np.zeros(int(dur * SR))
    for c in range(compases):
        seccion = c // 8
        raiz, notas = acordes[c % 4]
        t0 = c * compas
        tonos = notas + [notas[0].replace(notas[0][-1], str(int(notas[0][-1]) + 1))]
        patron = patrones[(c // 4) % len(patrones)]
        for k, idx in enumerate(patron):
            f = nota(tonos[idx]) * 2
            pan = 0.35 + 0.3 * (k % 2)
            s = pulsada(f, negra * 1.8, brillo=0.85) * (0.55 if k % 2 else 0.7)
            poner(izq, s, t0 + k * negra / 2, 1 - pan)
            poner(der, s, t0 + k * negra / 2, pan)
        b = bajo(nota(raiz), negra * 1.6)
        for pulso in (0, 2, 3.5):
            poner(izq, b, t0 + pulso * negra, 0.55)
            poner(der, b, t0 + pulso * negra, 0.55)
        pad = colchon([nota(n) for n in notas], compas + 0.3)
        poner(izq, pad, t0, 0.22)
        poner(der, pad, t0, 0.22)
        if seccion >= 1:
            for pulso in (0, 2):
                poner(izq, bombo(), t0 + pulso * negra, 0.8)
                poner(der, bombo(), t0 + pulso * negra, 0.8)
        if seccion >= 2:
            for pulso in (1, 3):
                poner(izq, palmas(), t0 + pulso * negra, 0.45)
                poner(der, palmas(), t0 + pulso * negra, 0.5)
        for semi in range(8):
            m = maraca()
            v = 0.5 if semi % 2 else 0.25
            poner(izq if semi % 2 else der, m, t0 + semi * negra / 2, v)
    # Eco suave para darle espacio.
    retardo = int(negra * 0.75 * SR)
    for canal, otro in ((izq, der), (der, izq)):
        eco = np.zeros_like(canal)
        eco[retardo:] = otro[:-retardo] * 0.22
        canal += eco
    estereo = np.stack([izq, der], axis=1)
    destino = RAIZ / "public" / "musica" / "fondo.wav"
    tmp = destino.with_suffix(".tmp.wav")
    guardar(tmp, estereo)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af",
                    "afade=t=out:st=%.2f:d=2,loudnorm=I=-16:TP=-1.5" % (dur - 2.2),
                    "-ar", str(SR), str(destino)], check=True)
    tmp.unlink()
    print(f"musica/fondo.wav · {dur:.1f} s · {bpm} bpm")


def efectos():
    d = RAIZ / "public" / "sfx"
    # whoosh: ruido que barre de grave a agudo
    t = t_(0.38)
    ruido = rng.standard_normal(len(t))
    corte = 0.02 + 0.5 * (t / t[-1]) ** 1.5
    y, s = 0.0, np.zeros_like(ruido)
    for i, x in enumerate(ruido):
        y += corte[i] * (x - y)
        s[i] = y
    s = s - np.convolve(s, np.ones(30) / 30, mode="same")
    env = np.clip(np.sin(np.pi * t / t[-1]), 0, 1) ** 1.5
    guardar(d / "whoosh.wav", s * env)

    # pop: burbuja corta
    t = t_(0.09)
    f = 380 + 900 * (t / t[-1])
    guardar(d / "pop.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45))

    # moneda: dos tintineos metálicos
    t = t_(0.5)
    clin = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in
               ((2093, 9), (2637, 11), (3520, 14), (4699, 18), (6272, 24)))
    s = np.zeros(int(0.62 * SR))
    poner(s, clin, 0, 1)
    poner(s, clin * 0.7, 0.09, 1)
    guardar(d / "moneda.wav", s)

    # golpe: sello que cae (grave + chasquido)
    t = t_(0.45)
    f = 42 + 150 * np.exp(-t * 22)
    grave = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
    chas = rng.standard_normal(len(t)) * np.exp(-t * 60) * 0.5
    guardar(d / "golpe.wav", np.tanh(1.6 * (grave + chas)))

    # ding: campanita para el "sígueme"
    t = t_(1.2)
    s = sum(a * np.sin(2 * np.pi * 1318.5 * r * t) * np.exp(-t * k) for a, r, k in
            ((1, 1, 3), (0.5, 2.0, 5), (0.35, 2.76, 7), (0.2, 5.4, 11)))
    guardar(d / "ding.wav", s)

    # tic: para contadores
    t = t_(0.025)
    guardar(d / "tic.wav", np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 300))

    # boing: muelle cómico
    t = t_(0.55)
    f = 180 + 120 * np.exp(-t * 4) * np.sin(2 * np.pi * 14 * t)
    guardar(d / "boing.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5))

    # zas: golpe de palo (cómico, seco)
    t = t_(0.2)
    s = rng.standard_normal(len(t)) * np.exp(-t * 40)
    s = np.convolve(s, np.ones(8) / 8, mode="same") + 0.6 * np.sin(2 * np.pi * 220 * t) * np.exp(-t * 30)
    guardar(d / "zas.wav", s)
    print("sfx: whoosh, pop, moneda, golpe, ding, tic, boing, zas")


if __name__ == "__main__":
    musica_fondo()
    efectos()
