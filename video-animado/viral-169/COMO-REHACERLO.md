# Vídeo viral 169 · Expectativa vs realidad: hacer burpees

**Formato que copia:** «Expectativa vs realidad» en primera persona, como el 144 (flexiones) y el 164 (saltos de tijera).

**Guion (20,6 s):** «Expectativa vs realidad: hacer burpees. Expectativa: abajo, plancha, arriba y salto… como un
resorte. Realidad: abajo… plancha… y ahí me quedo. Expectativa: veinte seguidos, sin parar. Realidad: al tercero…
¿esto cuenta como salto? Consejo: hazlos a tu ritmo… y si cuesta, sin salto. ¿Cuántos aguantas tú? Comenta.» Sin
promesas de salud: el consejo es solo de técnica.

Voz: `em_santa` a 1,0 (Rubén narra). En `tools/pronuncia.json`, «burpees» se lee «búrpis».

Cada burpee es una secuencia de estados del cuerpo entero (`SEQ` en `tools/episodio.mjs`: giro, altura, brazos,
sentadilla e inclinación). La plancha usa el «gira» del motor, como las flexiones del 144. Expectativa (luz cálida y
brillos): cada palabra es una fase (ABAJO, PLANCHA…, …ARRIBA Y SALTO…) y luego dos seguidos rápidos (…¡COMO UN
RESORTE!). Realidad (luz fría, gotas de sudor): baja, hace la plancha temblando y se queda tumbado (…Y AHÍ ME QUEDO).
Expectativa: cuatro seguidos rápidos (¡20 SEGUIDOS! …SIN PARAR). Realidad: uno lento y un saltito de nada (AL TERCERO…
¿ESTO CUENTA COMO SALTO?), y se dobla con las manos hacia las rodillas. Tarjeta CONSEJO: HAZLOS A TU RITMO · SI CUESTA,
SIN SALTO (y lo hace despacio, sin salto). La llamada: «¿CUÁNTOS AGUANTAS?» con el ejemplo «¡cuatro y me tumbo!», y
Rubén se tumba en la esterilla.

```bash
VOZ=em_santa VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-169
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
