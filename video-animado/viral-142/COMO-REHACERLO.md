# Vídeo viral 142 · El Armario · cap. 28: ¡una cita!

**Formato que copia:** microdrama por capítulos de los botes de la cocina (El Armario). Lo pidió la llamada del cap. 27
(«¿Y en el cap. 28?», con el ejemplo «¡una cita!»).

**Guion (16,8 s):** «Anteriormente, en El Armario: el whey se enamoró de la crema de cacahuete. Hoy: ¡una cita! El whey
se pone guapo… y se lanza. —¿Quieres cenar conmigo… en el bol de cereales? —¡Sí, quiero! Pero el pre-entreno… lo ha
visto todo. ¿Qué pasa en el capítulo veintinueve? Comenta.» Solo los botes; sin promesas de salud. No nombra marcas.

Voces: `ef_dora` a 1,05 (la creatina, que narra), `em_santa` a 1,1 en la línea 4 (el whey) y `em_alex` a 1,0 en la
línea 5 (la crema de cacahuete, la misma voz que en el cap. 27).

En la cocina, con los cuatro botes en la balda. ANTERIORMENTE… → …EL WHEY SE ENAMORÓ… (corazones) → ¡DE LA CREMA DE
CACAHUETE! (saluda). HOY: ¡UNA CITA! (el whey tiembla de nervios). EL WHEY SE PONE GUAPO… (se pone las gafas de sol, que
bajan desde arriba; un destello) → …¡Y SE LANZA! (da un saltito hacia ella). «¿QUIERES CENAR CONMIGO…» → «…EN EL BOL DE
CEREALES?» (una flecha señala el bol de la encimera) → «¡SÍ, QUIERO!» (salta de alegría; corazones). Bajan los dos de la
balda a la encimera, junto al bol. PERO EL PRE-ENTRENO… → …¡LO HA VISTO TODO! (los mira desde la balda, enfadado y
temblando; un ojo rojo). La llamada pregunta «¿Y EN EL CAP. 29?» con el ejemplo «¡los celos!».

**Novedad en el motor común** (`../comun/mitos/serie.js` y `construir.mjs`): las gafas del bote vivo (`gafas`) aceptan,
además de `true`, unas claves de 0 a 1; el bote se las pone en ese momento (bajan desde arriba).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-142
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
