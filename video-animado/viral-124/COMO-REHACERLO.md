# Vídeo viral 124 · Expectativa vs realidad: tu primera vez en la cinta de correr

**Formato que copia:** «expectativa vs realidad» (como el 104, el 109, el 114 y el 119): dos expectativas, cada una con
su realidad, y un consejo. Tinte dorado en las expectativas y azul oscuro en las realidades.

**Guion (24,6 s):** «Expectativa vs realidad: tu primera vez en la cinta de correr. Expectativa: corro como en las
películas… con el pelo al viento. Realidad: le doy al botón de más… y salgo disparado hacia atrás. Expectativa: sprint
final… con música épica. Realidad: diez minutos andando… y agarrado a la barra. Consejo: empieza despacio… y sube la
velocidad poco a poco. ¿Cuál fue tu primera máquina? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0 (el flaco, en primera persona, como en el 80).

El flaco en la cinta. Expectativa: corre a tope con viento detrás (COMO EN LAS PELÍCULAS… + …CON EL PELO AL VIENTO).
Realidad: andando, alarga la mano al panel y sale un «+» (LE DOY AL BOTÓN DE MÁS…); sale despedido hacia atrás, por los
aires, y aterriza agachado fuera de la cinta, temblando, con sacudida (…¡Y SALGO DISPARADO!). Expectativa: sprint con
brillos y notas, y la música sube de verdad (SPRINT FINAL… + …CON MÚSICA ÉPICA). Realidad: andando, inclinado, agarrado
a la barra, sudando y con un temporizador (10 MINUTOS ANDANDO… + …Y AGARRADO A LA BARRA). Tarjeta CONSEJO con EMPIEZA
DESPACIO y SUBE POCO A POCO. La llamada pregunta «¿TU PRIMERA MÁQUINA?» con el ejemplo «¡la bici!».

**Novedad en el motor común** (`../comun/mitos`): los personajes pueden andar en el sitio con `anda` (rangos de tiempo,
como `trota` pero andando), para andar en la cinta sin moverse. Cambio en `serie.js`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-124
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
