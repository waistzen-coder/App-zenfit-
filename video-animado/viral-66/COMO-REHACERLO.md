# Vídeo viral 66 · Expectativa vs realidad: el día después de pierna

**Formato que copia:** «expectativa vs realidad» en dos tiempos, con la expectativa en luz amarilla y la realidad
en azul.

**Guion (24 s):** «Expectativa vs realidad: el día después de pierna. Expectativa: te levantas como nuevo y entras
en la cocina dando saltitos. Realidad: entras como un pingüino… y temblando. Expectativa: se te cae el batido y lo
recoges al momento. Realidad: lo miras… y lo dejas en el suelo hasta mañana. Consejo: sube la carga poco a poco y
respeta los descansos. ¿Cuántos días te dura? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0. Cocina; capa `oscuro` amarilla en las expectativas y azul en las realidades; el flaco entra
trotando con brillos y luego como un pingüino (balanceo con `lean`, temblor y gotas de sudor); el batido cae al
suelo y se queda allí; píldoras COMO NUEVO, MODO PINGÜINO, ¡AL MOMENTO!, HASTA MAÑANA; tarjeta de consejo con dos
filas. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-66
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
