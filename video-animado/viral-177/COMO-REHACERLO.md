# Vídeo viral 177 · El Armario · cap. 35: ¡limpieza de armario!

**Formato que copia:** «El Armario» (microdrama de los botes de la cocina), como el 172. Lo pidió la llamada del cap. 34
(ejemplo «¡limpieza de armario!»).

**Guion (18,0 s):** «Anteriormente, en El Armario: ¡llegó un bote nuevo! Hoy: ¡limpieza de armario! Todos abajo… que
pasa la esponja. —¡Eh! ¿Qué es eso del fondo? —¡Mi cacito! ¡Llevaba meses perdido! —¿Y para qué sirve? —Para medir mis
tres gramos… sin adivinar. ¡Armario limpio! ¿Qué pasa en el capítulo treinta y seis? Comenta.» Sin promesas de salud:
solo la cantidad de la declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina de siempre), `em_santa` a 1,2 en la línea 3 (el pre-entreno) y `em_alex` a 1,15
en la línea 5 (la creatina nueva), como en el 167 y el 172.

Los cinco botes en la balda, como al final del cap. 34 (…¡LLEGÓ UN BOTE NUEVO!). HOY: ¡LIMPIEZA DE ARMARIO! → ¡TODOS
ABAJO!: saltan uno tras otro a la encimera → …QUE PASA LA ESPONJA (la esponja recorre la balda vacía y aparece el cacito
que estaba escondido detrás del pre-entreno). «¡EH!» → «¿QUÉ ES ESO DEL FONDO?» (lupa) → «¡MI CACITO!» →
«¡LLEVABA MESES PERDIDO!» → «¿Y PARA QUÉ SIRVE?» → PARA MEDIR… (el cacito salta junto a la creatina) → …MIS 3 GRAMOS… →
…¡SIN ADIVINAR! → ¡ARMARIO LIMPIO! (todos vuelven a la balda; el cacito se queda a mano en la encimera). La llamada:
«¿Y EN EL CAP. 36?» con el ejemplo «¡noche de pelis!».

Dos props nuevos en el motor común (`comun/mitos/construir.mjs`): `cacitoSuelto` (el cacito, con el borde oscuro para
que se vea sobre los botes blancos) y `esponja` (esponja de fregar con espuma).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-177
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
