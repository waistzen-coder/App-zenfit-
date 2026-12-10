# Tienda IRON FUEL · Nº 2: Marta y el magnesio

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Misma estructura que los primeros vídeos: un cliente con un problema entra en IRON FUEL, el dependiente le saca un
producto, y se ve el resultado entrenando.

**Producto:** Magnesio IRON FUEL (comprimidos)

**Historia:** Marta es enfermera con turnos de noche y bosteza entre serie y serie. En la tienda le recomiendan magnesio, uno al día con la cena. Semana 1: aguanta el entreno entero; semana 4: la última en irse.

**Lo que se dice del producto:** «Ayuda a reducir el cansancio y la fatiga» y «contribuye al funcionamiento normal de los músculos» (declaraciones autorizadas en la UE). Y lo de siempre: el descanso no viene en un bote.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| El guion (una frase por línea) | `guion.txt` |
| Quién sale, qué hace en cada palabra, la cámara, la tarjeta, los efectos | `tools/episodio.mjs` |
| Cómo se pronuncia alguna palabra (el subtítulo sigue el guion) | `tools/pronuncia.json` (si existe) |
| El mundo, los personajes y el estilo 3D (`estilo: "3d"`) | `../comun/mitos/construir.mjs` y `_rig.js` |

## Rehacerlo entero (voz incluida), desde esta carpeta

```bash
python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh tienda-2
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
