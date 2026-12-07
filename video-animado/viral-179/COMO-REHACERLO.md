# Vídeo viral 179 · Expectativa vs realidad: hacer fondos en una silla

**Formato que copia:** «Expectativa vs realidad» (como el 164, el 169 y el 174): dos rondas de expectativa (tinte
dorado y brillos) contra realidad (tinte azul oscuro y gotas de sudor), consejo y llamada.

**Guion (22,2 s):** «Expectativa vs realidad: hacer fondos en una silla. Expectativa: manos en la silla… bajo
despacio… y subo. ¡Uno, dos, tres! Realidad: la silla tenía ruedas. Expectativa: veinte fondos seguidos. Realidad: al
tercero… me quedo sentada en el suelo. Consejo: una silla fija, que no se mueva… y baja despacio, sin forzar.
¿Cuántos haces tú? Comenta.» El consejo es solo de técnica: sin promesas de salud.

Voz: `ef_dora` a 1,0 (Laura, en primera persona).

Props nuevos en el motor común (`comun/mitos/construir.mjs`): `silla` (silla de madera de perfil, el asiento arriba en
−150) y `sillaRuedas` (silla de oficina azul con ruedas, el asiento en −160). La de ruedas se va rodando con `xk`.

Las piernas de Laura usan `remo`/`rema` (lo nuevo del 178): los pies se quedan fijos en el suelo, delante de la silla,
y las rodillas se doblan solas al bajar. Arriba: cadera en x 3420, y del actor 1879, brazos estirados con las manos en
el asiento. Abajo: cadera 51 más adelante y 75 más abajo, codos a 90°. Sentada en el suelo: y del actor 2012.

Expectativa: MANOS EN LA SILLA… → …BAJO DESPACIO… → …Y SUBO → ¡UNO, DOS, TRES! (tres fondos rápidos). Realidad:
LA SILLA TENÍA… → …¡RUEDAS! (la silla de oficina se va rodando y Laura cae sentada al suelo). Expectativa: 20 FONDOS
SEGUIDOS (cuatro fondos rápidos). Realidad: AL TERCERO… → …¡SENTADA EN EL SUELO! (dos fondos temblando, al tercero no
sube y se escurre al suelo). Consejo en tarjeta (UNA SILLA FIJA · BAJA DESPACIO · SIN FORZAR) mientras hace un fondo
lento. Llamada: «¿CUÁNTOS HACES TÚ?» con el ejemplo «¡tres… y al suelo!» (y se vuelve a sentar en el suelo).

```bash
VOZ=ef_dora VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-179
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
