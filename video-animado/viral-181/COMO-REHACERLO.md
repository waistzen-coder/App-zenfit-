# Vídeo viral 181 · Tipos de gente del gym · Nº 37: el que monta una nube de tiza en cada serie

**Formato que copia:** «Tipos de gente del gym» con narración de documental de naturaleza (como el 176), un
ejemplar por vídeo.

**Guion (25,2 s):** «Tipos de gente del gym, número treinta y siete: el que monta una nube de tiza en cada serie.
Observen al ejemplar. Mete las manos en el cubo… da una palmada… ¡y desaparece! Cuando se despeja… el gym entero
está blanco. —¿Vas a entrenar… o a nevar? —¡Es para agarrar mejor! Consejo: un poco de tiza basta… y frótate las
manos encima del cubo, sin palmadas. ¿Conoces a alguno? Etiquétalo.» El consejo es solo de uso de la tiza: sin
promesas de salud.

Voces: `em_alex` a 0,92 (el narrador), `ef_dora` a 1,05 en la línea 4 (Laura: «¿Vas a entrenar… o a nevar?») y
`em_santa` a 1,1 en la línea 5 (Rubén: «¡Es para agarrar mejor!»). «gym» se pronuncia «yim» (`tools/pronuncia.json`).

Objetos nuevos en el motor común (`comun/mitos/construir.mjs` y `serie.js`):

- `prop` `cuboTiza`: un cubo azul con tiza encima de un pie, a la altura de la cadera.
- `polvareda`: una nube de tiza (18 círculos en espiral) en `x, y` con radio `r`; crece desde un 30 % y se desvanece
  con `nivel` (0 = nada, 1 = la nube entera). `opacidad: 1` para que tape del todo lo que tiene detrás.

Plano de presentación (TIPOS DE GENTE DEL GYM → Nº 37 → MONTA UNA NUBE DE TIZA… → …¡EN CADA SERIE!). Plano corto:
OBSERVEN AL EJEMPLAR → MANOS EN EL CUBO… (se inclina y mete las manos) → …UNA PALMADA… → …¡Y DESAPARECE! (la nube lo
tapa entero; solo se le ven las piernas). Plano con Laura: CUANDO SE DESPEJA… → …¡TODO BLANCO! (un velo blanco al 50 %
encima de todo hasta el consejo) → «¿ENTRENAR… O NEVAR?» → «¡PARA AGARRAR MEJOR!» (Rubén saca bíceps). Consejo en
tarjeta (UN POCO DE TIZA BASTA · FRÓTATE ENCIMA DEL CUBO · SIN PALMADAS), con Rubén frotándose las manos encima del
cubo y una nubecilla que no sale de ahí. Llamada: «¿CONOCES A ALGUNO?» con el ejemplo «@el_de_la_tiza».

El `check` de HyperFrames da un error de contraste (1,5:1) en «ABIERTO 24 H» y un aviso en «GYM»: son los letreros
de la fachada, que en todo el vídeo quedan tapados por la pared del interior (el check los mide contra el velo blanco).
Es el mismo falso positivo del 173 y el 178. El resto de comprobaciones, sin errores.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-181
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
