# Vídeo viral 38 · POV: eres la mochila del gym del flaco

**Formato que copia:** «POV: eres…» con inventario de objetos.

**Guion (18 s):** la mochila enseña lo que lleva: una toalla sin estrenar, el shaker del día siete, tres calcetines desparejados y unos cascos hechos un nudo… ¿y la creatina? En casa, otra vez: «¡que me lleves!». Cierra con «¿qué llevas tú en la mochila? Comenta». Sin declaraciones de salud.

Voces: mochila `em_santa` 0,95, creatina `ef_dora` 1,05 (`tools/voces.json`). Gimnasio y cocina. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-38
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
