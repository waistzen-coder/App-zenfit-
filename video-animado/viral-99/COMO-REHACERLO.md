# Vídeo viral 99 · Expectativa vs realidad: aguantar un minuto de plancha

**Formato que copia:** «expectativa vs realidad» (como el 84 y el 94): dos parejas de planos, la expectativa con luz
dorada y la realidad con luz azul, y un consejo al final.

**Guion (23,8 s):** «Expectativa vs realidad: aguantar un minuto de plancha. Expectativa: un minuto firme… mientras miro
el móvil tan tranquilo. Realidad: a los diez segundos… empiezo a temblar. Expectativa: el minuto pasa volando.
Realidad: miro el cronómetro… y llevo veinte segundos. Consejo: espalda recta, sin hundir la cadera… y empieza por
series cortas. ¿Cuánto aguantas tú? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0 (el flaco, en primera persona, como en el 94). Novedad del motor: `gira`, que gira el cuerpo
entero de un personaje sobre los pies (en grados); las manos y la cabeza giran con él, así que los props que lleva en
la mano y las gotas de sudor siguen en su sitio. La plancha es `gira: 78` con los antebrazos apoyados
(`{ aL: -90, eL: -90, aR: 90, eR: 90 }`) y los pies 32 por encima del suelo para apoyarse en las puntas. En la primera
expectativa sujeta el móvil delante de la cara; en las realidades tiembla cada vez más (`temblor`) con gotas de sudor,
y en «segundos» se derrumba (`gira: 90`, tumbado). Píldoras EXPECTATIVA VS REALIDAD, 1 MINUTO DE PLANCHA, UN MINUTO
FIRME, MIRANDO EL MÓVIL, 10 SEGUNDOS… + ¡EMPIEZO A TEMBLAR!, 1 MINUTO… ¡VOLANDO!, MIRO EL CRONÓMETRO… + ¡LLEVO 20
SEGUNDOS!; tarjeta de consejo con ESPALDA RECTA, SIN HUNDIR LA CADERA y SERIES CORTAS AL EMPEZAR; la llamada pregunta
«¿CUÁNTO AGUANTAS TÚ?» con el ejemplo «¡30 segundos y gracias!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-99
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
