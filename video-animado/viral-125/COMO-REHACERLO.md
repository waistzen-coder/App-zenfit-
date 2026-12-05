# Vídeo viral 125 · La creatina responde: «¿Y con yogur?»

**Formato que copia:** «la creatina responde» (como el 115 y el 120): el bote que habla contesta un comentario. La
pregunta es la que ponía de ejemplo la llamada del 120.

**Guion (15,2 s):** «¿Y con yogur? ¡Pues claro! Un yogur, mi cacito de tres gramos… lo remueves bien… y listo. ¿Y con
cereales? También. ¿Y en la tortilla? Eh… mejor no. Lo que cuenta: tres gramos cada día… y que no se te olvide. ¿Otra
duda? Comenta.» Sin promesas de salud: solo cómo tomarla. No nombra marcas.

Voces: `ef_dora` a 1,05 (la creatina, como en el 115 y el 120); Rubén pregunta las líneas 3 y 5 con `em_santa` a 1,1
(`tools/voces.json`).

En la encimera de la cocina. Empieza con el comentario «¿Y con yogur?» encima de la creatina, que salta: ¡PUES CLARO!
Primer plano de la creatina y un yogur: UN YOGUR… → + MI CACITO DE 3 g (el cacito encima del yogur) → LO REMUEVES
BIEN… (flechas girando) → …¡Y LISTO! (un check y un destello, la creatina salta). Plano general: entra Rubén y pregunta
¿Y CON CEREALES? (un bol de cereales con leche) → ¡TAMBIÉN! (check y pulgar arriba). Rubén insiste: ¿Y EN LA
TORTILLA? (una sartén con tortilla). Primer plano de la creatina sudando: EH… → ¡MEJOR NO! (una X roja encima de la
sartén). Tarjeta LO QUE CUENTA con 3 g CADA DÍA y QUE NO SE TE OLVIDE. La llamada pregunta «¿OTRA DUDA?» con el
ejemplo «¿y con zumo?».

**Novedad en el motor común** (`../comun/mitos/construir.mjs`): tres props nuevos para la cocina: `yogur` (tarrina
abierta), `bolCereales` (bol de cereales con leche) y `sarten` (sartén con tortilla).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-125
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
