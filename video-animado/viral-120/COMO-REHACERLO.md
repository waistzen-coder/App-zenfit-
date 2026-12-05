# Vídeo viral 120 · La creatina responde: «¿Con agua o con leche?»

**Formato que copia:** «la creatina responde» (como el 100, el 105, el 110 y el 115): el bote que habla contesta un
comentario. La pregunta es la que ponía de ejemplo la llamada del 115.

**Guion (17,8 s):** «¿Con agua o con leche? ¡Que empiece el combate! En esta esquina, el agua: ligera, rápida… y
siempre a mano. Y en esta otra, la leche: más cremosa… y sabe a batido. ¿Y quién gana? ¡Las dos! Conmigo, las dos
valen. Lo que cuenta: tres gramos cada día… y tomarme al momento. ¿Otra duda? Comenta.» Sin promesas de salud: no dice
que ninguna de las dos funcione mejor, solo que las dos valen. No nombra marcas.

Voz: `ef_dora` a 1,05 (la creatina, como en el 115).

Se plantea como un combate de boxeo en la encimera de la cocina, con la creatina de árbitra en el centro: suena la
campana y aparecen dos guantes (¡QUE EMPIECE EL COMBATE!). Primer plano del vaso de agua, con la creatina señalándolo
(EN ESTA ESQUINA… + …¡EL AGUA!, con una pluma y un rayo: LIGERA, RÁPIDA… + …Y SIEMPRE A MANO). Primer plano del vaso de
leche (Y EN ESTA OTRA… + …¡LA LECHE!, con una nube y un batido de IRON FUEL: MÁS CREMOSA… + …Y SABE A BATIDO). Plano
general: ¿Y QUIÉN GANA? → ¡LAS DOS!, con un trofeo encima de cada vaso, y CONMIGO, LAS DOS VALEN. Tarjeta LO QUE CUENTA
con 3 g CADA DÍA y TÓMAME AL MOMENTO. La llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿y con yogur?».

**Novedad en el motor común** (`../comun/mitos`): el vaso de leche es un prop nuevo, `vasoLeche` (el mismo vaso que
`vaso`, con leche en vez de agua), en `construir.mjs`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-120
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
