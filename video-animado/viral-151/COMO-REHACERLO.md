# Vídeo viral 151 · Tipos de gente del gym · Nº 31: el que va a la fuente cada dos minutos

**Formato que copia:** tipos de gente del gym con narración de documental (como el Nº 30, el 146).

**Guion (24,9 s):** «Tipos de gente del gym, número treinta y uno: el que va a la fuente cada dos minutos. Observen al
ejemplar. Hace una repetición… y se va a la fuente. Vuelve, coge la mancuerna… y otra vez a la fuente. Lleva más
kilómetros que la cinta. —¿Otra vez agua? —¡Es que me hidrato mucho! Consejo: tráete tu botella… y bebe entre series sin
moverte del sitio. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud. No nombra marcas.

Voces: `em_alex` a 0,92 (el narrador); la línea 4, `ef_dora` a 1,05 (Laura); la línea 5, `em_santa` a 1,1 (Rubén, el
ejemplar), en `tools/voces.json`.

En la zona de pesas: la mancuerna de Rubén a la izquierda (x 3450) y la fuente a la derecha (x 4100). TIPOS DE GENTE DEL
GYM → Nº 31: EL DE LA FUENTE… → …¡CADA 2 MINUTOS!. OBSERVEN AL EJEMPLAR → HACE UNA REPETICIÓN… (un curl) → …¡Y A LA
FUENTE! (deja la mancuerna en el suelo, va y bebe: sale el chorrito) → VUELVE… → COGE LA MANCUERNA… → …¡Y OTRA VEZ A LA
FUENTE! → ¡MÁS KM QUE LA CINTA! (ida y vuelta a toda prisa, con un cuentakilómetros). Laura espera su turno: «¿OTRA VEZ
AGUA?» → «¡ME HIDRATO MUCHO!» (y saca bíceps). La tarjeta del consejo: TRÁETE TU BOTELLA / BEBE SIN MOVERTE (Rubén con su
botella junto a la mancuerna; Laura, por fin, bebe en la fuente). La llamada: «¿CONOCES A ALGUNO?» con el ejemplo
«@el_de_la_fuente».

La fuente es nueva en el motor común (`comun/mitos/construir.mjs`): props `fuente` (pie de acero, pila y grifo; origen
abajo en el centro) y `chorro` (el chorrito, con el mismo origen; se enciende con t0/t1 en cada trago). Para beber, el
personaje se pone a 170 a la izquierda de la fuente, de cara a la derecha, con `lean` 32.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-151
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
