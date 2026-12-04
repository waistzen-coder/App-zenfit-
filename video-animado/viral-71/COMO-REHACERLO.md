# Vídeo viral 71 · Expectativa vs realidad: la cena de Navidad

**Formato que copia:** «expectativa vs realidad» de temporada, con la expectativa en luz amarilla y la realidad en
azul.

**Guion (23,1 s):** «Expectativa vs realidad: la cena de Navidad. Expectativa: ceno ligero… y mañana, al gym a
primera hora. Realidad: tres platos, turrón… y mañana, sofá. Expectativa: me llevo mi batido a casa del abuelo.
Realidad: —¿Y eso qué es? ¡Anda, come croquetas! Consejo: disfruta la cena y, al día siguiente, vuelve a tu
rutina. ¿Cuál te ha pasado a ti? Comenta.» Sin declaraciones de salud.

Voces: narrador `em_alex` a 1,0 con `tools/pronuncia.json` ({"gym": "yim"}); el abuelo (Antonio) con `em_santa` a
0,95 en la línea 6 (`tools/voces.json`). Cocina con árbol de Navidad, estrella y regalos (iconos con `deco: true`,
que la comprobación de zonas seguras ya no cuenta); el flaco con la hoja de la cena ligera, saltando hacia el gym,
tres platos y el sofá con zzz, luego con su batido; el abuelo entra, señala el batido y le ofrece croquetas;
tarjeta de consejo con dos filas; la llamada propone «¡lo de las croquetas!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-71
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
