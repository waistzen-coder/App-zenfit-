# Vídeo viral 188 · POV: eres el balón medicinal

**Formato que copia:** «POV: eres el objeto del gym que habla» (como la esterilla, la mancuerna o la polea de los
anteriores): el objeto cuenta su día y al final da un consejo práctico.

**Guion (18,5 s):** «POV: eres el balón medicinal del gym. Llega uno… me coge… sentadilla… ¡y me lanza contra la
pared! ¡Pum! Reboto… y… ¿nadie me coge? ¡Uy! ¡Perdona! Y yo, rodando por todo el gym… otra vez. Consejo: lánzalo a una
altura que controles… y cógelo con las dos manos. ¿Tú lo coges o lo esquivas? Comenta.» Sin promesas de salud: solo un
consejo de técnica.

Voces: `em_alex` a 1,05 (el balón, que narra) y `em_santa` a 1,1 en la línea 4 (Rubén, «¡Uy! ¡Perdona!»).
«gym» se pronuncia «yim» (`tools/pronuncia.json`). El balón es el `fitball` de la serie, pequeño y marrón, con cara.

Plano de Rubén (con cinta) llegando al balón: lo coge con las dos manos (`agarra`), hace la sentadilla y lo lanza
contra la diana de la pared. ¡PUM! (sacudida y temblor), rebota… «…¿NADIE ME COGE?» mientras Rubén se aparta con
miedo; «¡UY! ¡PERDONA!». Plano abierto: el balón rueda por todo el gym (gira de verdad, `rot` según la distancia
recorrida) con RODANDO POR TODO EL GYM… → …OTRA VEZ y una espiral de mareo. Consejo: Rubén con el balón en las dos
manos y la tarjeta A UNA ALTURA QUE CONTROLES · CÓGELO CON LAS DOS MANOS. Llamada: «¿LO COGES O LO ESQUIVAS?» con el
ejemplo «¡yo lo esquivo!».

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-188
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
