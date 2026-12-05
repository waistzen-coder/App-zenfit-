# Vídeo viral 123 · POV: eres el fitball del gym

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 103, el 108, el 113 y el 118): el objeto
cuenta su día en primera persona y acaba con un consejo.

**Guion (21,5 s):** «POV: eres el fitball del gym. Todos me miran… y nadie sabe para qué sirvo. Viene uno… me usa de
silla… y se pone a charlar. Otra me usa de mesa para la bolsa. ¡Que soy una pelota de entrenar! Y cuando por fin
alguien hace un ejercicio… ¡me escapo rodando! Consejo: pide que te enseñen un par de ejercicios… y apoya bien los pies.
¿Para qué lo usas tú? Comenta.» Sin promesas de salud.

Voz: `ef_dora` a 1,08 (el fitball). «gym» se lee «yim» (`tools/pronuncia.json`).

Primer plano del fitball (POV: ERES EL FITBALL). Rubén y Laura lo miran sin saber qué hacer con él (TODOS ME MIRAN… +
…¿Y PARA QUÉ SIRVO?). Rubén se sienta encima, el fitball se aplasta un poco y se enfada (ME USA DE SILLA…) y se pone a
charlar con Laura, con bocadillos de charla (…Y A CHARLAR). Laura le deja la bolsa de IRON FUEL encima (OTRA, DE MESA…
+ …¡PARA LA BOLSA!). Primer plano: el fitball tiembla de rabia, con rayos («¡QUE SOY UNA PELOTA… …DE ENTRENAR!»). El
flaco va a hacer un ejercicio con las manos en la pelota (POR FIN, UN EJERCICIO…) y el fitball se escapa rodando
(…¡Y ME ESCAPO RODANDO!) mientras el flaco se queda con cara de susto. Tarjeta CONSEJO con PIDE QUE TE ENSEÑEN y APOYA
BIEN LOS PIES, con el fitball de vuelta. La llamada pregunta «¿PARA QUÉ LO USAS?» con el ejemplo «¡de sofá!».

**Novedad en el motor común** (`../comun/mitos`): el fitball que habla es un objeto nuevo, `fitball` (una pelota de
entrenar con la misma cara y animación que el rodillo: habla, parpadea, cejas y mirada; radio con `r`; se mueve con
`xk`/`yk`, rueda con `rot` sobre su centro y tiembla con `temblor`). Cambios en `construir.mjs` (el dibujo) y `serie.js`
(las listas de objetos con cara).

```bash
VOZ=ef_dora VEL=1.08 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-123
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
