# Vídeo viral 116 · Tipos de gente del gym · Nº 24: el que hace las repeticiones a toda velocidad

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 86, el 91, el 96, el 101, el 106
y el 111): una voz grave presenta al «ejemplar» y lo observa en su hábitat.

**Guion (24,3 s):** «Tipos de gente del gym, número veinticuatro: el que hace las repeticiones a toda velocidad.
Observen al ejemplar. Coge la mancuerna… y despega. ¡Veinte en diez segundos! ¡Récord! Va tan rápido… que ni se le ven
los brazos. A su lado, Laura: despacio… y con control. Consejo: no es una carrera. Baja el ritmo… y controla cada
repetición. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voces: narra `em_alex` a 0,92; el ejemplar presume («¡Veinte en diez segundos! ¡Récord!») con `em_santa` a 1,15
(`tools/voces.json`). «gym» se lee «yim» (`tools/pronuncia.json`).

El ejemplar empieza con los brazos cruzados, coge la mancuerna (COGE LA MANCUERNA…) y despega (…Y DESPEGA): hace un curl
cada 0,14 s, con rayas de viento junto al brazo y temblor. En el plano corto presume con brillos («¡20 EN 10 SEGUNDOS!»
y «¡RÉCORD!»). VA TAN RÁPIDO… + …NI SE LE VEN LOS BRAZOS. Plano de los dos: Laura, a su lado, hace una subida cada 1,1 s
desde el principio (A SU LADO, LAURA: + DESPACIO… Y CON CONTROL). Tarjeta CONSEJO con NO ES UNA CARRERA, BAJA EL RITMO y
CONTROLA CADA REPETICIÓN; desde «baja», el ejemplar también va despacio (una subida por segundo). La llamada pregunta
«¿CONOCES A ALGUNO?» con el ejemplo «@el_turbo». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-116
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
