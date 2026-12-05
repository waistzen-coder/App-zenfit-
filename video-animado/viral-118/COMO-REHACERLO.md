# Vídeo viral 118 · POV: eres la toalla olvidada en el banco

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 93, el 98, el 103, el 108 y el 113): el
objeto cuenta su día en primera persona y acaba con un consejo.

**Guion (20,0 s):** «POV: eres la toalla olvidada en el banco. Mi dueño terminó hace una hora… y se fue sin mí.
Viene uno, sudando… y me mira. ¡Uy, una toalla! Justo lo que necesitaba. ¡No! ¡No! ¡Que no soy tuya! Se seca la
cara… y me deja otra vez en el banco. Consejo: entrena con tu propia toalla… y llévatela al terminar. ¿Te ha pasado?
Comenta.» Sin promesas de salud.

Voces: la toalla habla con `ef_dora` a 1,08; Rubén dice su frase («¡Uy, una toalla! Justo lo que necesitaba») con
`em_santa` a 1,05 (`tools/voces.json`). «gym» se lee «yim» (`tools/pronuncia.json`).

Primer plano de la toalla doblada encima del banco (el banco también tiene cara, pero no habla: solo mira y pone
cejas). El dueño coge su bolsa y se va sin ella (MI DUEÑO TERMINÓ… + …Y SE FUE SIN MÍ, con un reloj). Llega Rubén
sudando, la mira y la señala («¡UY, UNA TOALLA!» + «JUSTO LO QUE NECESITABA»). Plano corto: la toalla, en sus manos,
tiembla y protesta enfadada (¡NO! ¡NO! + ¡QUE NO SOY TUYA!). Rubén se seca la cara con ella y la vuelve a dejar en el
banco, empapada y triste (SE SECA LA CARA… + …Y ME DEJA OTRA VEZ). Tarjeta CONSEJO con ENTRENA CON TU TOALLA y
LLÉVATELA AL TERMINAR. La llamada pregunta «¿TE HA PASADO?» con el ejemplo «¡me dejé tres!».

**Novedad en el motor común** (`../comun/mitos`): la toalla que habla es un objeto nuevo, `toallaviva` (una toalla
doblada con la misma cara y animación que el rodillo: habla, parpadea, cejas y mirada; se mueve con `xk`/`yk` y tiembla
con `temblor`). Cambios en `construir.mjs` (el dibujo) y `serie.js` (las listas de objetos con cara).

```bash
VOZ=ef_dora VEL=1.08 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-118
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
