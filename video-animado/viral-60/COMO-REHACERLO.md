# Vídeo viral 60 · El Armario · capítulo 12: llega la proteína vegetal

**Formato que copia:** microdrama por capítulos con «anteriormente…» (sigue al capítulo 11).

**Guion (20 s):** llega alguien nuevo al armario: la proteína vegetal, de guisante y arroz. El whey desconfía
(«¿vegetal? ¿Y tú qué haces aquí?»); ella viene para Laura, que no toma lácteos. El whey acepta… pero el batido de
chocolate sigue siendo suyo. La creatina: aquí cabe todo el mundo. Cierra con «¿quién debería llegar al armario?
Comenta». Sin promesas de salud.

Voces (`tools/voces.json`): la creatina narra con `ef_dora` a 1,05; la vegetal (líneas 3 y 5) con `em_santa` a
1,05; el whey (líneas 4 y 6) con `em_alex` a 0,95; `tools/pronuncia.json`: whey → «güei». Seis botes `botevivo` en
la encimera (los botes se han corrido a la izquierda para que quepa la vegetal antes de la nevera); la vegetal cae
desde arriba (`yk`) con brillos; Laura entra al decir su nombre. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-60
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
