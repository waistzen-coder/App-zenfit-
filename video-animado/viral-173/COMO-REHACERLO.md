# Vídeo viral 173 · POV: eres el cajón de saltos (todos te miran… y nadie salta)

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 158, el banco, y el 168, el step), con el
objeto como narrador.

**Guion (22,1 s):** «POV: eres el cajón de saltos del gym… y nadie salta. Llega uno: se pone delante… me mira…
calcula… y se va. Llega otra. —Tres, dos, uno… ¡Y se sube andando! ¿Que soy muy alto? Pues me agacho… ¡ya está!
¡Salta! ¡Eso es! Consejo: empieza con poca altura… y aterriza suave, con las rodillas flexionadas. ¿Tú saltas o te
subes andando? Comenta.» El consejo es solo de técnica: sin promesas de salud.

Voces: `em_alex` a 1,05 (el cajón) y `ef_dora` a 1,0 en la línea 4 (Laura: «Tres, dos, uno…»).

Objeto nuevo en el motor común: `cajonvivo` (`comun/mitos/construir.mjs` y `serie.js`), un cajón de contrachapado
con sus cantos, vetas, el asa y la cara del step. Se agacha con `agacha` (1 = de pie, 0,65 = más bajito): el cuerpo
se aplasta hacia el suelo y la cara baja con él; arriba queda en `y − alto × agacha`.

Plano corto del cajón (POV: ERES EL CAJÓN… → …DE SALTOS… → …Y NADIE SALTA). Rubén: LLEGA UNO… → SE PONE DELANTE… →
ME MIRA… → CALCULA… (calculadora y regla) → …Y SE VA. Laura: LLEGA OTRA… → «TRES, DOS, UNO…» (coge impulso tres
veces) → …¡Y SE SUBE ANDANDO! (sube un pie y luego el otro, y se baja). Plano corto del cajón: «¿QUE SOY MUY ALTO?»
→ PUES ME AGACHO… (se aplasta con un crujido) → ¡YA ESTÁ!. ¡SALTA!: Laura coge impulso, salta con los brazos arriba
y cae en el cajón con las rodillas flexionadas → ¡ESO ES!. Consejo en tarjeta (EMPIEZA CON POCA ALTURA · ATERRIZA
SUAVE… · …RODILLAS FLEXIONADAS) mientras Laura flexiona las rodillas. Llamada: «¿SALTAS O SUBES?» con el ejemplo
«¡yo, andando!».

En el plano corto de «¿Que soy muy alto?» la cámara va en x 3480 (no centrada en el cajón) para que Laura, que espera
a la izquierda, quede fuera del encuadre.

El `check` de HyperFrames da un error de contraste (1,32:1) en el texto «GYM»: es el neón de la fachada, que en el
plano del consejo queda tapado por la pared del interior y por la tarjeta. No se ve en ningún fotograma (falso
positivo); el resto de comprobaciones, sin errores.

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-173
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
