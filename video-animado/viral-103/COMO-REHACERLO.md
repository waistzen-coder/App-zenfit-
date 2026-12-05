# Vídeo viral 103 · POV: eres la mancuerna de 2 kg

**Formato que copia:** POV de un objeto del gym que habla (como el 77, la última mancuerna de 10 kg, y el 98, la barra
de dominadas).

**Guion (21,7 s):** «POV: eres la mancuerna de dos kilos del gym. Todos pasan de largo… y van a por las de veinte.
¿Dos kilos? ¡Eso no pesa nada! Cinco minutos después… con las de veinte, no le sale el movimiento. Primero, aprende el
movimiento con poco peso. Y entonces… me coge a mí. Consejo: primero la técnica, luego el peso. ¿Tú también empezaste
con poco? Comenta.» Sin promesas de salud: solo un consejo de entrenamiento.

Voces: la mancuerna habla con `em_santa` a 1,05; `tools/voces.json` pone la frase 3 a Rubén (`em_alex` 1,0) y la 5 a
Laura (`ef_dora` 1,05); «gym» se lee «yim». Objeto `mancuernavivo` con los colores nuevos del motor (`disco`,
`discoBorde`, `discoAtras`, `discoAtrasBorde`, `kgColor`): rosa de neopreno y «2 KG» en blanco. Marta y el compañero
pasan trotando sin mirarla (ella los sigue con los ojos y baja las cejas); Rubén coge una mancuerna grande en «van»,
señala la pequeña en «¿Dos kilos?» y se cruza de brazos. Cinco minutos después hace curl rápido balanceándose (clave
`gira` del cuerpo y `temblor`); Laura entra trotando y señala la de 2 kg. En «coge» Rubén la levanta con las dos manos
(la mancuerna sube con `yk`/`xk`) y salen brillos. Píldoras POV: LA DE 2 KG, TODOS PASAN DE LARGO, A POR LAS DE 20 KG,
¡ESO NO PESA NADA!, 5 MINUTOS DESPUÉS…, NO LE SALE EL MOVIMIENTO, PRIMERO, EL MOVIMIENTO y ¡ME COGE A MÍ!; tarjeta
CONSEJO con PRIMERO, LA TÉCNICA y LUEGO, EL PESO. La llamada pregunta «¿EMPEZASTE CON POCO?» con el ejemplo «¡con la de
2 kg!». Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-103
```

La comprobación de contraste avisa (aviso, no error) del cartel «GYM» en 20,53 s: está tapado por la tarjeta de la
llamada (comprobado en el fotograma).

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
