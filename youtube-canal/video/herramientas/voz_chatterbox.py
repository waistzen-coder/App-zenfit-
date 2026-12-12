"""Sintetiza frases con Chatterbox Multilingual (Resemble AI, licencia MIT).

No se ejecuta a mano: lo llama voz.py con el Python de .venv-voz, pasándole por
la entrada estándar un JSON así:

    {"referencia": "herramientas/voces/narrador.wav", "expresividad": 0.6, "cfg": 0.5,
     "items": [{"texto": "...", "destino": "/ruta/salida.wav", "semilla": 1, "expresividad": 0.8}]}
(la "expresividad" de cada frase es opcional y sustituye a la general).

Escribe cada frase en `destino` (WAV mono a 24 kHz, sin masterizar). Las salidas
llevan la marca de agua inaudible Perth que añade Chatterbox.
"""

import json
import os
import re
import sys

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")

import torch  # noqa: E402
import torchaudio  # noqa: E402
from chatterbox.mtl_tts import ChatterboxMultilingualTTS  # noqa: E402
from num2words import num2words  # noqa: E402

NO_APOCOPE = {"de", "del", "y", "o", "a", "en", "por", "entre", "cada"}


def numeros_a_letras(texto: str) -> str:
    """Chatterbox no lee bien las cifras: 2.000 -> dos mil, 0,62 -> cero coma sesenta y dos."""
    texto = re.sub(r"(?<=\d)\.(?=\d{3}\b)", "", texto)
    texto = re.sub(r"(\d+),(\d+)", lambda m: f"{num2words(int(m[1]), lang='es')} coma {num2words(int(m[2]), lang='es')}", texto)

    def cambiar(m: re.Match) -> str:
        palabras = num2words(int(m[0]), lang="es")
        siguiente = texto[m.end():].lstrip()
        nombre = re.match(r"[a-záéíóúñü]+", siguiente, re.I)
        if nombre and nombre[0].lower() not in NO_APOCOPE:
            # "1 kilo" -> "un kilo", "21 años" -> "veintiún años"
            palabras = re.sub(r"veintiuno$", "veintiún", palabras)
            palabras = re.sub(r"\buno$", "un", palabras)
        return palabras

    return re.sub(r"\d+", cambiar, texto)


def main() -> None:
    pedido = json.load(sys.stdin)
    torch.set_num_threads(max(1, os.cpu_count() or 1))
    modelo = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    modelo.prepare_conditionals(pedido["referencia"], exaggeration=pedido.get("expresividad", 0.6))
    for item in pedido["items"]:
        torch.manual_seed(int(item.get("semilla", 1)))
        texto = numeros_a_letras(item["texto"])
        wav = modelo.generate(texto, language_id="es", exaggeration=item.get("expresividad", pedido.get("expresividad", 0.6)),
                              cfg_weight=pedido.get("cfg", 0.5), temperature=pedido.get("temperatura", 0.8))
        torchaudio.save(item["destino"], wav, modelo.sr)
        print(f"    chatterbox: {os.path.basename(item['destino'])}", flush=True)


if __name__ == "__main__":
    main()
