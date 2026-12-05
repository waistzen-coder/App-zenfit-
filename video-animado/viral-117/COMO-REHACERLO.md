# Vídeo viral 117 · El Armario · cap. 23: ¡la revancha!

**Formato que copia:** el microdrama «El Armario» (como el 102, el 107 y el 112). El capítulo lo pidió la llamada del
cap. 22 («¿Y EN EL CAP. 23?», con el ejemplo «¡la revancha!»).

**Guion (23,3 s):** «Anteriormente, en El Armario: concurso de baile… y empate. Hoy: ¡la revancha! Y esta vez, el juego
lo elige el pre-entreno. ¡Estatuas! Cuando pare la música… ¡nadie se mueve! La música para… Nadie se mueve… Nadie
respira… Y el whey… ¡estornuda! El pre-entreno se ríe… ¡y también se mueve! ¿Resultado? Otro empate. Este armario no
tiene remedio. ¿Qué pasa en el capítulo veinticuatro? Comenta.» Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; el pre-entreno dice su frase («¡Estatuas! Cuando pare la música… ¡nadie
se mueve!») con `em_santa` a 1,2 (`tools/voces.json`). «whey» se lee «güei» (`tools/pronuncia.json`).

Solo salen los tres botes en la encimera, con las luces de fiesta del cap. 22. El recuerdo: bailan (ANTERIORMENTE… y
BAILE… Y EMPATE). HOY: ¡LA REVANCHA!, con el pre-entreno enfadado y dando un salto. De cerca, el pre-entreno elige el
juego («¡ESTATUAS!»). Plano del armario: suena la música más fuerte y bailan el whey y el pre-entreno («CUANDO PARE LA
MÚSICA…» y «…¡NADIE SE MUEVE!»). En «para» la música se corta de verdad, las luces se apagan, el altavoz muestra el
icono de silencio y los dos se quedan congelados, ladeados a mitad de paso (LA MÚSICA PARA…, NADIE SE MUEVE…, NADIE
RESPIRA…), mientras la jueza los vigila. El whey estornuda: salto, temblor y aire a los lados (…¡ESTORNUDA!). El
pre-entreno se ríe, tiembla de risa y salta (SE RÍE… y …¡Y TAMBIÉN SE MUEVE!). ¿RESULTADO? ¡OTRO EMPATE!, con un trofeo
para cada uno, y la jueza resignada (ESTE ARMARIO… …NO TIENE REMEDIO). La música vuelve con el resultado. La llamada
pregunta «¿Y EN EL CAP. 24?» con el ejemplo «¡el karaoke!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-117
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
