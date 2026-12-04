# Vídeo viral 83 · Tipos de gente del gym · Nº 17: el que llega cinco minutos antes de cerrar

**Formato que copia:** «tipos de gente del gym», narrado como un documental de naturaleza, con un consejo al final.

**Guion (25,9 s):** «Tipos de gente del gym, número diecisiete: el que llega cinco minutos antes de cerrar. Son las diez
menos cinco. La monitora ya está recogiendo. Y entonces… se abre la puerta. Llega el ejemplar, con toda la energía.
¿Me da tiempo a hacer pierna? Las luces se van apagando… y él, a por otra serie. Consejo: mira el horario y llega con
tiempo para entrenar sin prisas. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voces: `em_alex` a 0,92 (documental); `tools/voces.json` pone la frase 4 («¿Me da tiempo a hacer pierna?») a Rubén
(`em_santa` 1,05); `tools/pronuncia.json` ({"gym": "yim"}). Novedades del motor: los personajes pueden hacer
sentadillas (`agacha`: 0 de pie, 1 abajo; la cadera va hacia atrás, las rodillas se doblan y los pies se quedan
planos en el suelo), hay una fregona (`prop` «fregona», con `largo`) y el reloj de cuenta atrás puede ir fijo en el
mundo (`x`, `y`) en vez de sobre una cabeza. Laura friega con la fregona y un reloj cuenta atrás desde 05:00; Rubén
entra corriendo con la bolsa, la deja en el suelo y pregunta; las luces se apagan en tres golpes (capa `oscuro`) y
queda un foco sobre él mientras hace sentadillas. Píldoras TIPOS DE GENTE DEL GYM, Nº 17: EL DE ÚLTIMA HORA,
CIERRA A LAS 22:00, RECOGIENDO…, ¡SE ABRE LA PUERTA!, ENERGÍA: 100 %, DÍA DE PIERNA, LUCES: APAGÁNDOSE y
OTRA SERIE MÁS; tarjeta de consejo con MIRA EL HORARIO y LLEGA CON TIEMPO; la llamada pregunta «¿CONOCES A ALGUNO?»
con el ejemplo «@el_de_ultima_hora». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-83
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
