# Tienda IRON FUEL · Nº 5: Rubén y la bebida isotónica

Serie de vídeos de producto (1080 × 1920, 30 fps) con los personajes rediseñados en **estilo 3D** (el aspecto
de los reels virales de 2025-2026: volumen en cada pieza, ojos grandes con brillo, mejillas, sombra en el suelo).
Misma estructura que los primeros vídeos: un cliente con un problema entra en IRON FUEL, el dependiente le saca un
producto, y se ve el resultado entrenando.

**Producto:** Bebida isotónica IRON FUEL (hidratos y electrolitos)

**Historia:** Rubén hace spinning en pleno agosto: a la media hora está seco, y el agua, solo cuando se acuerda. En la tienda le recomiendan una bebida isotónica, a sorbos mientras entrena. Semana 1: la clase entera; semana 4: dos clases seguidas.

**Lo que se dice del producto:** Las soluciones de hidratos y electrolitos «contribuyen a mantener la resistencia en ejercicios de resistencia prolongados» y «mejoran la absorción del agua durante el ejercicio» (declaraciones autorizadas en la UE). Y lo de siempre: con calor, bebe antes de tener sed.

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
cd .. && bash comun/mitos/rehacer.sh tienda-5
```

Entrega: `video-FINAL.mp4` (con subtítulos) y `video-SIN-SUBTITULOS.mp4`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
