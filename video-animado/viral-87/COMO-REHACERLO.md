# Vídeo viral 87 · Tipos de gente del gym · Nº 18: el que se pesa entre serie y serie

**Formato que copia:** «tipos de gente del gym» con narración de documental y un consejo al final.

**Guion (24,5 s):** «Tipos de gente del gym, número dieciocho: el que se pesa entre serie y serie. Observen al
ejemplar. Hace una serie de bíceps… y corre a la báscula. —¿Ha cambiado algo? Nada. Otra serie… báscula. Otra
serie… báscula. Mientras tanto, ya hay cola para pesarse. Consejo: la báscula no cambia entre series. Céntrate en la
técnica y en tu rutina. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voces: narrador `em_alex` a 0,92 (documental, «gym» se lee «yim»); el ejemplar `em_santa` a 1,05 (línea 3, en
`tools/voces.json`). Objeto nuevo del motor: `basculaSuelo` (báscula de baño en el suelo, con la pantalla en
reposo). El ejemplar es `comp` (el de gafas) con la mancuerna en la mano: hace curl, corre a la báscula (x 3800) y
se sube (su `y` pasa de 1800 a 1770); después se baja, hace dos repeticiones al lado (x 3680) y vuelve a subirse,
dos veces. Marta y el chico de la cinta verde (`gym`) llegan por la derecha y esperan con los brazos cruzados.
Píldoras TIPOS DE GENTE DEL GYM, Nº 18: EL QUE SE PESA, SERIE DE BÍCEPS, ¡A LA BÁSCULA!, SIN CAMBIOS,
BÁSCULA ×2, BÁSCULA ×3 y COLA PARA PESARSE; tarjeta de consejo con NO CAMBIA ENTRE SERIES, CUIDA LA TÉCNICA y SIGUE
TU RUTINA; la llamada pregunta «¿CONOCES A ALGUNO?» con el ejemplo «@el_de_la_bascula». Motor común:
`../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-87
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
