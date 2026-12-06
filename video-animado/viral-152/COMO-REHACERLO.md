# Vídeo viral 152 · El Armario · cap. 30: ¡el cumpleaños!

**Formato que copia:** el microdrama de los botes del armario (capítulos 1 a 29). Lo pidió la llamada del cap. 29
(«¿Y en el cap. 30?», con el ejemplo «¡el cumpleaños!»).

**Guion (17,3 s):** «Anteriormente, en El Armario: los celos… y cena para tres. Hoy: ¡mi cumpleaños! Y nadie se
acuerda… nadie. Se apaga la luz… ¿qué pasa? —¡Sorpresa! —¡Felicidades, creatina! Y una tarta de avena… con tres velas.
¡Os quiero, armario! ¿Qué pasa en el capítulo treinta y uno? Comenta.» Solo los botes. Sin promesas de salud. Nadie
canta: solo gritan «¡Sorpresa!» y «¡Felicidades!» (ninguna canción real).

Voces: `ef_dora` a 1,05 (la creatina, que narra y cumple años), `em_santa` a 1,2 en la línea 4 (el pre-entreno) y
`em_alex` a 1,0 en la línea 5 (la crema de cacahuete), como en el cap. 29.

ANTERIORMENTE… → …LOS CELOS… → …¡Y CENA PARA TRES! (los botes donde acabó el cap. 29). HOY: ¡MI CUMPLEAÑOS! (la
creatina salta en la balda) → Y NADIE SE ACUERDA… → …NADIE (todos miran a otro lado). SE APAGA LA LUZ… (todo a oscuras;
el pre-entreno sube de un salto a la balda) → ¿QUÉ PASA?. Vuelve la luz: «¡SORPRESA!» (una tarta con tres velas en la
balda, confeti y globos) → «¡FELICIDADES, CREATINA!» → UNA TARTA DE AVENA… → …¡CON TRES VELAS! → «¡OS QUIERO,
ARMARIO!» (corazones). La llamada: «¿Y EN EL CAP. 31?» con el ejemplo «¡la mudanza!».

La tarta es el prop `tarta` del motor común (`comun/mitos/construir.mjs`). El apagón es un objeto `oscuro` casi negro
(nivel 0,78) desde «apaga» hasta «Sorpresa».

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-152
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
