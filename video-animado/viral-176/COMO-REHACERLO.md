# Vídeo viral 176 · Tipos de gente del gym · Nº 36: el que no se quita el cinturón ni para beber agua

**Formato que copia:** «Tipos de gente del gym» (narración de documental), como el 171. En la fuente del 151.

**Guion (24,2 s):** «Tipos de gente del gym, número treinta y seis: el que no se quita el cinturón ni para beber agua.
Observen al ejemplar. Se aprieta el cinturón… para beber agua… para mirar el móvil… y hasta para atarse las
zapatillas. —¿Vas a levantar algo? —¡Voy a beber agua! Consejo: el cinturón, solo para las series más pesadas… y entre
serie y serie, quítatelo. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud: el consejo es solo de uso.

Voces: `em_alex` a 0,92 (el narrador), `ef_dora` a 1,05 en la línea 3 (Laura) y `em_santa` a 1,1 en la línea 4 (Rubén).

Rubén, con su cinturón de pesas, junto a la fuente: SE APRIETA EL CINTURÓN… (manos en la hebilla, tiembla) → …PARA
BEBER AGUA… (se acerca a la fuente y bebe) → …PARA MIRAR EL MÓVIL… → …Y HASTA PARA… → …¡ATARSE LAS ZAPATILLAS! (se
agacha). Llega Laura a beber: «¿VAS A LEVANTAR ALGO?» → «¡VOY A BEBER AGUA!» (se lo vuelve a apretar y bebe). Consejo:
SOLO EN LAS SERIES PESADAS · ENTRE SERIES, QUÍTATELO (y se lo quita mientras Laura bebe). La llamada: «¿CONOCES A
ALGUNO?» con el ejemplo «@el_del_cinturon».

El cinturón de pesas es nuevo en el motor común: `EP.ropa: { quien: { cinturon: "#color" } }`, y el actor se lo quita en
los tramos `sinCinturon` (`comun/mitos/construir.mjs` y `_rig.js`). Ojo con los brazos: en el brazo izquierdo (`aL`,
`eL`) el signo positivo va hacia atrás, y al inclinar el tronco (`lean`) los brazos se inclinan con él.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-176
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
