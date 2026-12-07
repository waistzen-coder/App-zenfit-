# Vídeo viral 182 · El Armario · cap. 36: ¡noche de pelis!

**Formato que copia:** «El Armario» (microdrama de los botes de la cocina), como el 177. Lo pidió la llamada del cap. 35
(ejemplo «¡noche de pelis!»).

**Guion (17,6 s):** «Anteriormente, en El Armario: ¡limpieza de armario! Hoy: ¡noche de pelis! Todos abajo… y luces
fuera. —¿Qué ponemos? ¡Una de miedo! —¡Esta! «La noche del bote vacío». —¡Aaah! ¡No queda ni un cacito! —Tranquilos…
a tres gramos al día, yo tengo para rato. ¿Qué pasa en el capítulo treinta y siete? Comenta.» La peli es inventada.
Sin promesas de salud: solo la cantidad de la declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina de siempre), `em_santa` a 1,2 en las líneas 3 y 5 (el pre-entreno) y `em_alex` a
1,15 en la línea 4 (la creatina nueva), como en el 177.

Los cinco botes en la balda, como al final del cap. 35 (…¡LIMPIEZA DE ARMARIO!). HOY: ¡NOCHE DE PELIS! → ¡TODOS ABAJO!:
saltan uno tras otro a la encimera → …¡Y LUCES FUERA!: aparece la tableta en la balda, la cocina se queda a oscuras y la
luz de la pantalla cae sobre los botes, que miran arriba como en el cine. Plano del pre-entreno: «¿QUÉ PONEMOS?» →
«¡UNA DE MIEDO!» (fantasma). La nueva señala la pantalla: «¡ESTA!» → «LA NOCHE DEL BOTE VACÍO». ¡Susto! (sale un
fantasma en la pantalla y saltan todos): ¡AAAH! → «¡NO QUEDA NI UN CACITO!». La creatina, tranquila: «TRANQUILOS…» →
3 g AL DÍA… → …¡TENGO PARA RATO!. La llamada: «¿Y EN EL CAP. 37?» con el ejemplo «¡concurso de talentos!».

Prop nuevo en el motor común (`comun/mitos/construir.mjs`): `tabletPeli`, una tableta apaisada en su soporte con la peli
en la pantalla (de noche: la luna y un bote vacío en línea discontinua). La oscuridad es un `oscuro` en el fondo (por
detrás de la tableta y de los botes) y la luz de la pantalla, un `foco`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-182
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
