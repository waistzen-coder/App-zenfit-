# Vídeo viral 56 · Expectativa vs realidad: los táper del domingo

**Formato que copia:** «expectativa vs realidad» con cortes secos y tinte amarillo en las expectativas.

**Guion (22 s):** expectativa: cocinas el domingo para toda la semana, cinco táper perfectos / realidad: el lunes ya
estás harto del arroz. Expectativa: el miércoles sigues con el plan / realidad: el miércoles pides comida a
domicilio. Consejo: cocina dos o tres platos distintos y congela la mitad. Cierra con «¿te ha pasado? Comenta».
Sin declaraciones de salud.

Voz: narrador `em_alex` a 1,0. Cocina con el flaco; `oscuro` amarillo (#F2C230) en las expectativas; cinco iconos
`bowl-food` como táper sobre la encimera; móvil + icono `moped` para el pedido; tarjeta CONSEJO con dos filas
(«2 O 3 PLATOS DISTINTOS», «CONGELA LA MITAD»). Todas las poses llevan fotograma de espera antes de cambiar.
Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-56
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
