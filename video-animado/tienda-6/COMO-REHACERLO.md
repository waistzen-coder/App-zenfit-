# Tienda IRON FUEL · Nº 6: Mandas a tu abuela a por tu proteína

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Va más al humor que los cinco primeros: sorpresa en los tres primeros segundos, planos cortos, varias voces,
subtítulos sin caja (cada voz, de un color) y una llamada para etiquetar a alguien.

**Producto:** Proteína de suero IRON FUEL

**Historia:** La abuela entra en la tienda con gafas de sol porque «el niño está en los huesos» (pesa cien kilos) y hace las tres preguntas que casi nadie hace. Pediste un bote: te trae dos, y doce táperes.

**Lo que se dice del producto:** Que sale de la leche (alérgeno), que mires los gramos por cacito, que cuentes la que ya comes, y que completa la comida, no la sustituye. No se promete músculo ni peso.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| El guion (una frase por línea) | `guion.txt` |
| Quién sale, qué hace en cada palabra, la cámara, la tarjeta, los efectos | `tools/episodio.mjs` |
| Cómo se pronuncia alguna palabra (el subtítulo sigue el guion) | `tools/pronuncia.json` (si existe) |
| Qué voz dice cada frase y las pausas | `tools/voces.json` y `tools/pausas.json` |
| Las piezas nuevas (abuela, salón, persiana, nieve, táperes…) | `../comun/mitos/piezas-viral.mjs` y `_viral.js` |
| El mundo, los personajes y el estilo 3D (`estilo: "3d"`) | `../comun/mitos/construir.mjs` y `_rig.js` |

## Rehacerlo entero (voz incluida), desde esta carpeta

```bash
python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh tienda-6
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
