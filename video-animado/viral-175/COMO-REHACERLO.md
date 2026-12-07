# Vídeo viral 175 · La creatina responde: «¿Y con agua con gas?»

**Formato que copia:** «La creatina responde» (el bote contesta un comentario en la cocina), como el 165 y el 170.
Contesta el ejemplo de la llamada del 170 («¿y con agua con gas?»).

**Guion (16,4 s):** «¿Y con agua con gas? ¡Pues claro! Con gas o sin gas: a mí me da igual. Eso sí: échame despacio…
que con el gas hago espuma. —¡Uy! ¡Cuánta espuma! —¿Ves? Despacito… y remueve suave. Lo que cuenta: tres gramos al
día… con el agua que más te guste. ¿Otra duda? Comenta.» Sin promesas de salud: solo la cantidad de la declaración
autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina) y `em_santa` a 1,1 en la línea 4 (Rubén: «¡Uy! ¡Cuánta espuma!»).

El comentario «¿Y con agua con gas?» → ¡PUES CLARO!. Dos vasos en la encimera: CON GAS… (burbujas) → …O SIN GAS
(gota) → ¡A MÍ ME DA IGUAL!. ESO SÍ: ÉCHAME DESPACIO… (reloj de arena) → …QUE CON GAS HAGO ESPUMA (aviso). Rubén
aparece con la cuchara y el vaso de gas rebosa de espuma: «¡UY! ¡CUÁNTA ESPUMA!». ¿VES? DESPACITO… → …Y REMUEVE SUAVE
(flechas en círculo) y la espuma baja. Lo que cuenta: 3 g AL DÍA · CON EL AGUA QUE TE GUSTE. La llamada: «¿OTRA DUDA?»
con el ejemplo «¿y en la avena?» (el zumo ya salió en el 67 y en el 130).

Dos props nuevos en el motor común (`comun/mitos/construir.mjs`): `vasoGas` (vaso con burbujas) y `vasoEspuma` (el
mismo vaso rebosando espuma). La tarjeta y la llamada van centradas 35 px a la derecha de la creatina (`CX`) para que
la cámara no enseñe el borde izquierdo de la pared de la cocina.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-175
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
