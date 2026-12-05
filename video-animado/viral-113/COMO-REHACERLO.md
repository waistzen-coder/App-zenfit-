# Vídeo viral 113 · POV: eres el spray de limpiar del gym (todos pasan de largo)

**Formato que copia:** «POV: eres un objeto del gym que habla» (como el 93, el 98, el 103 y el 108): el objeto cuenta
su día y acaba con un consejo de convivencia.

**Guion (18,3 s):** «POV: eres el spray de limpiar del gym. Estoy aquí, justo al lado del banco… y todos pasan de
largo. Uno termina, deja el banco sudado… y se va. —¿Hay algo para limpiar esto?— ¡Yo! ¡Yo! ¡Por fin alguien me usa!
Consejo: cuando termines, limpia la máquina… para el siguiente. ¿Tú la limpias siempre? Comenta.» Sin promesas de salud.

Voces: habla el spray con `em_santa` a 1,05; la pregunta de Laura (línea 4) va con `ef_dora` a 1,05
(`tools/voces.json`). «gym» se lee «yim» (`tools/pronuncia.json`).

El spray (LIMPIADOR · SPRAY, sin marca) está en el suelo, a la derecha del banco. Saluda con la mano mientras pasan de
largo uno mirando el móvil y otra corriendo (JUSTO AL LADO DEL BANCO + …Y TODOS PASAN DE LARGO). Rubén termina con la
toalla, el banco se queda con gotas de sudor y frunce el ceño, y Rubén se va (UNO TERMINA… / DEJA EL BANCO SUDADO / …Y SE
VA). Laura señala el banco: «¿ALGO PARA LIMPIAR?». El spray salta dos veces (¡YO! ¡YO!). Laura lo coge, rocía el banco
(destellos azules), las gotas desaparecen y el banco brilla (¡POR FIN ME USAN!). Tarjeta CONSEJO con CUANDO TERMINES…,
LIMPIA LA MÁQUINA y PARA EL SIGUIENTE. La llamada pregunta «¿LA LIMPIAS SIEMPRE?» con el ejemplo «¡spray y toalla!».

**Novedad en el motor común** (`../comun/mitos/construir.mjs`): un bote que habla puede ser un spray con
`spray: true` (cabeza con gatillo en vez de la tapa); con `spray: "izq"` la boquilla mira a la izquierda.

```bash
VOZ=em_santa VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-113
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
