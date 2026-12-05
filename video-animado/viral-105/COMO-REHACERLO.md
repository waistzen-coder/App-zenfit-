# Vídeo viral 105 · La creatina responde: «¿Puedo compartir el bote con mi pareja?»

**Formato que copia:** «la creatina responde» (como el 85, el 90, el 95 y el 100): el bote que habla contesta un
comentario. La llamada del 100 ponía de ejemplo «¿puedo llevarte de viaje?», pero ese tema ya salió en el vídeo 57, así
que la pregunta se cambió por esta.

**Guion (15,2 s):** «¿Que si me puedes compartir con tu pareja? ¡Claro que sí! Eso sí: cada uno, sus tres gramos al
día. Así que un bote de trescientos gramos… os dura la mitad: cincuenta días. Truco: dejadme a la vista… y así no se le
olvida a nadie. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cuenta (300 g ÷ 6 g al día = 50 días) y un
consejo de uso.

Voz: `ef_dora` a 1,05 (la creatina, como en el 90, el 95 y el 100). Escena en la cocina: el comentario «¿Puedo compartir
el bote con mi pareja?» abre el vídeo; en «Claro» Laura y el flaco (la pareja) levantan los brazos, salen corazones y la
píldora ¡CLARO QUE SÍ!. Tarjeta LA CUENTA con 2 × 3 g AL DÍA, BOTE DE 300 g y = 50 DÍAS, cada fila en su palabra,
mientras los dos sostienen su batido. Plano corto del bote para el truco (DÉJAME A LA VISTA, con un ojo junto al bote,
y ¡QUE NO SE OLVIDE NADIE!). La llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿qué es el monohidrato?» (la próxima
pregunta de la serie). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-105
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
