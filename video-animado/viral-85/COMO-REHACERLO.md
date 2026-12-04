# Vídeo viral 85 · La creatina responde: «¿Sabe a algo?»

**Formato que copia:** «responder a un comentario»: sale el comentario y el personaje lo contesta (lo pidió la
llamada del vídeo 79).

**Guion (17,6 s):** la creatina de la cocina contesta a «¿Sabe a algo?»: si es monohidrato sin sabor, a casi nada;
eso sí, si no la remueves se queda en el fondo como arenilla. Truco: con agua, con zumo o en tu batido… y remueve
bien. ¿Y si es de sabor? Sabe a lo que diga la etiqueta. Tres gramos al día, como más te guste. ¿Otra duda? Comenta.
Son consejos de uso, sin promesas de salud.

Voz: `ef_dora` a 1,05. Objetos nuevos del motor: `vaso` y `vasoArena` (un vaso con cucharilla; el segundo lleva la
arenilla en el fondo). En la encimera, el vaso con arenilla cambia al vaso limpio en «bien», con un icono de remover
al lado. La creatina está en x 5820, el vaso en 6060 y el flaco en 6300. Píldoras SIN SABOR: CASI NADA, ARENILLA EN
EL FONDO, ¿DE SABOR?, LO QUE DIGA LA ETIQUETA, 3 G AL DÍA y COMO MÁS TE GUSTE; tarjeta CÓMO TOMARLA con CON AGUA,
CON ZUMO, EN TU BATIDO y Y REMUEVE BIEN; la llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿es apta para veganos?».
Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-85
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
