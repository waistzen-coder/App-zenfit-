# Vídeo viral 186 · Tipos de gente del gym · Nº 38: el que entrena con capucha y no habla con nadie

**Formato que copia:** «Tipos de gente del gym» con narración de documental (como el 171, el 176 y el 181).

**Guion (28,9 s):** «Tipos de gente del gym, número treinta y ocho: el que entrena con capucha y no habla con nadie.
Observen al ejemplar. Capucha, cascos… y cara de pocos amigos. Nadie se atreve a pedirle la máquina. —Perdona… ¿te
queda mucho? —¡Una serie! ¿Quieres turnarte conmigo? Se quita la capucha… y resulta que es el más majo del gym.
Consejo: si quieres una máquina, pregunta… y si llevas cascos, quítate uno para contestar. ¿Conoces a alguno?
Etiquétalo.» El consejo es solo de convivencia en el gym: sin promesas de salud.

Voces: `em_alex` a 0,92 (el narrador), `ef_dora` a 1,05 en la línea 4 (Laura: «Perdona… ¿te queda mucho?») y
`em_santa` a 1,1 en la línea 5 (el ejemplar: «¡Una serie! ¿Quieres turnarte conmigo?»). «gym» se pronuncia «yim»
(`tools/pronuncia.json`).

Novedades en el motor común (`comun/mitos/construir.mjs`, `_rig.js` y `serie.js`):

- `capucha` en la ropa del personaje (`ropa: { ruben: { capucha: "#color" } }`): la parte de atrás va detrás de la
  cabeza y el borde enmarca la cara, con los cordones. Se la quita con la clave `capucha` del actor (1 = puesta,
  0 = quitada): se le va hacia atrás y desaparece.
- `peinado: "corto"`: el pelo de Rubén sin la cinta (lo que se ve al quitarse la capucha).

El ejemplar es Rubén con sudadera gris, capucha y cascos rojos, haciendo curl en la polea. TIPOS DE GENTE DEL GYM → Nº 38
→ ENTRENA CON CAPUCHA… → …Y NO HABLA CON NADIE. De cerca: OBSERVEN AL EJEMPLAR → CAPUCHA… → …CASCOS… → …CARA DE POCOS
AMIGOS (con un icono para cada cosa). Plano con Laura, que mira de lejos con miedo y sudando: NADIE SE ATREVE… → se
acerca: «¿TE QUEDA MUCHO?» → él sonríe: «¡UNA SERIE!» → «¿TE TURNAS CONMIGO?». Plano más cerca: SE QUITA LA CAPUCHA…
(las manos detrás de la cabeza y la capucha cae) → …¡Y ES EL MÁS MAJO! (saca bíceps y Laura, con corazones). Consejo en
tarjeta (¿LA MÁQUINA? PREGUNTA · ¿CASCOS? QUÍTATE UNO). Llamada: «¿CONOCES A ALGUNO?» con el ejemplo
«@el_de_la_capucha».

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-186
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
