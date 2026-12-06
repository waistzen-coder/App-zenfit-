# Vídeo viral 168 · POV: eres el step del gym… y te han dejado en medio del pasillo

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 158, el banco de abdominales), con el objeto como
narrador.

**Guion (22,3 s):** «POV: eres el step del gym… y te han dejado en medio del pasillo. Pasa uno mirando el móvil…
¡pum! Tropieza conmigo. Pasa otro con prisa… ¡pum! Otra vez. ¡Que no soy un obstáculo, soy un step! Luego llega
otra: sube… baja… sube… baja. ¡Por fin alguien me usa! Consejo: al terminar, recoge el step… y mira por dónde pisas.
¿Tú también te has tropezado con uno? Comenta.» Nadie se hace daño: tropiezan y siguen. Sin promesas de salud.

Voz: `em_alex` a 1,05 (el step), sin voces extra.

**Nuevo en el motor común:** el objeto `stepvivo` (en `comun/mitos/construir.mjs` y `comun/mitos/serie.js`): una
plataforma de step de 580 de ancho y 170 de alto con su goma turquesa (`goma` para cambiar el color) y la cara en el
frente (cejas, mira, habla y temblor, como los demás objetos que hablan). Su parte de arriba está en `y − 170`.

Plano corto del step en el pasillo (POV: ERES EL STEP… → …¡EN MEDIO DEL PASILLO!). Se abre el plano: Rubén pasa
mirando el móvil y tropieza con el step (¡PUM! TROPIEZA, estrellitas y sacudida), y el flaco pasa con prisa en
dirección contraria (¡PUM! OTRA VEZ). Vuelve el plano corto: el step se enfada («¡NO SOY UN OBSTÁCULO…» → «…¡SOY UN
STEP!»). Llega Laura y hace subidas y bajadas al ritmo de las palabras (SUBE… BAJA… SUBE… BAJA), y el step sonríe
(¡POR FIN ALGUIEN ME USA!). Tarjeta CONSEJO: AL TERMINAR, RECOGE EL STEP · MIRA POR DÓNDE PISAS. La llamada:
«¿TE HAS TROPEZADO?» con el ejemplo «¡tres veces esta semana!».

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-168
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
