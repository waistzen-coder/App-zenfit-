# Vídeo viral 72 · POV: eres el regalo de Navidad del flaco

**Formato que copia:** «objeto que habla» en versión de temporada: el bote de creatina, envuelto como regalo,
cuenta en primera persona sus días debajo del árbol hasta que el flaco lo abre.

**Guion (20,5 s):** «POV: eres el regalo de Navidad del flaco. Llevo tres días debajo del árbol, y cada mañana me
agita. Primero pensó que eran calcetines… luego, unas zapatillas. Hoy por fin me abre… ¡y soy su bote de creatina!
¿Y esto cuándo me lo tomo? Cuando quieras: lo que cuenta es tomar tres gramos, cada día. ¿Y a ti, qué te gustaría
encontrar? Comenta.» Consejo de uso, sin promesas de salud.

Voces: `ef_dora` a 1,05 (el bote) y `em_alex` a 1,0 en la línea 5 (el flaco, `tools/voces.json`). Cocina con
árbol de Navidad de decorado; el regalo rojo «PARA: EL FLACO» se agita cada mañana; bocadillos de calcetín y
zapatilla; al abrirlo salta el confeti y aparece el bote de creatina; píldoras POV: ERES EL REGALO, 3 DÍAS
ESPERANDO, ¡SORPRESA!, ¿CUÁNDO?, CUANDO QUIERAS y 3 G, CADA DÍA; la llamada pregunta «¿QUÉ QUIERES ENCONTRAR?»
con el ejemplo «¡un shaker nuevo!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-72
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
