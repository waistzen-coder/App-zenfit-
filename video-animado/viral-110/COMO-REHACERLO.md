# Vídeo viral 110 · La creatina responde: «¿Qué es el monohidrato?»

**Formato que copia:** «la creatina responde» (como el 85, el 90, el 95, el 100 y el 105): el bote que habla contesta
un comentario. La pregunta es la que ponía de ejemplo la llamada del 105.

**Guion (21,2 s):** «¿Que qué es el monohidrato? Te lo explico rápido. Monohidrato quiere decir que cada molécula de
creatina va unida a una de agua. Es la forma más común… y la más estudiada. Truco: en la etiqueta busca "creatina
monohidrato"… y mira cuántos gramos lleva cada cacito. Tres gramos al día: más rendimiento en esfuerzos cortos e
intensos. ¿Otra duda? Comenta.» La única declaración de salud es la autorizada en la UE para la creatina (3 g al día,
rendimiento en esfuerzos cortos e intensos); nada más.

Voz: `ef_dora` a 1,05 (la creatina). Escena en la cocina con Laura. El comentario «¿Qué es el monohidrato?» abre el
vídeo; luego se apilan MONOHIDRATO, 1 DE CREATINA (en «creatina») y + 1 DE AGUA (en «una de agua»); en el siguiente
plano, LA MÁS COMÚN y LA MÁS ESTUDIADA, y el bote salta. Plano corto de la etiqueta con una lupa: «CREATINA
MONOHIDRATO» y ¿CUÁNTOS g POR CACITO?. Tarjeta RECUERDA con 3 g AL DÍA y MÁS RENDIMIENTO EN ESFUERZOS CORTOS E
INTENSOS, mientras Laura levanta su batido. La llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿en polvo o en
cápsulas?» (la próxima pregunta de la serie). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-110
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
