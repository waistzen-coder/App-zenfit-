# Vídeo viral 155 · La creatina responde: «¿Y con el batido?»

**Formato que copia:** responder comentarios (la pregunta que ponía de ejemplo la llamada del 150). La creatina, en la
encimera de la cocina, contesta a un comentario; Rubén aparece con la segunda pregunta.

**Guion (17,6 s):** «¿Y con el batido? ¡Claro que sí! En el batido, en un vaso de agua… o con leche. Como más te guste.
Yo no cambio: tres gramos… y a remover bien. —¿Y si se queda en el fondo? —¡Pues remueve otra vez… y bébetelo todo! Lo
que cuenta: tres gramos al día… todos los días. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cantidad de la
declaración autorizada (3 g al día). No nombra marcas.

Voces: `ef_dora` a 1,05 (la creatina); la línea 4, `em_santa` a 1,1 (Rubén), en `tools/voces.json`.

El comentario «¿Y con el batido?» → ¡CLARO QUE SÍ!. EN EL BATIDO… (aparece la coctelera) → …EN UN VASO DE AGUA… (el
vaso) → …O CON LECHE (el vaso de leche) → COMO MÁS TE GUSTE → YO NO CAMBIO: → TRES GRAMOS… → …¡Y A REMOVER BIEN!
(flechas que giran sobre el vaso). Rubén: «¿Y SI SE QUEDA…» → «…EN EL FONDO?» (el vaso pasa a tener polvo en el fondo:
prop `vasoArena`) → ¡PUES REMUEVE OTRA VEZ… (vuelve a estar limpio) → …¡Y BÉBETELO TODO!. Tarjeta LO QUE CUENTA: 3 g AL
DÍA / TODOS LOS DÍAS. La llamada: «¿OTRA DUDA?» con el ejemplo «¿y si se me olvida un día?».

Ojo con las palabras repetidas: «otra» sale en «remueve otra vez» y en «¿Otra duda?» (la llamada va con la segunda).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-155
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
