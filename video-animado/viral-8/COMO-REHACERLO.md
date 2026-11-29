# Vídeo viral 8 · El Armario · Capítulo 2: el pre-entreno a las 23:00

**Formato que copia:** microserie de objetos que hablan con capítulos, «anteriormente…», cortes de reality
y final abierto con petición de comentarios.

**Capítulo 2 (30 s):** resultado de la votación (creatina y proteína pueden ir juntas), Whey presume
(«te lo dije»), el flaco se toma el pre-entreno a las 23:00, el pre-entreno no para y a la 1:00 el flaco
sigue mirando el techo mientras los demás duermen. Aviso: casi todos los pre-entrenos llevan cafeína; por la
noche, ojo con el sueño. Running gag: el omega 3 sigue sin abrir.

Mismo reparto y voces que el capítulo 1 (`tools/voces.json`). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-8
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
