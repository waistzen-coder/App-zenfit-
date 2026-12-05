# Vídeo viral 111 · Tipos de gente del gym · Nº 23: el que entrena con gafas de sol

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 86, el 91, el 96, el 101 y el
106): una voz grave presenta al «ejemplar» y lo observa en su hábitat.

**Guion (23,4 s):** «Tipos de gente del gym, número veintitrés: el que entrena con gafas de sol. Observen al ejemplar. Dentro del
gimnasio… y con gafas de sol. ¿Qué pasa? Es que aquí hay mucha luz. Va a por la barra… y se choca con el soporte. Y al
salir a la calle, de noche… ¡se las quita! Consejo: en el gym, gafas fuera… y así ves por dónde vas. ¿Conoces a alguno?
Etiquétalo.» Sin promesas de salud.

Voces: narra `em_alex` a 0,92; el ejemplar dice su frase («¿Qué pasa? Es que aquí hay mucha luz») con `em_santa` a 1,05
(`tools/voces.json`). «gym» se lee «yim» (`tools/pronuncia.json`).

El ejemplar entra con los brazos cruzados y las gafas de sol puestas (DENTRO DEL GYM… + …Y CON GAFAS DE SOL). En el
plano corto se justifica, explicándolo con las manos («HAY MUCHA LUZ»). Va a por la barra del rack y se choca con el soporte:
golpe, rayos, tiembla y pone cara de susto (VA A POR LA BARRA… + …¡Y SE CHOCA!). Luego sale a la calle, de noche, y
justo ahí se las quita y las lleva en la mano (AL SALIR, DE NOCHE… + …¡SE LAS QUITA!). Tarjeta CONSEJO con EN EL GYM,
GAFAS FUERA y Y VES POR DÓNDE VAS. La llamada pregunta «¿CONOCES A ALGUNO?» con el ejemplo «@el_de_las_gafas».

**Novedad en el motor común** (`../comun/mitos`): las gafas de sol son ahora una opción de ropa. Se ponen con
`ropa: { quien: { gafasSol: true } }` en el episodio, y el actor se las quita en los tramos `sinGafas` (aquí, desde
«quita» hasta el final). Cambios en `construir.mjs` (el dibujo), `_rig.js` (la parte «gsol») y `serie.js` (los tramos).

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-111
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
