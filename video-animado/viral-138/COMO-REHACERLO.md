# Vídeo viral 138 · POV: eres la pesa rusa

**Formato que copia:** el POV de un objeto del gimnasio que habla (como el disco, la mancuerna o el rodillo). Aquí
narra una pesa rusa a la que todos usan mal.

**Guion (20,5 s):** «POV: eres la pesa rusa del gym. Viene uno, me coge… y me balancea solo con los brazos. ¡Que no!
¡El impulso sale de la cadera! Viene otra… y me sube por encima de la cabeza… arqueando la espalda. ¡Ay, ay, ay!
Consejo: empieza con poco peso… y pide a un monitor que te enseñe la técnica. ¿Tú ya me sabes usar? Comenta.» Sin
promesas de salud. No nombra marcas.

Voz: `em_alex` a 1,0 (la pesa rusa).

En la zona de pesas. POV: LA PESA RUSA (la pesa amarilla de 16 kg, de cerca, en el suelo). VIENE UNO… ¡ME COGE! (Rubén
llega, se agacha y la coge con las dos manos) → ME BALANCEA… → ¡SOLO CON LOS BRAZOS! (dos balanceos subiendo los brazos
y echándose atrás). ¡QUE NO! (la pesa, enfadada, tiembla) → IMPULSO: ¡LA CADERA! (Rubén lo hace bien: bisagra de cadera
con la pesa entre las piernas y la cadera empuja). VIENE OTRA… → ME SUBE… → ¡ENCIMA DE LA CABEZA! (Laura la sube de un
tirón por encima de la cabeza) → …¡ARQUEANDO LA ESPALDA! (se echa hacia atrás). ¡AY, AY, AY! (de cerca: la pesa,
asustada, tiembla allí arriba). La tarjeta del consejo: EMPIEZA CON POCO PESO / PIDE AYUDA A UN MONITOR (Laura la baja).
La llamada pregunta «¿YA ME SABES USAR?» con el ejemplo «¡de cadera!».

**Novedades en el motor común** (`../comun/mitos/construir.mjs` y `serie.js`):

- `pesarusa`: una pesa rusa (kettlebell) que habla (`kg`, «16 KG» por defecto; `color`, `colorOscuro`). Bola de radio
  130 y asa encima; el agarre queda 330 por encima del suelo y es su pivote al girar (`rot`). Se mueve con `xk`/`yk` y
  tiembla con `temblor`; la cara gira al revés, sobre el centro de la bola, para quedarse derecha.
- Agarrar con las dos manos: con `quien` y `agarra` (tramos de tiempo), el asa va al punto medio entre las dos manos
  del personaje. En `tools/episodio.mjs`, `movs()` saca de una sola lista la postura (`P(a)`: los dos brazos juntos al
  frente), la inclinación, la sentadilla y el giro de la pesa (cuelga en la línea de los brazos).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-138
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
