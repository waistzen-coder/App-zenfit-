# Vídeo viral 90 · La creatina responde: «¿Es apta para veganos?»

**Formato que copia:** «responder a un comentario»: sale el comentario y el personaje lo contesta (lo pidió la
llamada del vídeo 85).

**Guion (16,9 s):** la creatina de la cocina contesta a «¿Es apta para veganos?»: el monohidrato suele fabricarse sin
nada de origen animal; eso sí, ojo con las cápsulas, que algunas llevan gelatina. Truco: mira la etiqueta y busca el
sello vegano. Y recuerda: no sustituye una dieta variada. ¿Otra duda? Comenta. Sin promesas de salud.

Voz: `ef_dora` a 1,05. Prop nuevo del motor: `capsulas` (bote de cápsulas y tres cápsulas sueltas en la encimera).
La creatina está en x 5820, las cápsulas en 6150 y el flaco en 6360. Píldoras MONOHIDRATO, SIN ORIGEN ANIMAL,
¡OJO CON LAS CÁPSULAS!, ALGUNAS: GELATINA y COME VARIADO (con naranja, huevo y cereales); tarjeta TRUCO con MIRA LA
ETIQUETA y BUSCA EL SELLO VEGANO; la llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿por qué se me apelmaza?».
Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-90
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
