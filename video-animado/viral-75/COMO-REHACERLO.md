# Vídeo viral 75 · El Armario · capítulo 15: llega un bote nuevo

**Formato que copia:** microdrama por capítulos («El Armario»), el que pidió la llamada del capítulo 14 (vídeo 70).

**Guion (20,6 s):** ver `_guiones/viral-75.txt`. Llega un paquete; el whey se pregunta quién será; sale… otra
creatina. La creatina se asusta («¿me vais a cambiar?») y la nueva la tranquiliza: es de repuesto, para cuando se
acabe. «…¿Cuando me acabe?». El whey: «Esto se pone interesante». Sin promesas de salud.

Voces: `ef_dora` a 1,05 (la creatina), `em_alex` a 0,95 (el whey, líneas 3 y 8) y `em_santa` a 1,1 (la creatina
nueva, líneas 4 y 6), con `tools/voces.json` y `tools/pronuncia.json` (whey → güei). Cocina con el armario de
botes; la nueva ocupa el hueco entre el whey y la vegetal (un paquete que tiembla y, al abrirse, salta con
brillos); píldoras ANTERIORMENTE…, ¡UN PAQUETE!, ¿QUIÉN SERÁ?, ¡HOLA!, ¿OTRA CREATINA?, DE REPUESTO, ¿CUANDO ME
ACABE? e INTERESANTE…; la llamada pregunta «¿QUÉ PASA EN EL CAP. 16?» con el ejemplo «¡que se hagan amigas!».
Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-75
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
