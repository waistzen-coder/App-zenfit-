# Vídeo viral 61 · Expectativa vs realidad: entrenar a las 6 de la mañana

**Formato que copia:** «expectativa vs realidad» en dos tiempos, con la expectativa en luz amarilla y la realidad
en azul de madrugada.

**Guion (25 s):** expectativa: suena la alarma a las seis y saltas de la cama con energía. Realidad: la pospones
cinco veces. Expectativa: desayunas tranquilo y a las seis y media ya estás entrenando. Realidad: a las siete y
media sigues buscando las zapatillas. Consejo: deja la ropa preparada la noche antes y acuéstate un poco antes.
Cierra con «¿Te ha pasado? Comenta». Sin promesas de salud.

Voz: `em_alex` a 1,0. Cocina; capa `oscuro` amarilla en la expectativa y azul (`#0B1630`, 0,4) en la realidad;
iconos de alarma, móvil, zzz, taza y zapatilla; píldoras 6:00 · ¡ARRIBA!, POSPONER ×5, 6:30 · ENTRENANDO, 7:30…,
¿Y LAS ZAPATILLAS?; tarjeta de consejo con dos filas. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-61
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
