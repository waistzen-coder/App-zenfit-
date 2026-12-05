# Vídeo viral 114 · Expectativa vs realidad: volver al gym después de las vacaciones

**Formato que copia:** «expectativa vs realidad» (como el 89, el 94, el 99, el 104 y el 109), con el tinte dorado para
la expectativa y el azul oscuro para la realidad.

**Guion (23,7 s):** «Expectativa vs realidad: volver al gym después de las vacaciones. Expectativa: vuelvo como si
nada… con el mismo peso que antes. Realidad: con la mitad… ya me cuesta. Expectativa: voy los cinco días de la semana.
Realidad: el lunes, sí… y el martes: "ya si eso, mañana". Consejo: vuelve poco a poco… y apunta tus días en el
calendario. ¿Cuánto tardas tú en coger el ritmo? Comenta.» Sin promesas de salud.

Voz: narra Rubén con `em_santa` a 1,05; «gym» se lee «yim» (`tools/pronuncia.json`).

Empieza en el gimnasio: Rubén vuelve con gafas de sol, un avión y un sol (EXPECTATIVA VS REALIDAD, VOLVER DE
VACACIONES), y hace bíceps. Expectativa: se quita las gafas y sube la barra con seis discos por encima de la cabeza como
si nada, con brillos (COMO SI NADA, MISMO PESO QUE ANTES). Realidad: con tres discos (la mitad) se queda a la altura de
los hombros, temblando y sudando (CON LA MITAD…, …YA ME CUESTA). Las dos últimas, en la cocina, con un calendario en la
pared: en la expectativa, con la bolsa de IRON FUEL en la mano, las hojas pasan de LUN a VIE (5 DÍAS A LA SEMANA); en la
realidad, el lunes levanta los brazos con un check verde (EL LUNES, SÍ), la hoja pasa a MAR (Y EL MARTES…) y abre los
brazos, cansado, junto a un sofá («YA SI ESO, MAÑANA»). Tarjeta CONSEJO con VUELVE POCO A POCO y APUNTA TUS DÍAS. La
llamada pregunta «¿CUÁNTO TARDAS TÚ?» con el ejemplo «¡dos semanas!». Motor común: `../comun/mitos`.

Cambio en el motor común (`serie.js`): en el calendario, los textos de tres letras (LUN, MAR…) se ven a 84 px para que
quepan en la hoja (antes, 92), y los de cuatro o más, a 66.

```bash
VOZ=em_santa VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-114
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
