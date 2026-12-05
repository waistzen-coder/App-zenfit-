# Vídeo viral 95 · La creatina responde: «¿Por qué se me apelmaza?»

**Formato que copia:** «la creatina responde» (como el 85 y el 90): el bote que habla contesta un comentario. Esta
pregunta la puso como ejemplo la llamada del vídeo 90.

**Guion (16,7 s):** «¿Que por qué me apelmazo? Por la humedad. Si me dejas abierta… o metes la cuchara mojada… me hago
piedra. Truco: cierra bien la tapa, cuchara seca… y guárdame en un sitio fresco y seco. ¿Ya tengo grumos? Deshazlos con
la cuchara… y mira la fecha de la etiqueta. ¿Otra duda? Comenta.» Sin promesas de salud.

Voz: `ef_dora` a 1,05 (la creatina, como en el 90). Escena en la cocina: el comentario «¿Por qué se me apelmaza?»
abre el vídeo; plano corto del bote con tres gotas de agua a su alrededor (de «humedad» a «Truco»); al decir «piedra» el
bote se enfada y tiembla, con una sacudida de cámara. Píldoras LA HUMEDAD, TAPA ABIERTA, CUCHARA MOJADA, ¡ME HAGO PIEDRA!,
¿YA HAY GRUMOS?, DESHAZLOS y MIRA LA FECHA; tarjeta de truco con CIERRA BIEN LA TAPA, CUCHARA SECA y SITIO FRESCO Y SECO;
la llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿cuánto me dura un bote?» (la próxima pregunta de la serie). Motor
común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-95
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
