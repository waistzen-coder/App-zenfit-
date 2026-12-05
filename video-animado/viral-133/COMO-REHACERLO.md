# Vídeo viral 133 · POV: eres el disco de 20 kg

**Formato que copia:** el POV de un objeto del gimnasio que habla (como la mancuerna, la esterilla o el rodillo). Aquí
narra un disco de veinte kilos que nadie devuelve a su sitio.

**Guion (18,9 s):** «POV: eres el disco de veinte kilos. Alguien me usa para su sentadilla… y me deja tirado en el
suelo. Mi sitio está ahí, en el soporte. A dos metros. ¡Que estoy aquí abajo! Pasa uno… me mira… y se va. Consejo: al
acabar, recoge los discos… cada uno a su sitio. ¿Tú los recoges siempre? Comenta.» Sin promesas de salud. No nombra
marcas.

Voz: `em_alex` a 1,0 (el disco).

En la zona de pesas. POV: EL DISCO DE 20 KG (el disco azul, de cerca, en el suelo). ME USA: ¡SENTADILLA! (Rubén hace una
sentadilla con la barra) → …Y ME DEJA EN EL SUELO (deja la barra en el soporte, el disco se cae del extremo, rueda un poco
y Rubén se va). MI SITIO: EL SOPORTE (plano abierto: el disco en el suelo y el árbol de discos con su gancho vacío y la
etiqueta «20 KG») → ¡A DOS METROS!. ¡QUE ESTOY AQUÍ ABAJO! (el disco, enfadado, tiembla). PASA UNO… → ME MIRA… (el chico
de la gorra se para y lo mira) → …¡Y SE VA!. La tarjeta del consejo: RECOGE LOS DISCOS (el disco rueda hasta el árbol) /
CADA UNO A SU SITIO (sube de un salto a su gancho). La llamada pregunta «¿TÚ LOS RECOGES?» con el ejemplo «¡siempre!».

**Novedades en el motor común** (`../comun/mitos/construir.mjs` y `serie.js`):

- `discovivo`: un disco de pesas de frente que habla (`r` = radio, 130 por defecto; `color`, `colorOscuro`, `kg`). Se
  mueve con `xk`/`yk`, rueda con `rot` (gira sobre su centro) y tiembla con `temblor`; la cara gira al revés para
  quedarse siempre derecha.
- `arbolDiscos`: un árbol de discos de frente (`x` = el poste). `pegs` = `[[dx, y, kg, radio, color, oscuro]]`; con
  `kg` en `null` el gancho sale vacío con una etiqueta (`vacio`, «20 KG» por defecto).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-133
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
