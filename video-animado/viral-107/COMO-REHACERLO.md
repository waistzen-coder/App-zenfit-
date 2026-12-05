# Vídeo viral 107 · El Armario · cap. 21: ¡que baile el whey!

**Formato que copia:** microdrama «El Armario» (como el 97 y el 102). Lo pidió la llamada del cap. 20, que ponía de
ejemplo «¡que baile el whey!».

**Guion (22 s):** «Anteriormente, en El Armario: llegó la vecina con su altavoz… y la fiesta siguió, bajito. Hoy,
todos bailan… menos el whey. —¡Que baile el whey! ¡Que baile el whey!— Pero el whey dice que no sabe bailar.
Tranquilo: un pasito a la izquierda… otro a la derecha… ¡y arriba los brazos! ¡El whey se viene arriba! Y ya no hay
quien lo pare. ¿Qué pasa en el capítulo veintidós? Comenta.» Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; el «¡que baile el whey!» (línea 3) es del pre-entreno, con `em_santa` a
1,2 (`tools/voces.json`); «whey» se pronuncia «güei» (`tools/pronuncia.json`). Salen solo tres botes (la creatina, el
whey con sus gafas en medio y el pre-entreno) para que se vean grandes y sin pisarse; el altavoz de la vecina se queda
en el suelo. Luces de fiesta al ritmo (0,36 s por golpe) que se apagan en el «¡que baile el whey!». El whey, quieto y
serio; en «Pero» tiembla, triste. La creatina le enseña el paso con la tarjeta EL PASO (UN PASITO A LA IZQUIERDA, OTRO
A LA DERECHA, ¡ARRIBA LOS BRAZOS!) y el whey lo copia medio segundo después. En «¡El whey se viene arriba!» sube la
música, sale la bola de discoteca y el whey salta y baila con brillos. La llamada pregunta «¿Y EN EL CAP. 22?» con el
ejemplo «¡concurso de baile!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-107
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
