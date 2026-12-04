# Vídeo viral 67 · La creatina responde: «¿La puedo tomar con zumo?»

**Formato que copia:** «responder comentarios»: el bote contesta una pregunta que dejó un seguidor (era el
ejemplo de la llamada del vídeo 62).

**Guion (13,7 s):** «¿Que si me puedes tomar con zumo? ¡Claro! Con agua, con zumo o en tu batido: como más te
guste. Eso sí: remueve bien, que no queden grumos en el fondo. Lo que cuenta es la constancia: tres gramos, cada
día. ¿Otra duda? Comenta.» Consejos de uso, sin promesas de salud.

Voz: `ef_dora` a 1,05. Cocina; el comentario «¿La puedo tomar con zumo?» abre el vídeo; tarjeta «¿CON QUÉ ME
TOMAS?» con tres filas (agua, zumo, batido); el flaco agita el batido con flechas de remover; píldoras REMUEVE
BIEN, ¡SIN GRUMOS!, CONSTANCIA y 3 G, CADA DÍA; la llamada propone «¿y con leche vegetal?». Motor común:
`../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-67
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
