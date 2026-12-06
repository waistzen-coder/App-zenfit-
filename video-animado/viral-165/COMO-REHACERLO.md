# Vídeo viral 165 · La creatina responde: «¿Y con hielo?»

**Formato que copia:** «La creatina responde» (el bote contesta un comentario en la cocina), como el 160. Contesta el
ejemplo de la llamada del 160 («¿y con hielo?»).

**Guion (15,1 s):** «¿Y con hielo? ¡Claro que sí! Fría, con hielo… o del tiempo: a mí me da igual. Eso sí: remueve
bien… que no queden grumos. —¿Y en verano? —¡Pues con hielo… más fresquita! Lo que cuenta: tres gramos al día… como
más te guste. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cantidad de la declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 4 (Rubén: «¿Y en verano?»), como en el 160.

El comentario «¿Y con hielo?» → ¡CLARO QUE SÍ!. Tres vasos en la encimera: FRÍA… (termómetro frío) → …CON HIELO…
(el vaso con cubitos, copo de nieve) → …O DEL TIEMPO → ¡A MÍ ME DA IGUAL!. ESO SÍ: REMUEVE BIEN… → …¡QUE NO QUEDEN
GRUMOS!. Rubén, sudando con su vaso de hielo: «¿Y EN VERANO?» (sol) → ¡PUES CON HIELO… → …MÁS FRESQUITA! (la creatina
se pone las gafas de sol y no se las quita). Lo que cuenta: 3 g AL DÍA · COMO MÁS TE GUSTE. La llamada: «¿OTRA DUDA?»
con el ejemplo «¿y en la botella del gym?» (lo del batido ya salió en el 155).

El vaso con cubitos es un prop nuevo del motor común (`vasoHielo`, en `comun/mitos/construir.mjs`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-165
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
