# Vídeo viral 121 · Tipos de gente del gym · Nº 25: el que pasa más tiempo con el móvil que entrenando

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 101, el 106, el 111 y el 116):
una voz grave presenta al «ejemplar» y lo observa en su hábitat.

**Guion (24,7 s):** «Tipos de gente del gym, número veinticinco: el que pasa más tiempo con el móvil que entrenando.
Observen al ejemplar. Se sube a la bici… tres pedaladas… y saca el móvil. Un vídeo… otro vídeo… y los pedales, quietos
desde hace veinte minutos. ¿Te queda mucho? ¡Si acabo de empezar! Consejo: el móvil, para después… y si no la usas, deja
la bici libre. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voces: narra `em_alex` a 0,92; Laura pregunta («¿Te queda mucho?») con `ef_dora` a 1,05 y el ejemplar contesta («¡Si
acabo de empezar!») con `em_santa` a 1,1 (`tools/voces.json`). «gym» se lee «yim» (`tools/pronuncia.json`).

El ejemplar (el de la cinta verde) espera junto a la bici de spinning y se sube (SE SUBE A LA BICI…), da unas pedaladas
(3 PEDALADAS…) y saca el móvil (…Y SACA EL MÓVIL): los pedales se paran y se sienta erguido, con el móvil delante de la
cara. Plano corto: salen dos botones de vídeo (UN VÍDEO… + OTRO VÍDEO…), un reloj de descanso que sube de 0:00 a 20:00
y telarañas en los pedales (PEDALES QUIETOS… + …¡DESDE HACE 20 MIN!). Llega Laura y se cruza de brazos («¿TE QUEDA
MUCHO?» + «¡SI ACABO DE EMPEZAR!»). Tarjeta CONSEJO con EL MÓVIL, PARA DESPUÉS y DEJA LA BICI LIBRE; en «después» el
ejemplar guarda el móvil, se van las telarañas y vuelve a pedalear. La llamada pregunta «¿CONOCES A ALGUNO?» con el
ejemplo «@el_del_scroll». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-121
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
