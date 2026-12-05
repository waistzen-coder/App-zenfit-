# Vídeo viral 132 · El Armario · cap. 26: ¡la mudanza!

**Formato que copia:** el microdrama «El Armario» (como el 122 y el 127). Lo pidió la llamada del cap. 25: «¿Y EN EL
CAP. 26?», con el ejemplo «¡la mudanza!».

**Guion (20,1 s):** «Anteriormente, en El Armario: se fue la luz… y el whey se escondió detrás de mí. Hoy: ¡la
mudanza! Nos vamos a la balda de arriba. El pre-entreno, de un salto… ¡ya está arriba! ¡Venga, que no es para tanto!
El whey lo intenta… salta… y no llega. ¿La solución? Lo empujamos entre los dos… y arriba. ¿Qué pasa en el capítulo
veintisiete? Comenta.» Sin promesas de salud. Solo los botes (las personas no salen). No nombra marcas.

Voces: la creatina narra, `ef_dora` a 1,05; el pre-entreno (línea 4), `em_santa` a 1,2.

En la encimera de la cocina. ANTERIORMENTE… → SE FUE LA LUZ… (se oscurece y el whey tiembla) → …Y EL WHEY SE ESCONDIÓ
(se pone detrás de la creatina). Vuelve la luz: HOY: ¡LA MUDANZA! (aparece una balda de madera encima, con una caja) →
A LA BALDA DE ARRIBA. PRE-ENTRENO: UN SALTO… (sube de un salto) → …¡YA ESTÁ ARRIBA!. Primer plano del pre-entreno en
la balda, burlándose: «¡NO ES PARA TANTO!», y el whey, enfadado, abajo. EL WHEY LO INTENTA… → SALTA… (salta y vuelve a
caer) → …¡Y NO LLEGA!. ¿LA SOLUCIÓN? → ¡LO EMPUJAMOS ENTRE DOS! (la creatina se pone a su lado y empuja; el
pre-entreno tira desde arriba) → …¡Y ARRIBA! (sube el whey y luego la creatina de un salto). La llamada, con los tres
en la balda, pregunta «¿Y EN EL CAP. 27?» con el ejemplo «¡llega un vecino!» (el vídeo 137 de la cola).

**Novedad en el motor común** (`../comun/mitos/construir.mjs`): el prop `balda` (una balda de madera de 1100 de ancho
con dos escuadras; `y` es la parte de arriba, donde se apoyan los botes). Va con `fondo: true` para quedar detrás de
los botes.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-132
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
