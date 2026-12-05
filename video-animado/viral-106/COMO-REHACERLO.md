# Vídeo viral 106 · Tipos de gente del gym · Nº 22: el que viene solo a hacerse la foto

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 92, el 96 y el 101). En el 44 el
espejo menciona de pasada al que se hace fotos entre serie y serie; aquí es el episodio entero.

**Guion (26,5 s):** «Tipos de gente del gym, número veintidós: el que viene solo a hacerse la foto. Observen al
ejemplar. Coge la mancuerna más pesada… y saca el móvil. —¡Espera, una más! ¡Que he salido con los ojos cerrados!—
Cuarenta minutos en el gimnasio… y ni una sola serie. Y la de al lado… lleva todo ese rato esperando la mancuerna.
Consejo: si haces fotos, que sean rápidas… y deja libre el material. ¿Conoces a alguno? Etiquétalo.» Sin promesas de
salud.

Voces: narrador `em_alex` a 0,92; la frase del ejemplar (línea 3) con `em_santa` a 1,05 (`tools/voces.json`). El
ejemplar es Rubén: coge la mancuerna (COGE LA MÁS PESADA…), saca bíceps con brillos y en «saca» levanta el móvil
(…Y SACA EL MÓVIL). En cada foto salta un flash desde el móvil (4 flashes, cada uno con el sonido de la cámara). Plano corto del selfi con FOTO Nº
47…; plano general con 40 MINUTOS EN EL GYM y 0 SERIES; plano de Marta, cruzada de brazos con un reloj de arena:
«¿TE QUEDA MUCHO?». Tarjeta CONSEJO: FOTOS, RÁPIDAS y DEJA LIBRE EL MATERIAL. La llamada pregunta «¿CONOCES A
ALGUNO?» con el ejemplo «@una_foto_mas». La escena está entre x 3300 y 3980 para que el plano de Marta no enseñe la
calle (el interior del gimnasio acaba hacia x 4590). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-106
```

El aviso de contraste del cartel GYM / ABIERTO 24 H a los 25,1 s es un falso positivo: en ese momento el cartel queda
tapado por la llamada (comprobado en el fotograma del render).

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
