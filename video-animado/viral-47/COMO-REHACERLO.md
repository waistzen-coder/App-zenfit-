# Vídeo viral 47 · La creatina responde: «¿Puedo tomarla con el pre-entreno?»

**Formato que copia:** responder a un comentario con un vídeo (lo preguntaron en la llamada del vídeo 46), con la
creatina y el pre-entreno como personajes y una ficha que se va rellenando.

**Guion (16 s):** se puede, pero antes mira la etiqueta del pre-entreno; sorpresa: él ya lleva creatina. Suma las
dos cantidades y no pases de la dosis del bote. Y el pre-entreno, de noche no, que lleva cafeína. Cierra con «¿otra
duda? Comenta». Sin promesas de músculo ni de peso.

Voces: creatina `ef_dora` a 1,05; pre-entreno `em_santa` a 1,2 en la línea 3 (`tools/voces.json`). Cocina del flaco.
Motor común: `../comun/mitos`. La lupa es la versión «bold» de Phosphor (`assets/icons/lupa.svg`) para que se vea
la etiqueta a través.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-47
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
