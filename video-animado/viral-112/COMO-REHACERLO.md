# Vídeo viral 112 · El Armario · cap. 22: ¡concurso de baile!

**Formato que copia:** microdrama «El Armario» (como el 97, el 102 y el 107). Lo pidió la llamada del cap. 21, que
ponía de ejemplo «¡concurso de baile!».

**Guion (22,5 s):** «Anteriormente, en El Armario: el whey aprendió a bailar… y ya no había quien lo parara. Hoy:
¡concurso de baile! Y la jueza… soy yo. —¡Me toca! ¡Mirad qué giro!— El pre-entreno da vueltas… y vueltas… ¡y se
marea! Le toca al whey: un pasito a la izquierda, otro a la derecha… ¡y arriba los brazos! ¿Y quién gana? ¡Empate! Aquí
bailamos todos. ¿Qué pasa en el capítulo veintitrés? Comenta.» Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; el «¡Me toca! ¡Mirad qué giro!» (línea 3) es del pre-entreno, con
`em_santa` a 1,2 (`tools/voces.json`); «whey» se pronuncia «güei» (`tools/pronuncia.json`). Salen los tres botes del
cap. 21 (la creatina, el whey con sus gafas en medio y el pre-entreno) con las luces de fiesta al ritmo (0,36 s por
golpe).

Al principio bailan los tres (ANTERIORMENTE… y EL WHEY YA BAILA; luego ¡CONCURSO DE BAILE!). Plano corto de la creatina
con un mazo de jueza (LA JUEZA… ¡SOY YO!). Turno del pre-entreno: «¡ME TOCA!» y «¡MIRAD QUÉ GIRO!»; se eleva un poco y
da tres vueltas completas sobre sí mismo (VUELTAS… Y VUELTAS…), y al pararse se queda con los ojos entornados, temblando,
con una espiral encima (…¡Y SE MAREA!). Turno del whey: hace el paso del cap. 21 moviéndose de verdad a cada lado (LE
TOCA AL WHEY, UN PASITO A LA IZQUIERDA, OTRO A LA DERECHA, ¡ARRIBA LOS BRAZOS!) con brillos. Plano general: ¿QUIÉN
GANA?, la jueza abre los brazos (¡EMPATE!), salen dos trofeos encima del pre-entreno y del whey, y la bola de discoteca
(AQUÍ BAILAMOS TODOS). La llamada pregunta «¿Y EN EL CAP. 23?» con el ejemplo «¡la revancha!».

**Novedad en el motor común** (`../comun/mitos/serie.js`): un bote que habla puede girar sobre su centro con
`centroGiro` (la altura, en el dibujo del bote, del punto sobre el que gira; aquí 206, la mitad). Sin él, gira desde la
base, como antes.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-112
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
