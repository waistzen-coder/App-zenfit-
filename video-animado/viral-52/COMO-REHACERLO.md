# Vídeo viral 52 · La creatina responde: «¿Antes o después de entrenar?»

**Formato que copia:** responder a un comentario con un vídeo (el comentario aparece al principio).

**Guion (16 s):** lo importante no es la hora, es no olvidarse: elige un momento fijo (con el desayuno, por ejemplo)
y tómala también los días de descanso. Lo que cuenta: 3 g cada día (la cantidad de la declaración autorizada de la
UE). Cierra con «¿otra duda? Comenta». Sin promesas de músculo ni de salud.

Voz: la creatina con `ef_dora` a 1,05. Cocina con el bote de creatina (`botevivo`) y el flaco con el batido; la
tarjeta «¿ANTES O DESPUÉS?» va sumando filas en su palabra. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-52
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
