# Vídeo viral 41 · La creatina responde: «¿3 g o 5 g?»

**Formato que copia:** responder a un comentario con un vídeo (lo preguntaron en la llamada del vídeo 40), con la
creatina como personaje y una ficha que se va rellenando.

**Guion (14 s):** con 3 g al día ya se obtiene el efecto (la cantidad de la declaración autorizada de la UE);
tomar más no hace ir más rápido, lo que sobra se elimina; sigue la dosis que pone tu bote y tómala cada día.
Cierra con «¿otra duda? Comenta». Sin promesas de músculo ni de peso.

Voz: creatina `ef_dora` a 1,05. Cocina del flaco. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-41
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
