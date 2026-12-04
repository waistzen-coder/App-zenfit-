# Vídeo viral 76 · Expectativa vs realidad: el propósito de Año Nuevo

**Formato que copia:** «expectativa vs realidad» en versión de temporada, narrado en primera persona.

**Guion (25,7 s):** «Expectativa vs realidad: el propósito de Año Nuevo. Expectativa: uno de enero, me apunto al gym…
y voy todos los días. Realidad: el día dos está lleno… y no queda ni una máquina libre. Expectativa: en febrero sigo
yendo, más motivado que nunca. Realidad: en febrero… ¿dónde dejé la tarjeta del gym? Consejo: empieza con dos o tres
días por semana, y apunta cada entreno. ¿Cuál es tu propósito? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0 con `tools/pronuncia.json` ({"gym": "yim"}). Gimnasio (`pared` x 1900, ancho 2800) para enero y
la expectativa de febrero; la cocina para la realidad de febrero (el flaco busca la tarjeta con una lupa). Capa
amarilla en las expectativas y azul en las realidades; el día dos, el gimnasio lleno (Laura, Rubén, Marta, la vecina
y el compañero); píldoras EXPECTATIVA VS REALIDAD, PROPÓSITO DE AÑO NUEVO, 1 DE ENERO, ¡TODOS LOS DÍAS!, DÍA 2:
LLENO, MÁQUINAS LIBRES: 0, FEBRERO, + MOTIVADO, FEBRERO… y ¿Y MI TARJETA?; tarjeta de consejo con dos filas; la
llamada pregunta «¿CUÁL ES TU PROPÓSITO?» con el ejemplo «¡3 días por semana!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-76
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
