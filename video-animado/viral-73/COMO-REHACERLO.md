# Vídeo viral 73 · La creatina responde: «¿Y con leche vegetal?»

**Formato que copia:** «responder comentarios»: el bote contesta una pregunta que dejó un seguidor (era el
ejemplo de la llamada del vídeo 67).

**Guion (14,7 s):** «¿Que si me puedes tomar con leche vegetal? ¡Claro! De avena, de soja o de almendra: la que más
te guste. Eso sí: prepárame y tómame al momento, no me dejes para mañana. Lo que cuenta es la constancia: tres
gramos, cada día. ¿Otra duda? Comenta.» Consejos de uso, sin promesas de salud.

Voz: `ef_dora` a 1,05. Cocina; el comentario «¿Y con leche vegetal?» abre el vídeo; tarjeta «¿CON CUÁL ME TOMAS?»
con tres filas (avena, soja, almendra); píldoras AL MOMENTO, ¡NO PARA MAÑANA!, CONSTANCIA y 3 G, CADA DÍA; la
llamada propone «¿y con café?». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-73
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
