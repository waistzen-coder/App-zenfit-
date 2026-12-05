# Vídeo viral 127 · El Armario · cap. 25: ¡se va la luz!

**Formato que copia:** el microdrama de «El Armario» (como el 107, el 112, el 117 y el 122). Lo pidió la llamada del
cap. 24 («¿Y en el cap. 25?», con el ejemplo «¡se va la luz!»).

**Guion (20,0 s):** «Anteriormente, en El Armario: karaoke… y gané yo. Hoy: noche de tormenta. Un trueno… y… ¡se va la
luz! El whey tiembla… y se esconde detrás de mí. Bueno… lo intenta. ¡Que no cunda el pánico! Grita el pre-entreno…
temblando más que nadie. ¿La solución? La linterna del móvil… y ya nos vemos. ¿Qué pasa en el capítulo veintiséis?
Comenta.» Solo los botes (las personas no salen). Sin promesas de salud ni marcas ajenas.

Voces: la creatina narra con `ef_dora` a 1,05; el pre-entreno (línea 4) con `em_santa` a 1,2 (`tools/voces.json`).

En la encimera de la cocina, con los tres botes (whey, creatina y pre-entreno). ANTERIORMENTE… → KARAOKE… ¡Y GANÉ
YO! (corona sobre la creatina). HOY: NOCHE DE TORMENTA (nubes con rayos), UN TRUENO… (dos fogonazos blancos, rayo y
sacudida) → ¡SE VA LA LUZ!: todo se queda a oscuras y solo se ven los ojos de los botes. Primer plano: EL WHEY
TIEMBLA… → …Y SE ESCONDE DETRÁS DE MÍ (se mete detrás de la creatina, que es la mitad de grande: se le ven los ojos por
encima) → BUENO… LO INTENTA. Primer plano del pre-entreno: «¡QUE NO CUNDA EL PÁNICO!». Plano general: GRITA EL
PRE-ENTRENO… → ¡TEMBLANDO MÁS QUE NADIE! (rayos alrededor). ¿LA SOLUCIÓN? → LA LINTERNA DEL MÓVIL… (un móvil en
alto con un cono de luz) → …¡Y YA NOS VEMOS! (vuelve la luz y el whey sale de su escondite). La llamada pregunta
«¿Y EN EL CAP. 26?» con el ejemplo «¡la mudanza!».

Sin cambios en el motor común: la oscuridad y los fogonazos son capas `oscuro` delante de los botes; los ojos, iconos
`eyes` pegados a cada bote (`bote:`); la linterna, un `foco`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-127
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
