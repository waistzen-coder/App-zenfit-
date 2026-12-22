"""Música y efectos del reel «Elige un muñequito» (r21-elige), sintetizados desde cero.

La música va atada a la historia: suena la banda entera con 100 vivos y pierde instrumentos según
mueren (palmas, bombo, maracas, bajo…) hasta que solo queda una cajita de música. Dura lo mismo que
el vídeo, para que el bucle no se note.

Uso (después de voz.py):  python herramientas/sonidos_cien.py r21-elige
Crea public/musica/cien.wav y public/sfx/cien_*.wav
"""

import json
import re
import subprocess
import sys
import unicodedata

import numpy as np

from musica import RAIZ, SR, bajo, bombo, guardar, maraca, nota, palmas, poner, pulsada, rng, t_

FPS = 30
NEGRA = 0.5  # 120 pulsos por minuto = 15 fotogramas: el mismo compás al que botan los muñequitos


def momentos(reel):
    """Resuelve los «momentos» del guion igual que el motor: palabra de una frase + retraso."""
    d = RAIZ / "src" / "reels" / reel
    g = json.loads((d / "guion.json").read_text())["escenas"][0]
    tl = json.loads((d / "timeline.json").read_text())
    lineas = tl["escenas"][0]["lineas"]

    def normal(s):
        s = "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))
        return re.sub(r"[^a-z0-9]", "", s)

    r = {}
    for k, m in g["momentos"].items():
        lin = lineas[m.get("linea", 0)]
        i = lin["inicio"]
        if "palabra" in m:
            i = next(p["i"] for p in lin["palabras"] if normal(p["t"]).startswith(normal(m["palabra"])))
        r[k] = i + m.get("retraso", 0)
    return r, tl["total"]


def caja(f, dur=1.6):
    """Cajita de música."""
    t = t_(dur)
    return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * k) for a, h, k in ((1, 1, 3.2), (0.45, 3.0, 7), (0.2, 5.4, 13), (0.12, 8.9, 24))) * np.minimum(1, t / 0.002)


def pizz(f, dur=0.32):
    t = t_(dur)
    s = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (9 + 7 * h)) / h ** 1.1 for h in range(1, 7))
    return s * np.minimum(1, t / 0.003)


def musica(m, total):
    dur = total / FPS
    n = int(round(dur * SR))
    cola = 3 * SR
    izq, der = np.zeros(n + cola), np.zeros(n + cola)
    # Tema propio, pícaro y de puntillas, en la menor (ocho compases de cuatro tiempos, en corcheas).
    tema = [
        "A4 . C5 . E5 . C5 .", "B4 . D5 . G#4 . . .", "A4 . C5 . E5 . A5 .", "G5 F5 E5 D5 E5 . . .",
        "F5 . D5 . A4 . D5 .", "E5 . C5 . A4 . C5 .", "B4 . D5 . F5 . E5 D5", "C5 B4 A4 G#4 A4 . . .",
    ]
    acordes = [("A2", "E3"), ("E2", "G#3"), ("A2", "E3"), ("C3", "G3"), ("D3", "A3"), ("A2", "E3"), ("E2", "B3"), ("A2", "E3")]
    s = lambda k: m[k] / FPS
    tramos = [  # hasta cuándo suena cada capa
        ("banda", 0, s("dientes") - 0.2), ("puntillas", s("dientes") - 0.2, s("e16") - 0.1), ("sin_palmas", s("e16") - 0.1, s("susto") - 0.2),
        ("puntillas", s("susto") - 0.2, s("e26")), ("sin_bombo", s("e26"), s("e36")), ("cuerda", s("e36"), s("e56")), ("cajita", s("e56"), s("e76")),
        ("sola", s("e76"), s("ganador") - 0.05), ("fiesta", s("ganador") + 1.0, s("vuelta")), ("banda", s("vuelta"), dur + 1),
    ]
    capa = lambda t: next((c for c, a, b in tramos if a <= t < b), None)

    def pon(son, t, v, pan=0.5):
        poner(izq, son, t, v * (1.25 - pan))
        poner(der, son, t, v * (0.25 + pan * 1.5) * 0.83)

    corchea = NEGRA / 2
    total_corcheas = int(round(dur / corchea))
    for k in range(total_corcheas):
        t = k * corchea
        c = capa(t)
        if c is None:
            continue
        # El último tramo cuenta hacia atrás desde el final para que el bucle siga el mismo compás.
        q = k if t < s("vuelta") else k - total_corcheas + 64
        compas, pos = (q // 8) % 8, q % 8
        tok = tema[compas].split()[pos]
        raiz, quinta = acordes[compas]
        f = nota(tok) if tok != "." else None
        if c in ("banda", "sin_palmas", "sin_bombo", "cuerda", "fiesta"):
            if f:
                pon(pizz(f), t, 0.9, 0.4)
                if c in ("banda", "fiesta"):
                    pon(caja(f * 2, 0.9), t, 0.28, 0.65)
            if pos % 2 == 0:
                pon(bajo(nota(raiz if pos % 4 == 0 else quinta), 0.4), t, 0.62)
            elif c != "cuerda":
                pon(pulsada(nota(quinta) * 2, 0.3, 0.7), t, 0.24, 0.7)
        if c in ("banda", "sin_palmas", "fiesta") and pos % 4 == 0:
            pon(bombo(), t, 0.8)
        if c in ("banda", "fiesta") and pos % 4 == 2:
            pon(palmas(), t, 0.5)
        if c in ("banda", "sin_palmas", "sin_bombo", "fiesta"):
            pon(maraca(), t, 0.55 if pos % 2 else 0.3, 0.62)
        if c == "puntillas" and pos % 2 == 0:
            pon(pizz(nota(["A3", "G#3", "G3", "F#3"][(pos // 2 + compas) % 4]), 0.25), t, 0.85, 0.35 if pos % 4 else 0.65)
        if c == "cajita" and f:
            pon(caja(f * 2, 1.8), t, 0.5)
        if c == "sola":
            if pos % 4 == 0:  # corazón
                for d in (0, 0.17):
                    pon(bombo(0.3), t + d, 0.75 if d == 0 else 0.5)
            if f and pos % 4 == 0:
                pon(caja(f * 2, 2.2), t, 0.4)
    # Lo que sobra al final se pliega al principio: así el bucle no corta ninguna nota.
    izq[:cola] += izq[n:]
    der[:cola] += der[n:]
    est = np.stack([izq[:n], der[:n]], axis=1)
    est = np.tanh(est * 0.9)
    destino = RAIZ / "public" / "musica" / "cien.wav"
    tmp = destino.with_suffix(".tmp.wav")
    guardar(tmp, est)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "volume=-3dB", "-ar", str(SR), str(destino)], check=True)
    tmp.unlink()
    print(f"musica/cien.wav · {dur:.2f} s")


def barrido(f, k):
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * k


def efectos():
    d = RAIZ / "public" / "sfx"
    # tic: caja china
    t = t_(0.16)
    guardar(d / "cien_tic.wav", (np.sin(2 * np.pi * 1180 * t) + 0.5 * np.sin(2 * np.pi * 1790 * t)) * np.exp(-t * 42))
    # pops de colores (escala pentatónica que baja)
    for k, n in enumerate(["E6", "D6", "C6", "A5", "G5", "E5"]):
        t = t_(0.17)
        f = nota(n) * (0.62 + 0.5 * np.minimum(1, t / 0.035))
        guardar(d / f"cien_pop{k}.wav", barrido(f, np.exp(-t * 26)) + 0.25 * barrido(f * 2, np.exp(-t * 50)))
    # llega la Parca: dos golpes graves y un trémolo
    s = np.zeros(int(1.5 * SR))
    for seg, n in ((0, "A2"), (0.16, "D#3")):
        poner(s, pulsada(nota(n), 1.2, 0.95) + 0.7 * bajo(nota(n) / 2, 1.2), seg, 1)
    t = t_(1.2)
    poner(s, (np.sin(2 * np.pi * nota("A5") * t) + np.sin(2 * np.pi * nota("D#6") * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 15 * t)) * np.exp(-t * 3) * 0.16, 0.16, 1)
    guardar(d / "cien_parca.wav", s)
    # diente: tapón que salta + campanilla
    s = np.zeros(int(0.8 * SR))
    t = t_(0.12)
    poner(s, barrido(240 + 1500 * (t / t[-1]) ** 2, np.exp(-t * 14)), 0, 1)
    poner(s, caja(nota("C7"), 0.6), 0.1, 0.3)
    guardar(d / "cien_diente.wav", s)
    # llanto cómico: «buaaa, buaaa» de trompeta con sordina
    s = np.zeros(int(1.3 * SR))
    for seg, f0, dd in ((0, 466, 0.42), (0.46, 415, 0.75)):
        t = t_(dd)
        f = f0 * (1 - 0.13 * t / dd) * (1 + 0.022 * np.sin(2 * np.pi * 6.5 * t))
        fase = 2 * np.pi * np.cumsum(f) / SR
        boca = 0.3 + 0.7 * np.sin(np.pi * np.minimum(1, t / dd)) ** 0.7
        tono = sum(np.sin(h * fase) / h ** (1.9 - 0.9 * boca) for h in range(1, 9))
        poner(s, tono * boca * np.minimum(1, t / 0.03) * np.minimum(1, (dd - t) / 0.08), seg, 0.4)
    guardar(d / "cien_llanto.wav", s)
    # caída: silbato que baja
    t = t_(0.8)
    f = 1900 * np.exp(-1.35 * t / 0.8) * (1 + 0.012 * np.sin(2 * np.pi * 9 * t))
    guardar(d / "cien_caida.wav", barrido(f, np.minimum(1, t / 0.04) * (0.45 + 0.55 * t / 0.8)))
    # bonk: coco hueco + sartén + golpe grave
    t = t_(0.9)
    coco = barrido(620 * np.exp(-t * 7) + 190, np.exp(-t * 17))
    sarten = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for a, f, k in ((0.4, 523, 6), (0.28, 1244, 8), (0.18, 2010, 11)))
    grave = barrido(45 + 150 * np.exp(-t * 20), np.exp(-t * 8))
    guardar(d / "cien_bonk.wav", np.tanh(1.5 * (coco + sarten * 0.7 + 1.1 * grave)))
    # ¡bu!: acorde chirriante de cuerda + chillido que sube
    t = t_(0.75)
    acorde = sum(2 * ((nota(n) * t * (1 + 0.004 * np.sin(2 * np.pi * 7 * t))) % 1) - 1 for n in ("C4", "F#4", "C#5", "G5"))
    acorde = np.convolve(acorde, np.ones(7) / 7, mode="same") * np.exp(-t * 6)
    grito = barrido(620 + 900 * np.minimum(1, t / 0.18) + 28 * np.sin(2 * np.pi * 22 * t), np.minimum(1, t / 0.02) * np.exp(-np.maximum(0, t - 0.2) * 9))
    guardar(d / "cien_bu.wav", np.tanh(acorde * 0.5 + grito * 0.45))
    # chasquido de dedos con eco
    s = np.zeros(int(0.7 * SR))
    t = t_(0.05)
    seco = rng.standard_normal(len(t))
    seco = (seco - np.convolve(seco, np.ones(5) / 5, mode="same")) * np.exp(-t * 130) + 0.9 * np.sin(2 * np.pi * 2150 * t) * np.exp(-t * 110)
    for k in range(7):
        poner(s, seco, k * 0.043, 0.62 ** k)
    guardar(d / "cien_chasquido.wav", s)
    # victoria: fanfarria corta
    s = np.zeros(int(2.0 * SR))
    for seg, ns, dd in ((0, ("E5", "C5"), 0.13), (0.14, ("E5", "C5"), 0.13), (0.28, ("E5", "C5"), 0.13), (0.42, ("A5", "E5", "C#5", "A4"), 1.1)):
        t = t_(dd + 0.1)
        for n in ns:
            fase = 2 * np.pi * nota(n) * t * (1 + 0.0012 * np.sin(2 * np.pi * 5.5 * t))
            poner(s, sum(np.sin(h * fase) / h ** 1.25 for h in range(1, 8)) * np.minimum(1, t / 0.015) * np.minimum(1, (dd + 0.1 - t) / 0.1) * np.exp(-t * 1.2), seg, 0.35)
    for k, n in enumerate(("A6", "C#7", "E7", "A7")):
        poner(s, caja(nota(n), 0.8), 0.45 + k * 0.06, 0.22)
    guardar(d / "cien_victoria.wav", s)
    # renacer: arpa que sube + burbujas
    s = np.zeros(int(0.95 * SR))
    for k, n in enumerate(["A3", "C4", "E4", "G4", "A4", "C5", "D5", "E5", "G5", "A5", "C6", "E6"]):
        poner(s, pulsada(nota(n), 0.6, 0.8), k * 0.032, 0.4 + k * 0.03)
    guardar(d / "cien_renacer.wav", s)
    print("sfx: cien_*")


if __name__ == "__main__":
    reel = sys.argv[1] if len(sys.argv) > 1 else "r21-elige"
    efectos()
    musica(*momentos(reel))
