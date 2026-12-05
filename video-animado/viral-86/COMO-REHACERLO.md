# Vídeo viral 86 · El Armario · cap. 17: fiesta de bienvenida

**Formato que copia:** microdrama por capítulos con objetos que hablan; lo pidió la llamada del cap. 16 («¡fiesta
en el armario!»).

**Guion (22,5 s):** «Anteriormente, en El Armario: las dos creatinas se hicieron amigas. Hoy, el flaco se va al
gym… y hay fiesta de bienvenida. —¿Fiesta? Esta vez sin castigo, ¿eh? —¡Yo me porto bien! El whey pincha, el
pre-entreno baila… y el omega tres, por fin, sale a la pista. —¡Cuidado, que vuelve! Todos a su sitio… y aquí no ha
pasado nada. ¿Qué pasa en el capítulo dieciocho? Comenta.» Guiño al cap. 7 (el castigo del pre-entreno). Sin
promesas de salud.

Voces: narradora (la creatina) `ef_dora` a 1,05; el whey `em_alex` a 0,95 (línea 3), el pre-entreno `em_santa` a 1,2
(línea 4) y la creatina nueva `em_santa` a 1,1 (línea 6), en `tools/voces.json`; «whey» se lee «güei», como en el
resto de la serie (`tools/pronuncia.json`). Novedad del motor: un episodio puede
cambiar la música con `musica` y darle una curva con palabras (`curva: [[momento, dB], …]`); aquí sube a −21 dB en la
fiesta, baja a −36 dB en «¡Cuidado!» y vuelve a −27 dB. Las luces de fiesta son tres capas `oscuro` (morada de fondo
y rosa y azul que se alternan al ritmo, cada 0,36 s). El omega 3 baja de la encimera al suelo con `xk`/`yk` para
«salir a la pista», bajo un `foco`, y vuelve a subir en «¡Cuidado!»; va el último en `objetos` para pintarse delante.
El flaco sale por la derecha con la bolsa y vuelve al final. La llamada pregunta «¿QUÉ PASA EN EL CAP. 18?» con el
ejemplo «¡que el flaco los pille!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-86
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
