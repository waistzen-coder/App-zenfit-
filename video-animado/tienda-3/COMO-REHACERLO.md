# Tienda IRON FUEL · Nº 3: Javi y la vitamina D

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Misma estructura que los primeros vídeos: un cliente con un problema entra en IRON FUEL, el dependiente le saca un
producto, y se ve el resultado entrenando.

**Producto:** Vitamina D3 IRON FUEL (cápsulas)

**Historia:** Javi trabaja en una oficina sin ventanas: en invierno sale y vuelve de noche, y el único sol que ve es el del fondo de pantalla. En la tienda le recomiendan vitamina D, una cápsula al día con la comida. Semana 1: paseo al sol a la hora de comer; semana 4: al gimnasio andando.

**Lo que se dice del producto:** «Contribuye al mantenimiento de los huesos y al funcionamiento normal de los músculos» (declaraciones autorizadas en la UE). Y lo de siempre: si tienes dudas, pregunta a tu médico.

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
cd .. && bash comun/mitos/rehacer.sh tienda-3
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
