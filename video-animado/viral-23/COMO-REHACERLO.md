# Vídeo viral 23 · La creatina responde: «¿Puedo tomarla con el café?»

**Formato que copia:** responder a un comentario con un vídeo (lo preguntaron en la llamada del vídeo 20), con
la creatina como personaje y una ficha que se va rellenando.

**Guion (20 s):** hace años, un estudio dijo que la cafeína le quitaba el efecto (Vandenberghe y cols., 1996),
pero los estudios posteriores no lo han confirmado. Así que café por la mañana y creatina, sin drama. Si el
café te sienta mal, pregunta a tu médico. Lo importante es tomarla cada día. Sin promesas de músculo ni de
peso.

Voz: creatina `ef_dora` a 1,05. Cocina del flaco, que brinda con su taza. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-23
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
