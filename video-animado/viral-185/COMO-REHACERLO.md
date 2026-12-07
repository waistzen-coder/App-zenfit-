# Vídeo viral 185 · La creatina responde: «¿Y si un día se me olvida?»

**Formato que copia:** «La creatina responde» (como el 165, el 170, el 175 y el 180): el bote contesta un comentario, y
la pregunta sale de la llamada del vídeo anterior de la serie (el 180 terminaba con «¿y si un día se me olvida?»).

**Guion (16,2 s):** «¿Y si un día se me olvida? ¡Tranquilo, no pasa nada! Al día siguiente… tus tres gramos, como
siempre. —¿Y me tomo el doble para compensar? —¡Eh, eh, eh! Nada de doble. Lo que cuenta: tres gramos al día… todos
los días. Y un truco: déjame a la vista. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cantidad de la
declaración autorizada.

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 3 (Rubén: «¿Y me tomo el doble para compensar?»).

Comentario «¿Y si un día se me olvida?» → ¡TRANQUILO! → NO PASA NADA. La creatina, el calendario de la pared y el vaso:
AL DÍA SIGUIENTE… (el calendario marca MAR con una X roja, el día olvidado, y pasa la hoja a MIÉ) → …TUS 3 g, COMO
SIEMPRE (un cacito en el vaso). Plano con Rubén: «¿ME TOMO EL DOBLE?» (con dos cacitos en la mano) → ¡EH, EH, EH! →
NADA DE DOBLE. Tarjeta LO QUE CUENTA (3 g AL DÍA · TODOS LOS DÍAS · DÉJALA A LA VISTA). Llamada: «¿OTRA DUDA?» con el
ejemplo «¿y de noche, también?» (la pregunta del próximo de la serie).

Ojo con las palabras repetidas en `palabras`: «nada» sale dos veces («no pasa nada» y «nada de doble»), así que el
segundo es `["Nada", 2]`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-185
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
