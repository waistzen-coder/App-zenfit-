# Vídeo viral 164 · Expectativa vs realidad: hacer saltos de tijera

**Formato que copia:** «Expectativa vs realidad» (Laura narra en primera persona; tinte amarillo y brillos en la
expectativa, azul y gotas de sudor en la realidad), como el 89 (comba) y el 159.

**Guion (21,9 s):** «Expectativa vs realidad: hacer saltos de tijera. Expectativa: brazos arriba, piernas abiertas…
ligera como una pluma. Realidad: brazos arriba… piernas cerradas… ¡no coordino nada! Expectativa: cincuenta seguidos.
Realidad: diez… y me falta el aire. Consejo: empieza despacio… y coordina brazos y piernas. ¿Tú también te
descoordinas? Comenta.» Sin promesas de salud: el consejo es solo de técnica.

Voz: `ef_dora` a 1,05.

Expectativa: saltos limpios al ritmo (BRAZOS ARRIBA… → …PIERNAS ABIERTAS… → …¡LIGERA COMO UNA PLUMA!, con la pluma).
Realidad: brazos arriba con las piernas cerradas, luego al revés, luego un brazo sí y otro no (¡NO COORDINO NADA!,
con el icono de barajar, una interrogación y una sacudida). Expectativa: 50 SEGUIDOS (saltos rápidos, rayo). Realidad:
DIEZ… → …Y ME FALTA EL AIRE (se dobla con las manos hacia las rodillas, como en el 89). Tarjeta CONSEJO: EMPIEZA
DESPACIO · COORDINA BRAZOS Y PIERNAS (y lo hace, despacio). La llamada: «¿TE DESCOORDINAS?» con el ejemplo «¡mis
brazos van por libre!».

Cada salto es una entrada de la lista `SALTOS` en `tools/episodio.mjs` (palabra, segundos, brazos, piernas, altura);
de ahí salen la altura, la pose y las piernas, y cada cambio ocurre en el aire.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-164
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
