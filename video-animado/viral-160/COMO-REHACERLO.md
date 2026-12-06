# Vídeo viral 160 · La creatina responde: «¿Y los días de descanso?»

**Formato que copia:** «La creatina responde» (el bote contesta un comentario en la cocina). La cola traía «¿Y si se me
olvida un día?» (el ejemplo de la llamada del 155), pero eso ya salió dos veces («¿Y si me salto un día?» y el 135),
así que contesta una pregunta nueva.

**Guion (17,3 s):** «¿Y los días de descanso? ¡También! Hoy no entrenas… pero yo no descanso: tres gramos, como
siempre. Con el desayuno o con la comida… cuando te venga bien. —¿Ni el domingo? —¡Ni el domingo! Tú descansas… yo
no. Lo que cuenta: tres gramos al día… todos los días. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cantidad
de la declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 4 (Rubén: «¿Ni el domingo?»), como en el 155.

El comentario «¿Y los días de descanso?» → ¡TAMBIÉN!. HOY NO ENTRENAS… → …PERO YO NO DESCANSO → 3 g, COMO SIEMPRE
(aparece el vaso de agua) → CON EL DESAYUNO… (taza y bol de cereales) → …O CON LA COMIDA… (sartén) → …CUANDO TE VENGA
BIEN. Rubén, con su café de domingo: «¿NI EL DOMINGO?» (calendario rojo) → ¡NI EL DOMINGO! (calendario verde) → TÚ
DESCANSAS… (Rubén se queda dormido de pie, ZZZ) → …¡YO NO! (rayo). Lo que cuenta: 3 g AL DÍA · TODOS LOS DÍAS. La
llamada: «¿OTRA DUDA?» con el ejemplo «¿y con hielo?».

La taza, el bol de cereales y la sartén son props del motor común (`taza`, `bolCereales`, `sarten`); la taza de Rubén
es el mismo prop con `quien: "ruben"` (pose `batido`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-160
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
