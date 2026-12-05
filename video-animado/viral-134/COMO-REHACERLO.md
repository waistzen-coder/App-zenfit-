# Vídeo viral 134 · Expectativa vs realidad: tu primera clase de boxeo

**Formato que copia:** «Expectativa vs realidad» (como el 124 y el 129): tinte dorado en las expectativas y azul oscuro
en las realidades, con la protagonista narrando en primera persona.

**Guion (23,1 s):** «Expectativa vs realidad: tu primera clase de boxeo. Expectativa: golpeo el saco… rápido, como en
las películas. Realidad: le doy un golpe… y el saco me lo devuelve. Expectativa: aguanto la clase entera… sin bajar la
guardia. Realidad: a los tres minutos… ya no puedo levantar los brazos. Consejo: aprende la técnica con calma… y ve a tu
ritmo. ¿Has probado el boxeo? Comenta.» Sin promesas de salud. No nombra marcas ni películas.

Voz: `ef_dora` a 1,05 (Laura).

Laura, con guantes azules, delante de un saco de boxeo rojo. GOLPEO EL SACO… ¡RÁPIDO! (ráfaga de directos, el saco
apenas se mueve) → …COMO EN LAS PELÍCULAS (brillos). LE DOY UN GOLPE… (un directo: el saco se va) → …¡Y ME LO DEVUELVE!
(vuelve y la tira hacia atrás, con los brazos al aire). AGUANTO TODA LA CLASE… → …SIN BAJAR LA GUARDIA (saltitos en
guardia). A LOS 3 MINUTOS… (la guardia se cae) → …¡NO LEVANTO LOS BRAZOS! (los brazos colgando, lo intenta y vuelven a
caer). La tarjeta del consejo: APRENDE LA TÉCNICA / CON CALMA, A TU RITMO. La llamada pregunta «¿HAS PROBADO EL BOXEO?»
con el ejemplo «¡el saco ganó!».

**Novedades en el motor común** (`../comun/mitos/construir.mjs` y `_rig.js`):

- El prop `saco`: un saco de boxeo colgado (el origen es el enganche del techo; cadena de 120 y saco de 190 × 540).
  Con `rot` (grados) se balancea sobre el enganche; negativo, el saco se va a la derecha.
- Guantes de boxeo para cualquier personaje: `ropa: { laura: { guantes: "#2563EB" } }` (puños grandes de ese color).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-134
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
