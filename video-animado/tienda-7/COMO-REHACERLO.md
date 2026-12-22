# Tienda IRON FUEL · Nº 7: Te tomas el pre-entreno y el gimnasio está cerrado

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Va más al humor que los cinco primeros: sorpresa en los tres primeros segundos, planos cortos, varias voces,
subtítulos sin caja (cada voz, de un color) y una llamada para etiquetar a alguien.

**Producto:** Pre-entreno IRON FUEL (con cafeína)

**Historia:** A Rubén le cae la persiana del gimnasio delante de la nariz: cerrado por Navidad. Acaba haciendo press con su cuñado, sentadillas con dos jamones y una carrera él solo a las cuatro de la mañana. El cuñado sigue en lo alto del gimnasio.

**Lo que se dice del producto:** Solo que lleva cafeína y cómo tomarla con cabeza: mira el horario, un adulto sano no debería pasar de 400 mg de cafeína al día contando el café (EFSA, 2015) y de noche, no. No se dice que dé energía. En el texto de la publicación, añade: «Contiene cafeína. No recomendado para niños ni mujeres embarazadas».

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
cd .. && bash comun/mitos/rehacer.sh tienda-7
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
