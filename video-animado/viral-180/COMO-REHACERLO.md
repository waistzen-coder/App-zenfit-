# Vídeo viral 180 · La creatina responde: «¿Y en la avena?»

**Formato que copia:** «La creatina responde» (como el 165, el 170 y el 175): el bote contesta un comentario, y la
pregunta sale de la llamada del vídeo anterior de la serie (el 175 terminaba con «¿y en la avena?»).

**Guion (12,9 s):** «¿Y en la avena? ¡Pues claro! Un cacito por encima… y a remover. —¿Solo uno? ¡Mejor cuatro!
—¡Eh, eh, eh! Con uno basta. Lo que cuenta: tres gramos al día… en la avena, en el batido o en el agua. ¿Otra duda?
Comenta.» Sin promesas de salud: solo la cantidad de la declaración autorizada.

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 3 (Rubén: «¿Solo uno? ¡Mejor cuatro!»).

Props nuevos en el motor común (`comun/mitos/construir.mjs`): `bolAvena` (bol azul con los copos de avena) y
`bolAvenaMonte` (el mismo, con una montaña de polvo blanco). El cacito es el del 177 (`cacitoSuelto`): primero echa el
polvo por encima del bol (gira 80°) y luego lo tiene Rubén en la mano.

Comentario «¿Y en la avena?» → ¡PUES CLARO!. La creatina y el bol: UN CACITO POR ENCIMA… → …Y A REMOVER. Plano con
Rubén: «¿SOLO UNO? ¡MEJOR CUATRO!» (sacude el cacito y el bol se queda con una montaña de polvo) → ¡EH, EH, EH! →
CON UNO BASTA (la montaña desaparece). Tarjeta LO QUE CUENTA (3 g AL DÍA · AVENA, BATIDO O AGUA). Llamada: «¿OTRA
DUDA?» con el ejemplo «¿y si un día se me olvida?» (la pregunta del próximo de la serie).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-180
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
