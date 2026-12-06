# Vídeo viral 163 · POV: eres la crema de cacahuete del armario (todos te comen a cucharadas)

**Formato que copia:** «POV: eres…», el objeto que habla (como la polea del 148 o el banco del 158). Habla el bote de
crema de cacahuete de El Armario.

**Guion (18,9 s):** «POV: eres la crema de cacahuete del armario. Viene uno con una cuchara… —¡Solo una cucharadita!
Una… otra… ¡y otra! ¡Y ahora con la cuchara sopera! ¡Que soy para el desayuno, no para comerme a cucharadas! Consejo:
pon tu ración en el plato… y guarda el bote. ¿Tú también comes a cucharadas? Comenta.» Sin promesas de salud.

Voces: `em_alex` a 1,0 (la crema de cacahuete, la misma voz que en El Armario) y `em_santa` a 1,1 en la línea 3 (Rubén).

POV: ERES LA CREMA… → …¡DE CACAHUETE!. VIENE UNO… → …CON UNA CUCHARA → «¡SOLO UNA CUCHARADITA!» (la cuchara en alto). UNA…
→ …OTRA… → …¡Y OTRA! (la cuchara entra en el bote boca abajo y sale llena hacia la boca; el nivel del bote baja como una
batería: llena, alta, media, baja) → ¡CON LA CUCHARA SOPERA! (batería vacía, el bote tiembla) → ¡SOY PARA EL DESAYUNO… →
…NO A CUCHARADAS! (Rubén se queda helado con la sopera en la boca). Consejo: TU RACIÓN, EN EL PLATO · Y GUARDA EL BOTE.
La llamada: «¿COMES A CUCHARADAS?» con el ejemplo «¡solo los domingos!».

Novedades del motor común: los props `cuchara` y `cucharaLlena` (comun/mitos/construir.mjs), y que un prop en la mano
pueda girar sobre el puño con `rot` (comun/mitos/serie.js). La cuchara va antes que el bote en la lista de objetos, así
que se pinta detrás: cuando entra boca abajo, parece que está dentro del bote.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-163
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
