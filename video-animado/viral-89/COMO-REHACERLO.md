# Vídeo viral 89 · Expectativa vs realidad: saltar a la comba

**Formato que copia:** «expectativa vs realidad»: cada expectativa con luz amarilla y cada realidad con luz azul.

**Guion (20,9 s):** «Expectativa vs realidad: saltar a la comba. Expectativa: salto rápido y ligero… como en las
películas. Realidad: un salto… y la comba en los pies. Expectativa: cien saltos seguidos. Realidad: tres… y ya me falta
el aire. Consejo: comba a tu medida, saltos bajitos y series cortas. ¿Cuántos saltos aguantas tú? Comenta.» Sin promesas
de salud.

Voz: el flaco, `em_alex` a 1,0. Objeto nuevo del motor: `comba` (la cuerda entre las manos de un personaje,
`quien`). Gira con `vueltas` (0 arriba, ¼ delante, ½ en el suelo, ¾ detrás) y va en dos copias, una detrás del
personaje (`lado: "detras"`, `fondo: true`) y otra delante; la cuerda nunca baja del suelo. En el episodio, la
función `tramo` reparte las vueltas y hace saltar al flaco (su `y` sube 38) cada vez que la cuerda pasa por el
suelo: 7 saltos en la primera expectativa, 1 en la primera realidad (la segunda vuelta se queda en los pies),
6 rápidos en la segunda expectativa y 3 en la segunda realidad, tras los que se dobla (`lean` y `agacha`) con
gotas de sudor. Píldoras EXPECTATIVA VS REALIDAD, SALTAR A LA COMBA, COMO EN LAS PELIS, ¡EN LOS PIES!, ×100
SEGUIDOS, 3 SALTOS y ¡SIN AIRE!; tarjeta de consejo con COMBA A TU MEDIDA, SALTOS BAJITOS y SERIES CORTAS; la
llamada pregunta «¿CUÁNTOS AGUANTAS?» con el ejemplo «¡veinte y me siento!». Motor común: `../comun/mitos`
(en este vídeo se arregló que una palabra suelta muy corta, como «tú?», se pisara con el subtítulo siguiente:
ahora se une al grupo de al lado).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-89
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
