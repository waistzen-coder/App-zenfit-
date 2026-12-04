# Vídeo viral 62 · La creatina responde: «¿Cómo la guardo en casa?»

**Formato que copia:** responder a un comentario con un vídeo (era el ejemplo de la llamada del vídeo 57).

**Guion (14 s):** «¿Que cómo me guardas en casa? Fácil. Bien cerrada, en un sitio fresco y seco. Nada de dejarme
al lado de la cafetera… ni encima del horno. Y el cacito, siempre seco: si le entra agua, me hago bloques. ¿Otra
duda? Comenta.» Consejos de conservación, sin promesas de salud.

Voz: `ef_dora` a 1,05. Cocina; el comentario de @usuario abre el vídeo; tarjeta «¿CÓMO ME GUARDO?» con dos filas
(BIEN CERRADA, SITIO FRESCO Y SECO); plano cerrado del bote con los iconos de la cafetera y del fuego temblando y la
píldora ¡LEJOS DEL CALOR!; el flaco con el cacito y la gota (CACITO SIEMPRE SECO, ¡BLOQUES!). Motor común:
`../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-62
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
