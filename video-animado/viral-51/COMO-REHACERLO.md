# Vídeo viral 51 · El Armario · capítulo 10: el pre-entreno quiere ser el favorito

**Formato que copia:** microdrama por capítulos con «anteriormente…» (sigue al capítulo 9, el duelo de shakers).

**Guion (19 s):** el pre-entreno tiene un plan: ser el favorito del flaco («¡mírame! Soy rojo, brillo y sé a
sandía»). Pero son las diez de la noche y el flaco quiere dormir, así que hoy elige a la creatina: tres gramos, como
cada día. Cierra con la pregunta «¿equipo pre-entreno o equipo creatina? Comenta». Sin promesas de salud.

Voces: la creatina con `ef_dora` a 1,05; el pre-entreno (línea 3) con `em_santa` a 1,2 (`tools/voces.json`);
`tools/pronuncia.json`: shaker → «chéiker». Los cinco botes del armario son `botevivo` (omega 3, creatina, pre,
whey con gafas y multi); los que no hablan llevan `habla: CALLA`. La noche es `oscuro` casi negro al 40 % con la
píldora «22:00»; el flaco entra trotando con `zzz`. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-51
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
