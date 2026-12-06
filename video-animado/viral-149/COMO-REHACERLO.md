# Vídeo viral 149 · Expectativa vs realidad: hacer sentadillas

**Formato que copia:** expectativa/realidad en primera persona (como las flexiones del 144). Tinte dorado en las
expectativas y azul oscuro en las realidades.

**Guion (21,9 s):** «Expectativa vs realidad: hacer sentadillas. Expectativa: bajo hasta abajo… y subo de un salto.
Realidad: bajo… me atasco… y me caigo. Expectativa: con la barra cargada… y ni me despeino. Realidad: con la barra
vacía… y me tiemblan hasta las orejas. Consejo: espalda recta… y baja solo hasta donde controles. ¿Con barra o sin
barra? Comenta.» Sin promesas de salud. No nombra marcas.

Voz: `em_alex` a 1,0 (el flaco, en primera persona).

En la zona de pesas, entre los postes del rack. EXPECTATIVA VS REALIDAD → HACER SENTADILLAS. BAJO HASTA ABAJO… (baja
del todo) → …¡Y SUBO DE UN SALTO! (salta y aterriza sacando bíceps). BAJO… → ME ATASCO… (tiembla y suda) → …¡Y ME
CAIGO! (se vuelca de lado; estrellitas). CON LA BARRA CARGADA… (seis discos, dos sentadillas perfectas) → …Y NI ME
DESPEINO (un destello en el pelo). CON LA BARRA VACÍA… (baja un poquito y tiembla entero) → …Y ME TIEMBLAN… → ¡HASTA LAS
OREJAS! (dos iconos de vibración en las orejas). La tarjeta del consejo: ESPALDA RECTA / BAJA CON CONTROL (y hace una
sentadilla lenta, sin peso). La llamada pregunta «¿CON BARRA O SIN BARRA?» con el ejemplo «¡sin barra, de momento!».

La sentadilla usa `agacha` del rig (0 de pie, 1 abajo del todo; los pies se quedan en el suelo). La caída usa `gira` −90
con `y` = SUELO − 50. La barra es el objeto `barra` (va de mano a mano, con `discos` y `flex`) y la pose `cargar`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-149
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
