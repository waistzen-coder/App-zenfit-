# Vídeo viral 183 · POV: eres el saco de boxeo (todos te pegan flojito… y se hacen la foto)

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 173, el cajón de saltos, y el 178, la máquina
de remo), con el objeto como narrador.

**Guion (22,0 s):** «POV: eres el saco de boxeo del gym. Llega uno: guantes nuevos… pose de campeón… y… toc. Un
toquecito. Y ahora… ¡la foto! —¡Esta va directa a mis historias! —¡Si ni me he movido! Luego llega otra: guardia
arriba… gira la cadera… ¡y pum! ¡Uf! ¡Eso es pegar! Consejo: muñeca recta, guardia arriba… y empieza suave. ¿Tú pegas
o posas? Comenta.» El consejo es solo de técnica: sin promesas de salud.

Voces: `em_alex` a 1,05 (el saco) y `em_santa` a 1,1 en la línea 4 (Rubén: «¡Esta va directa a mis historias!»).
«gym» se pronuncia «yim» (`tools/pronuncia.json`).

Objeto nuevo en el motor común (`comun/mitos/construir.mjs` y `serie.js`): `sacovivo`, el saco de boxeo que habla. Cuelga
de una viga (`y` = el enganche; el saco va de `y + 128` a `y + 688`), con la cara del cajón del 173 (boca con la voz,
`cejas`, `mira`, `temblor`). Se balancea con `rot`, que gira sobre el enganche: negativo = el saco se va hacia la derecha
(como cuando le pegan desde la izquierda).

Plano corto del saco (POV: EL SACO DE BOXEO). Rubén, con guantes azules: GUANTES NUEVOS… (los enseña, con brillos) →
POSE DE CAMPEÓN… (guardia y saltitos) → …Y… TOC. (un toquecito: el saco casi no se mueve) → UN TOQUECITO → Y AHORA…
¡LA FOTO! (se da la vuelta y se hace un selfi, con flash) → «¡A MIS HISTORIAS!». Plano corto del saco, enfadado:
«¡SI NI ME HE MOVIDO!». Laura, con guantes naranjas: LUEGO LLEGA OTRA… → GUARDIA ARRIBA… → GIRA LA CADERA… (el puño
atrás) → …¡Y PUM! (directo, el saco se balancea de verdad, con una estrella). Plano corto del saco: «¡UF! ¡ESO ES
PEGAR!». Consejo en tarjeta (MUÑECA RECTA · GUARDIA ARRIBA · EMPIEZA SUAVE), con Laura dando tres golpes suaves.
Llamada: «¿PEGAS O POSAS?» con el ejemplo «¡yo, las dos cosas!».

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-183
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
