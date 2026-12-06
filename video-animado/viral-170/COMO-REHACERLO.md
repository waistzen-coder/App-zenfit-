# Vídeo viral 170 · La creatina responde: «¿Y en la botella del gym?»

**Formato que copia:** «La creatina responde» (el bote que habla contesta un comentario), como el 160 y el 165. La
pregunta es el ejemplo de la llamada del 165.

**Guion (18,6 s):** «¿Y en la botella del gym? ¡Claro que sí! Echas tu medida… agua… cierras… ¡y a agitar! Eso sí:
cierra bien el tapón… que la última vez acabé por toda tu mochila. —¿Y si me la bebo entrenando? —¡Perfecto! Entre
serie y serie… trago a trago. Lo que cuenta: tres gramos al día… como más te guste. ¿Otra duda? Comenta.» Sin promesas
de salud: solo la cantidad de la declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 4 (Rubén), como en el 165. En
`tools/pronuncia.json`, «gym» se lee «yim».

**Nuevo en el motor común:** la botella del gym (`botellaGym`, en `comun/mitos/construir.mjs`): cuerpo translúcido con
agua, tapón de color (`color`) con boquilla y asa. Se puede poner en la encimera o en la mano de un personaje (`quien`)
y girar con `rot`.

El comentario «¿Y en la botella del gym?» → ¡CLARO QUE SÍ! En la encimera, la botella: ECHAS TU MEDIDA… (flecha), …AGUA…
(gota), …CIERRAS… (candado), ¡Y A AGITAR! (la botella se agita). ESO SÍ: CIERRA BIEN EL TAPÓN… (candado rojo) →
…¡ACABÉ POR TODA TU MOCHILA! (aparece la mochila con nubes de polvo y la creatina pone cara triste). Rubén, con la
botella: «¿Y SI ME LA BEBO… …ENTRENANDO?» → ¡PERFECTO! ENTRE SERIE Y SERIE… …TRAGO A TRAGO (y bebe). Tarjeta LO QUE
CUENTA: 3 g AL DÍA · COMO MÁS TE GUSTE. La llamada: «¿OTRA DUDA?» con el ejemplo «¿y con agua con gas?».

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-170
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
