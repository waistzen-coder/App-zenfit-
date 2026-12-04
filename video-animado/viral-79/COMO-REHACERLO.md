# Vídeo viral 79 · La creatina responde: «¿Cuánto es un cacito?»

**Formato que copia:** «responder a un comentario» (la pegatina de respuesta arriba y el bote contesta), consejo de uso.

**Guion (15,5 s):** «¿Que cuánto es un cacito? Depende del bote. Mira la etiqueta: ahí pone cuántos gramos lleva. Llénalo
raso… no colmado. ¿No te fías? Usa una báscula de cocina: tres gramos. Lo que cuenta es la constancia: tres gramos, cada
día. ¿Otra duda? Comenta.» Solo la dosis de 3 g al día; sin promesas de salud.

Voz: `ef_dora` a 1,05. Cocina con el bote de creatina que habla y el flaco; pegatina «Respuesta a @usuario» con la
pregunta (la cabecera ahora va a 42 para que se lea a 46 px o más); tarjeta CÓMO MEDIRLO con MIRA LA ETIQUETA, GRAMOS POR
CACITO, LLÉNALO RASO y NO COLMADO; el flaco sujeta una báscula de cocina (prop nuevo del motor: `bascula`) y le cae
un cacito encima. Píldoras DEPENDE DEL BOTE, ¿NO TE FÍAS?, BÁSCULA DE COCINA, 3 G Y LISTO, CONSTANCIA y 3 G, CADA DÍA;
la llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿sabe a algo?» (será el 85). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-79
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
