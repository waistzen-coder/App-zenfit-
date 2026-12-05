# Vídeo viral 88 · POV: eres el candado de la taquilla

**Formato que copia:** «POV: eres…» con un objeto que habla en primera persona y un truco al final.

**Guion (18,2 s):** «POV: eres el candado de la taquilla. El flaco termina de entrenar… y se me queda mirando.
Prueba: uno, dos, tres. No. Prueba su cumpleaños. Tampoco. Y ahora me mira como si fuera culpa mía. Truco: apunta la
combinación en el móvil antes de cerrar. ¿Te ha pasado? Comenta.» Sin promesas de salud.

Voz: el candado, `em_alex` a 1,0 («POV» se lee «pi ou vi», en `tools/pronuncia.json`). Objetos nuevos del motor:
`taquillas` (fila de taquillas de vestuario; `x` es el borde izquierdo, `n` puertas de ancho `w` y alto `alto`,
se dibuja detrás de los personajes) y `candado` (candado con cara: tres ruedas con la combinación en `combos`, el
arco que sube al abrirse en `abre`, y `cejas`, `mira` y `temblor` como los demás objetos que hablan). El flaco
llega con la toalla, gira las ruedas (1-0-0, 1-2-0, 1-2-3 y su cumpleaños, 2-0-7), cada intento acaba con una X
roja y el candado tiembla; al final saca el móvil, se gira para leer la combinación y el candado se abre en
«pasado». Píldoras POV: ERES EL CANDADO, ¿Y LA COMBINACIÓN?, PRUEBA: 1-2-3, SU CUMPLEAÑOS y ¡NO ES CULPA MÍA!;
tarjeta TRUCO con APUNTA LA COMBINACIÓN, EN EL MÓVIL y ANTES DE CERRAR; la llamada pregunta «¿TE HA PASADO?» con el
ejemplo «¡ayer mismo!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-88
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
