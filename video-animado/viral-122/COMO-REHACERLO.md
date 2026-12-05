# Vídeo viral 122 · El Armario · cap. 24: ¡noche de karaoke!

**Formato que copia:** el microdrama «El Armario» (como el 107, el 112 y el 117). El capítulo lo pidió la llamada del
cap. 23 («¿Y EN EL CAP. 24?», con el ejemplo «¡el karaoke!»).

**Guion (20,0 s):** «Anteriormente, en El Armario: estatuas… y otro empate. Hoy: ¡noche de karaoke! Y el primero en
cantar… es el whey. Coge el micro, respira hondo… y desafina. ¡Subid el volumen! El pre-entreno canta tan fuerte… que
tiembla todo el armario. ¿Y quién gana? ¡Yo! Una sola nota… y bien afinada. ¿Qué pasa en el capítulo veinticinco?
Comenta.» Sin canciones reales y sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; el pre-entreno dice su frase («¡Subid el volumen!») con `em_santa` a 1,2
(`tools/voces.json`). «whey» se lee «güei» (`tools/pronuncia.json`).

Solo salen los tres botes en la encimera, con las luces de fiesta. ANTERIORMENTE… + ESTATUAS… Y EMPATE. HOY: ¡NOCHE DE
KARAOKE!: se encienden las luces, suenan notas y bailan los tres. De cerca, el whey: aparece un pie de micro a su lado
(EL PRIMERO… ¡EL WHEY! + COGE EL MICRO…), coge aire (RESPIRA HONDO…) y desafina (…¡Y DESAFINA!): tiembla, notas torcidas
de colores y los otros dos ponen cara de susto. De cerca, el pre-entreno, con su micro: «¡SUBID EL VOLUMEN!». Plano del
armario: la música sube de verdad, tiemblan los tres, rayos y sacudida (CANTA TAN FUERTE… + …¡QUE TIEMBLA EL ARMARIO!).
De cerca, la creatina: ¿Y QUIÉN GANA? → ¡YO!, con corona y micro en la mano, y UNA SOLA NOTA… + …Y BIEN AFINADA. La
llamada pregunta «¿Y EN EL CAP. 25?» con el ejemplo «¡se va la luz!».

**Novedad en el motor común** (`../comun/mitos`): el pie de micro de karaoke es un prop nuevo, `micro` (en
`construir.mjs`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-122
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
