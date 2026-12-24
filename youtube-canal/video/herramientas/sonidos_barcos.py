"""Música y efectos del reel «Elige un barco» (r22-barco), sintetizados desde cero.

Cada barco es un instrumento: 5 las palmas, 2 la pandereta, 3 el bombo, 1 el bajo y 4 (la Victoria,
la que vuelve) la melodía de acordeón. Cuando un barco se pierde, su instrumento se calla.

Uso (después de voz.py):  python herramientas/sonidos_barcos.py r22-barco
Crea public/musica/barcos.wav y public/sfx/barco_*.wav (y los cien_*, que también se usan aquí)
"""

import subprocess
import sys

import numpy as np

import sonidos_cien
from musica import RAIZ, SR, bajo, bombo, guardar, maraca, nota, palmas, poner, pulsada, rng, t_

FPS = 30
NEGRA = 0.5


def acordeon(f, dur, vol=1.0):
    t = t_(dur)
    s = np.zeros_like(t)
    for d in (-0.004, 0.0, 0.005):
        fase = 2 * np.pi * f * (1 + d) * t
        s += sum(np.sin(h * fase) / h ** 1.15 * (1.25 if h % 2 else 0.7) for h in range(1, 9))
    fuelle = 0.86 + 0.14 * np.sin(2 * np.pi * 5.2 * t)
    return s * fuelle * np.minimum(1, t / 0.025) * np.minimum(1, np.maximum(0, dur - t) / 0.05) * 0.3 * vol


def musica(m, total):
    dur = total / FPS
    n = int(round(dur * SR))
    cola = 3 * SR
    izq, der = np.zeros(n + cola), np.zeros(n + cola)
    # Tema marinero propio en re menor, a corcheas (ocho compases de cuatro tiempos).
    tema = [
        "D4 . F4 G4 A4 . A4 .", "A4 B4 C5 A4 G4 . . .", "C4 . E4 F4 G4 . G4 .", "G4 A4 F4 E4 D4 . . .",
        "D4 . F4 G4 A4 . D5 .", "C5 A4 G4 F4 G4 . A4 .", "F4 . A4 G4 E4 . C4 .", "D4 E4 C#4 E4 D4 . . .",
    ]
    acordes = [("D2", "A2", ("A3", "D4", "F4")), ("F2", "C3", ("A3", "C4", "F4")), ("C2", "G2", ("G3", "C4", "E4")), ("D2", "A2", ("A3", "D4", "F4")),
               ("D2", "A2", ("A3", "D4", "F4")), ("F2", "C3", ("A3", "C4", "F4")), ("C2", "G2", ("G3", "C4", "E4")), ("A2", "E3", ("A3", "C#4", "E4"))]
    s = {k: v / FPS for k, v in m.items()}
    fin = {"palmas": s["choque"], "pandereta": s["gira"] + 0.4, "bombo": s["queman"] + 0.5, "bajo": s["capturado"]}
    calla = [(s["choque"] - 0.5, s["choque"] + 0.9), (s["muerte"] - 0.4, s["muerte"] + 1.0), (s["capturado"] - 0.1, s["capturado"] + 0.7)]

    def vive(capa, t):
        if t >= s["vuelta"]:
            return True
        if any(a <= t < b for a, b in calla):
            return False
        return t < fin.get(capa, 1e9)

    def pon(son, t, v, pan=0.5):
        poner(izq, son, t, v * (1.25 - pan))
        poner(der, son, t, v * (0.25 + pan * 1.5) * 0.83)

    corchea = NEGRA / 2
    k_total = int(round(dur / corchea))
    fiesta = s["el4"] + 0.9
    for k in range(k_total):
        t = k * corchea
        q = k if t < s["vuelta"] else k - k_total + 64
        compas, pos = (q // 8) % 8, q % 8
        notas = tema[compas].split()
        raiz, quinta, tri = acordes[compas]
        solo = s["capturado"] <= t < fiesta
        if notas[pos] != "." and vive("melodia", t):
            largo = next((j for j in range(1, 8 - pos) if notas[pos + j] != "."), 8 - pos)
            f = nota(notas[pos])
            pon(acordeon(f, corchea * largo * 0.94, 0.55 if solo else 0.8), t, 0.8, 0.42)
            if not solo:
                pon(pulsada(f * 2, 0.5, 0.8), t, 0.3, 0.7)
        if solo and pos % 4 == 0:  # la última nave, sola: solo un colchón muy bajito
            for x in tri:
                pon(acordeon(nota(x), corchea * 3.8, 0.16), t, 0.55, 0.6)
        todos = t >= fiesta  # llegada a Sevilla: vuelve la banda entera
        if (todos or vive("bajo", t)) and pos % 2 == 0:
            pon(bajo(nota(raiz if pos % 4 == 0 else quinta) * 2, 0.4), t, 0.55)
        if (todos or vive("bajo", t)) and pos % 2 == 1:
            for x in tri:
                pon(pulsada(nota(x), 0.22, 0.7), t, 0.11, 0.62)
        if (todos or vive("bombo", t)) and pos in (0, 4):
            pon(bombo(), t, 0.85)
        if (todos or vive("palmas", t)) and pos in (2, 6, 7):
            pon(palmas(), t, 0.5 if pos != 7 else 0.3, 0.35)
        if todos or vive("pandereta", t):
            pon(maraca(), t, 0.7 if pos % 2 else 0.4, 0.68)
    izq[:cola] += izq[n:]
    der[:cola] += der[n:]
    est = np.tanh(np.stack([izq[:n], der[:n]], axis=1) * 0.85)
    destino = RAIZ / "public" / "musica" / "barcos.wav"
    tmp = destino.with_suffix(".tmp.wav")
    guardar(tmp, est)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "volume=-3.5dB", "-ar", str(SR), str(destino)], check=True)
    tmp.unlink()
    print(f"musica/barcos.wav · {dur:.2f} s")


def filtrado(ruido, k):
    return np.convolve(ruido, np.ones(k) / k, mode="same")


def efectos():
    d = RAIZ / "public" / "sfx"
    # crac: madera que se parte (chasquidos + golpe grave)
    s = np.zeros(int(1.1 * SR))
    t = t_(0.5)
    poner(s, np.sin(2 * np.pi * np.cumsum(44 + 130 * np.exp(-t * 18)) / SR) * np.exp(-t * 7), 0, 1.2)
    for k in range(16):
        t = t_(0.06)
        c = filtrado(rng.standard_normal(len(t)), 3) * np.exp(-t * (70 + 60 * rng.random()))
        poner(s, c + 0.5 * np.sin(2 * np.pi * (300 + 700 * rng.random()) * t) * np.exp(-t * 80), 0.02 + 0.6 * rng.random() ** 1.7, 0.9 * (1 - k / 22))
    guardar(d / "barco_crac.wav", np.tanh(s * 1.4))
    # agua: chapuzón
    t = t_(0.95)
    r = rng.standard_normal(len(t))
    s = filtrado(r, 5) * np.exp(-t * 5) * np.minimum(1, t / 0.02) + 1.6 * filtrado(r, 40) * np.exp(-t * 3.4) * np.minimum(1, t / 0.05)
    for k in range(9):
        q = t_(0.07)
        poner(s, np.sin(2 * np.pi * np.cumsum(420 + 900 * rng.random() + 5200 * q) / SR) * np.exp(-q * 46), 0.18 + 0.6 * rng.random(), 0.18)
    guardar(d / "barco_agua.wav", s)
    # flechas: cuatro silbidos y sus golpes secos
    s = np.zeros(int(0.9 * SR))
    for k in range(5):
        t = t_(0.26)
        aire = rng.standard_normal(len(t))
        aire = filtrado(aire, 4) - filtrado(aire, 12)
        poner(s, aire * np.sin(np.pi * t / 0.26) ** 2, k * 0.045, 1)
        t = t_(0.13)
        poner(s, np.sin(2 * np.pi * (230 + 24 * k) * t) * np.exp(-t * 34) + 0.4 * rng.standard_normal(len(t)) * np.exp(-t * 130), 0.3 + k * 0.045, 0.7)
    guardar(d / "barco_flechas.wav", s)
    # fuego: llamarada + crepitar
    t = t_(1.9)
    r = rng.standard_normal(len(t))
    s = filtrado(r, 60) * 5 * np.minimum(1, t / 0.12) * np.exp(-t * 1.5)
    for k in range(46):
        q = t_(0.012)
        poner(s, rng.standard_normal(len(q)) * np.exp(-q * 420), 0.1 + 1.7 * rng.random(), 0.25 + 0.7 * rng.random())
    guardar(d / "barco_fuego.wav", s)
    # chorro: vía de agua
    t = t_(1.25)
    r = rng.standard_normal(len(t))
    s = (filtrado(r, 3) - filtrado(r, 14)) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * t)) * np.minimum(1, t / 0.05) * np.minimum(1, (1.25 - t) / 0.3)
    guardar(d / "barco_chorro.wav", s)
    # jaula: golpe de hierro
    t = t_(1.5)
    hierro = sum(a * np.sin(2 * np.pi * f * t + a) * np.exp(-t * k) for a, f, k in ((0.7, 183, 4), (0.6, 427, 4.6), (0.5, 742, 5.4), (0.42, 1129, 6.5), (0.3, 1687, 8), (0.2, 2593, 11)))
    golpe = np.sin(2 * np.pi * np.cumsum(40 + 150 * np.exp(-t * 22)) / SR) * np.exp(-t * 8) * 1.3 + rng.standard_normal(len(t)) * np.exp(-t * 90) * 0.6
    s = hierro + golpe
    poner(s, (hierro * 0.4)[: int(1.2 * SR)], 0.17)
    guardar(d / "barco_jaula.wav", np.tanh(s * 1.1))
    # rata: dos chilliditos
    s = np.zeros(int(0.4 * SR))
    for seg in (0, 0.15):
        t = t_(0.11)
        poner(s, np.sin(2 * np.pi * np.cumsum(2500 + 1300 * np.sin(np.pi * t / 0.11) + 160 * np.sin(2 * np.pi * 60 * t)) / SR) * np.sin(np.pi * t / 0.11), seg, 1)
    guardar(d / "barco_rata.wav", s)
    print("sfx: barco_*")


if __name__ == "__main__":
    reel = sys.argv[1] if len(sys.argv) > 1 else "r22-barco"
    sonidos_cien.efectos()
    efectos()
    musica(*sonidos_cien.momentos(reel))
