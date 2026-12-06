# Vídeo viral 150 · La creatina responde: «¿Y antes de entrenar?»

**Formato que copia:** responder comentarios (la pregunta que ponía de ejemplo la llamada del 145). La creatina, en la
encimera de la cocina, contesta a un comentario; Rubén aparece con la segunda pregunta.

**Guion (18,8 s):** «¿Y antes de entrenar? ¡Pues claro! Antes, después… o mientras te atas las zapatillas. Como
prefieras. Lo importante es no saltarte ningún día. —¿Y los días que no entreno? —¡También! Con el desayuno, con la
comida… cuando mejor te acuerdes. Lo que cuenta: tres gramos al día… entrenes o no. ¿Otra duda? Comenta.» Sin promesas
de salud: solo la cantidad de la declaración autorizada (3 g al día). No nombra marcas.

Voces: `ef_dora` a 1,05 (la creatina); la línea 4, `em_santa` a 1,1 (Rubén), en `tools/voces.json`.

El comentario «¿Y antes de entrenar?» → ¡PUES CLARO!. ANTES… / …DESPUÉS… / …O MIENTRAS TE ATAS… / …¡LAS ZAPATILLAS!
(un reloj de arena, una bandera de meta y una zapatilla aparecen al lado del bote) → COMO PREFIERAS → LO IMPORTANTE… /
…NO SALTARTE… / …¡NINGÚN DÍA! (un calendario con check). Entra Rubén: «¿Y SI NO ENTRENO?» → ¡TAMBIÉN! → CON EL
DESAYUNO… (una taza y un bol de cereales) → …CON LA COMIDA… (una sartén) → CUANDO MEJOR TE ACUERDES. La tarjeta: LO QUE
CUENTA · 3 g AL DÍA / ENTRENES O NO. La llamada: «¿OTRA DUDA?» con el ejemplo «¿y con el batido?» (para el siguiente
de la serie).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-150
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
