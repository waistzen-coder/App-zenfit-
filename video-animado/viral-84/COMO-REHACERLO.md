# Vídeo viral 84 · Expectativa vs realidad: tu primera dominada

**Formato que copia:** «expectativa vs realidad», narrado en primera persona, con un consejo al final.

**Guion (22,5 s):** «Expectativa vs realidad: tu primera dominada. Expectativa: salto a la barra… y subo como si nada.
Realidad: salto a la barra… y me quedo colgando. Expectativa: diez seguidas, y bajo saludando. Realidad: subo… tres
centímetros. Consejo: empieza con dominadas asistidas o con goma elástica… y ve sumando poco a poco. ¿Cuántas haces
tú? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0. Objeto nuevo del motor: `barrafija` (barra de dominadas con dos postes; `y` es la altura de la
barra). Los personajes tienen opciones nuevas: `barraFija` (altura de la barra) y `colgado` (cuándo están colgados);
mientras cuelgan, el motor les sube o les baja para que las manos queden siempre en la barra, así que una dominada
es solo cambiar los brazos de estirados (`arriba`) a doblados. El flaco está en el gimnasio, en x 3600; capa amarilla
en las expectativas y azul en las realidades. Píldoras EXPECTATIVA VS REALIDAD, 1ª DOMINADA, COMO SI NADA,
COLGANDO…, 10 SEGUIDAS, ¡HOLA, HOLA! y +3 CM; tarjeta de consejo con DOMINADAS ASISTIDAS, O CON GOMA ELÁSTICA y
POCO A POCO; la llamada pregunta «¿CUÁNTAS HACES TÚ?» con el ejemplo «¡voy por la segunda!». Motor común:
`../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-84
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
