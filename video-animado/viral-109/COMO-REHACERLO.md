# Vídeo viral 109 · Expectativa vs realidad: preparar la bolsa del gym

**Formato que copia:** «expectativa vs realidad» (como el 84, el 89, el 94, el 99 y el 104), con el tinte dorado para
la expectativa y el azul oscuro para la realidad.

**Guion (21,8 s):** «Expectativa vs realidad: preparar la bolsa del gym. Expectativa: la preparo la noche antes… todo
doblado y en orden. Realidad: la hago corriendo… cinco minutos antes de salir. Expectativa: llego al gym con todo.
Realidad: sin toalla… y sin candado. Consejo: ten una lista junto a la bolsa… y prepárala la noche antes. ¿Qué se te
olvida siempre? Comenta.» Sin promesas de salud.

Voz: narra Laura con `ef_dora` a 1,05; «gym» se lee «yim» (`tools/pronuncia.json`).

Las dos primeras partes pasan en la cocina, con la bolsa de IRON FUEL encima de la encimera: en la expectativa salen en
fila, una a una, la camiseta, la toalla, las zapatillas y el candado (LA NOCHE ANTES + TODO EN ORDEN) y Laura se cruza
de brazos, orgullosa, con brillos; en la realidad corre de un lado a otro con una camiseta en la mano y las cosas vuelan alrededor
de la bolsa (¡CORRIENDO! + 5 MIN ANTES DE SALIR). Las dos últimas, en el vestuario (las taquillas): llega con la bolsa
y la levanta (¡CON TODO!); en la realidad abre los brazos, triste (SIN TOALLA… + …Y SIN CANDADO). Las píldoras dobles
se apilan para que cada una dure más. Tarjeta CONSEJO con UNA LISTA JUNTO A LA BOLSA y PREPÁRALA LA NOCHE ANTES. La
llamada pregunta «¿QUÉ SE TE OLVIDA?» con el ejemplo «¡las chanclas!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-109
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
