# Vídeo viral 94 · Expectativa vs realidad: tu primera clase de yoga

**Formato que copia:** «expectativa vs realidad» (como la comba del 89 y el spinning del 80): la expectativa con luz
dorada y brillos, la realidad con luz azul, y un consejo al final.

**Guion (21,5 s):** «Expectativa vs realidad: tu primera clase de yoga. Expectativa: la postura del árbol… firme y en
calma. Realidad: dos segundos… y a la pata coja por toda la sala. Expectativa: me toco los pies con las manos. Realidad:
llego… a las rodillas. Consejo: no te compares, respira… y ve a tu ritmo. ¿Qué postura se te resiste? Comenta.» Sin
promesas de salud.

Voz: `em_alex` a 1,0 (el flaco, en primera persona). El motor gana dos cosas: piernas a mano (`patas`: `[t, { L, R, kL,
kR }]`, muslo hacia delante y rodilla doblada en grados) y `sinPasos` (se desplaza sin mover las piernas al paso), además
de la esterilla de yoga (`prop` `esterillaYoga`). Ojo: `brazoL` gira al revés que `brazoR`, así que con el tronco doblado
los brazos que cuelgan van con signos opuestos (`{ aL: -80, aR: 80 }`).

El flaco hace el árbol con los ojos cerrados en la expectativa; en la realidad tiembla, se tambalea y sale a la pata coja
(8 saltitos, agitando los brazos) de un lado a otro, mientras Marta, la monitora, aguanta el árbol perfecta. En la segunda
expectativa se dobla hasta el suelo; en la realidad llega a las rodillas sudando y Marta se dobla del todo. Píldoras
EXPECTATIVA VS REALIDAD, TU 1ª CLASE DE YOGA, POSTURA DEL ÁRBOL, FIRME Y EN CALMA, 2 SEGUNDOS…, ¡A LA PATA COJA!,
TOCAR LOS PIES y HASTA LAS RODILLAS; tarjeta de consejo con NO TE COMPARES, RESPIRA y VE A TU RITMO; la llamada pregunta
«¿CUÁL SE TE RESISTE?» con el ejemplo «¡el árbol, siempre!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-94
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
