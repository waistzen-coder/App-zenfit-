# Vídeo viral 158 · POV: eres el banco de abdominales

**Formato que copia:** el objeto del gym que habla en primera persona (fitball, comba, disco, pesa rusa, reloj, polea,
bici de spinning…). Esta vez narra el banco (el `banco` del motor común, con cara en el acolchado, como en el 113 y el
118).

**Guion (20,5 s):** «POV: eres el banco de abdominales. Se tumba uno… ¡venga, a por ello! Saca el móvil… y se queda
mirando. Un minuto… cinco… ¡diez! ¡Que no soy una cama! Luego viene otra: hace su serie, se levanta… y me deja libre.
¡Así da gusto! Consejo: entre series, levántate… y deja el banco a otro. ¿Tú miras el móvil entre series? Comenta.»
Sin promesas de salud: el consejo es de convivencia en el gym.

Voz: `em_santa` a 1,1 (el banco, voz grave), una sola voz.

POV: ERES EL BANCO… → …DE ABDOMINALES (el banco de cerca). SE TUMBA UNO… (Rubén entra y se tumba) → «¡VENGA, A POR
ELLO!». SACA EL MÓVIL… → …Y SE QUEDA MIRANDO → UN MINUTO… → …CINCO… → …¡DIEZ! (reloj de arena; el banco frunce el
ceño) → ¡QUE NO SOY UNA CAMA! (cama y cara enfadada, sacudida). LUEGO VIENE OTRA… (Laura, tumbada) → HACE SU SERIE…
(dos abdominales) → SE LEVANTA… → …¡Y ME DEJA LIBRE! (se va saludando) → ¡ASÍ DA GUSTO!. Consejo: ENTRE SERIES,
LEVÁNTATE · DEJA EL BANCO A OTRO. La llamada: «¿Y TÚ MIRAS EL MÓVIL?» con el ejemplo «¡solo un minutito!».

Tumbados como en el 154: la pelvis apoyada en el acolchado (`y` = 1548 − 36 + 252), el tronco con `lean` −86 (mirando
a la izquierda, hacia atrás es hacia la derecha: la cabeza queda a la derecha) y las piernas dobladas a mano con
`patas`. Con el móvil, el brazo de atrás también va hacia arriba (pose `MOVIL`) para que no atraviese el banco.

```bash
VOZ=em_santa VEL=1.1 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-158
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
