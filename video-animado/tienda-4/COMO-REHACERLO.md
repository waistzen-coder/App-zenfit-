# Tienda IRON FUEL · Nº 4: Antonio y el omega 3

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Misma estructura que los primeros vídeos: un cliente con un problema entra en IRON FUEL, el dependiente le saca un
producto, y se ve el resultado entrenando.

**Producto:** Omega 3 IRON FUEL (EPA + DHA)

**Historia:** Antonio solo come pescado en Navidad; el resto del año, croquetas. Va a la tienda, bastón en mano, y le recomiendan omega 3 con la comida, todos los días. Semana 1: diez minutos en la cinta; semana 4: media hora, y hablando por teléfono.

**Lo que se dice del producto:** «El EPA y el DHA contribuyen al funcionamiento normal del corazón» (declaración autorizada en la UE). Y lo de siempre: el bote no sustituye al pescado; pescado dos veces por semana, y a caminar.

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
cd .. && bash comun/mitos/rehacer.sh tienda-4
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
