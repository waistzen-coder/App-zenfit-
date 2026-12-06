# Vídeo viral 148 · POV: eres la polea del gym (todos te sueltan de golpe)

**Formato que copia:** POV de un objeto del gimnasio que habla en primera persona (como la pesa rusa del 138 y el reloj
de pared del 143).

**Guion (21,3 s):** «POV: eres la polea del gym. Viene uno, me pone todo el peso… y tira con todas sus fuerzas. Una
repetición… otra… ¡y me suelta de golpe! ¡Clonc! ¡Que soy de hierro, no de goma! Viene otra… diez repeticiones
perfectas… y al final, ¡también me suelta! Consejo: acompaña el peso hasta abajo… y suelta despacio. ¿Tú también me
sueltas? Comenta.» Sin promesas de salud. No nombra marcas.

La línea 3 era «Una… dos…», pero la voz la decía en 0,26 s, sin tiempo para enseñar dos repeticiones; se cambió por
«Una repetición… otra…».

Voz: `em_alex` a 1,0 en todas las líneas (la polea).

En el gimnasio, delante del espejo. La polea tiene cara en los cinco discos de arriba, los que suben. POV: ERES LA
POLEA… → …DEL GYM. VIENE UNO… → …¡Y ME PONE TODO EL PESO! (señala el pasador; la polea suda) → ¡Y TIRA A TOPE! (tríceps
en polea: el cable baja hasta sus manos y los discos suben) → UNA REPETICIÓN… → …OTRA… → ¡Y ME SUELTA DE GOLPE! (el
agarre sube de golpe hasta la polea, los discos caen: golpe metálico, sacudida y rayos). De cerca: ¡CLONC! → «¡SOY DE
HIERRO…» → «…NO DE GOMA!» (la polea, enfadada y temblando; él saca bíceps y se va). VIENE OTRA… → ¡DIEZ PERFECTAS!
(Laura, repeticiones rápidas; sale una estrella) → Y AL FINAL… → …¡TAMBIÉN ME SUELTA! (otro golpe). La tarjeta del
consejo: ACOMPÁÑALO HASTA ABAJO (Laura tira y deja bajar los discos despacio) / SUELTA DESPACIO. La llamada pregunta
«¿TÚ TAMBIÉN LA SUELTAS?» con el ejemplo «¡yo la acompaño!».

**Novedad en el motor común** (`../comun/mitos/construir.mjs` y `serie.js`): `poleaviva`, la máquina de poleas que
habla. La cara va en los discos que suben (se mueven con `yk`, negativo = arriba). El cable baja de la polea de delante
(`lado`: -1 a la izquierda) hasta el agarre, que en los tramos de `tira` (`[desde, hasta, quién]`) va entre las manos
de ese personaje y, al soltarlo, sube hasta la polea. Va delante de los personajes para que el cable y el agarre se vean
en sus manos.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-148
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
