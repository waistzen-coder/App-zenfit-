# Vídeo viral 162 · El Armario · cap. 32: ¡las vacaciones!

**Formato que copia:** «El Armario», el microdrama de los botes de la cocina. Lo pidió la llamada del cap. 31 (157):
«¿Y en el cap. 32?», con el ejemplo «¡las vacaciones!».

**Guion (17,1 s):** «Anteriormente, en El Armario: la mudanza… a la balda de arriba. Hoy: ¡nos vamos de vacaciones!
Gafas de sol… toalla… ¡y a la playa! —¿Y dónde está la playa? —¡Aquí mismo! Agua, arena… y la lámpara de sol. ¡Las
mejores vacaciones! ¿Qué pasa en el capítulo treinta y tres? Comenta.» Sin promesas de salud.

Voces: `ef_dora` a 1,05 (la creatina narra), `em_santa` a 1,2 en la línea 3 (el pre-entreno) y `em_alex` a 1,0 en la
línea 4 (la crema de cacahuete), como en el 157.

ANTERIORMENTE… → …LA MUDANZA… → …¡A LA BALDA DE ARRIBA! (los cuatro botes en la balda, con sus maletas, donde acabó el
cap. 31). HOY: ¡VACACIONES! → GAFAS DE SOL… (les caen desde arriba, uno detrás de otro) → …TOALLA… (aparece en la
encimera) → …¡Y A LA PLAYA! (saltan de la balda a la encimera). «¿Y DÓNDE ESTÁ LA PLAYA?» → «¡AQUÍ MISMO!» (un vaso de
agua con arena) → AGUA… → …ARENA… → …Y LA LÁMPARA DE SOL (luz cálida y un sol) → ¡LAS MEJORES VACACIONES!. La llamada:
«¿Y EN EL CAP. 33?» con el ejemplo «¡vuelve la rutina!».

Todo son piezas del motor común: las gafas de sol de los botes (`gafas` con claves 0 → 1), `vasoArena`,
`toallaDoblada`, `maleta`, `balda` y la luz cálida (`oscuro` amarillo).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-162
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
