# Vídeo viral 101 · Tipos de gente del gym · Nº 21: el que cuenta las repeticiones en voz alta

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 83, el 87, el 92 y el 96).
Distinto del Nº 5 (el que grita en cada repetición): este cuenta a gritos… y se salta números.

**Guion (22,5 s):** «Tipos de gente del gym, número veintiuno: el que cuenta las repeticiones en voz alta. Observen al
ejemplar. Coge la mancuerna… y empieza. ¡Uno! ¡Dos! ¡Tres!… ¡Ocho! ¡Nueve! ¡Diez! Del tres al ocho… se los ha saltado.
Y la de al lado… ha perdido la cuenta. Consejo: cuenta por dentro… y cada repetición, completa. ¿Conoces a alguno?
Etiquétalo.» Sin promesas de salud.

Voces: narrador `em_alex` a 0,92; la cuenta a gritos («¡Uno! ¡Dos!…») es `em_santa` a 1,05 (`tools/voces.json`);
«gym» se lee «yim». El ejemplar (personaje `gym`) hace un curl en cada número y cada número sale como una ficha azul en
su palabra: 1, 2, 3, hueco, 8, 9, 10. En «Del» aparece una ficha roja «?» en el hueco y en «se» la píldora ¡SE LOS HA
SALTADO!; en «¡Diez!» saca bíceps. Marta, al lado, hace curl a su ritmo y en «lado» se para con el bocadillo
«¿POR CUÁL IBA?». Tarjeta CONSEJO: CUENTA POR DENTRO y CADA REPETICIÓN, COMPLETA, cada fila en su palabra. La llamada
pregunta «¿CONOCES A ALGUNO?» con el ejemplo «@uno_dos_diez». Motor común: `../comun/mitos`.

La comprobación de contraste avisa (aviso, no error) del cartel «GYM · ABIERTO 24 H» en 21,28 s: está tapado por la
tarjeta de la llamada (comprobado en el fotograma).

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-101
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
