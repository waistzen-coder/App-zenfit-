# Vídeo viral 157 · El Armario · cap. 31: ¡la mudanza!

**Formato que copia:** el microdrama de los botes del armario (capítulos 1 a 30). Lo pidió la llamada del cap. 30
(«¿Y en el cap. 31?», con el ejemplo «¡la mudanza!»).

**Guion (17,3 s):** «Anteriormente, en El Armario: el cumpleaños… y una tarta con tres velas. Hoy: ¡nos mudamos!
Maletas hechas… y en marcha. —¿Y adónde vamos? —¡Lejos, muy lejos! Saltamos… y llegamos… a la balda de arriba. Un
metro. ¡Menuda mudanza! ¿Qué pasa en el capítulo treinta y dos? Comenta.» Solo los botes. Sin promesas de salud.

Voces: `ef_dora` a 1,05 (la creatina, que narra), `em_santa` a 1,2 en la línea 3 (el pre-entreno: «¿Y adónde
vamos?») y `em_alex` a 1,0 en la línea 4 (la crema de cacahuete: «¡Lejos, muy lejos!»), como en el cap. 30.

ANTERIORMENTE… → …EL CUMPLEAÑOS… → …¡Y UNA TARTA… → …CON TRES VELAS! (los botes donde acabó el cap. 30, con la tarta en
la balda). HOY: ¡NOS MUDAMOS! (los cuatro botes en fila en la encimera) → MALETAS HECHAS… (aparece una maleta junto a
cada bote) → …¡Y EN MARCHA! → «¿Y ADÓNDE VAMOS?» (interrogación sobre el pre-entreno) → «¡LEJOS, MUY LEJOS!» (avión)
→ SALTAMOS… (saltan uno a uno, 0,12 s entre cada bote, cada uno con su maleta) → …Y LLEGAMOS… → …¡A LA BALDA DE
ARRIBA! → UN METRO. (regla) → ¡MENUDA MUDANZA! (camión). La llamada: «¿Y EN EL CAP. 32?» con el ejemplo «¡las
vacaciones!».

La balda es el prop `balda` del motor común a escala 1,15 para que quepan los cuatro botes. Las maletas son el prop
`maleta` a escala 0,3; en los props `yk` es un desplazamiento, así que cada maleta copia el arco del salto de su bote
(sube 160 por encima de la balda y cae en ella).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-157
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
