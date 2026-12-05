# Vídeo viral 100 · La creatina responde: «¿Cuánto me dura un bote?»

**Formato que copia:** «la creatina responde» (como el 85, el 90 y el 95): el bote que habla contesta un comentario.
Esta pregunta la puso como ejemplo la llamada del vídeo 95.

**Guion (16,3 s):** «¿Que cuánto te duro? Haz la cuenta. Si tomas tres gramos al día… un bote de trescientos
gramos… te dura cien días. ¡Más de tres meses! Truco: mide con el cacito… y apunta en la tapa el día que me abres. Y
ciérrame bien después de cada uso. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cuenta (300 g ÷ 3 g al día =
100 días) y consejos de uso.

Voz: `ef_dora` a 1,05 (la creatina, como en el 90 y el 95). Escena en la cocina: el comentario «¿Cuánto me dura un
bote?» abre el vídeo y en «Haz» sale una calculadora junto al bote; tarjeta LA CUENTA con 3 g AL DÍA, BOTE DE 300 g y
= 100 DÍAS, cada fila en su palabra; en «Más» el bote salta con brillos y el flaco levanta los brazos (¡MÁS DE 3
MESES!). Plano corto del bote para el truco (TRUCO: MIDE CON EL CACITO, APÚNTALO EN LA TAPA, con un icono de calendario
junto a la tapa) y plano medio para CIÉRRAME BIEN. La llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿puedo llevarte de
viaje?» (la próxima pregunta de la serie). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-100
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
