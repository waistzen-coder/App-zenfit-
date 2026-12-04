# Vídeo viral 82 · POV: eres la esterilla del flaco

**Formato que copia:** «POV: eres un objeto» (el objeto habla y cuenta lo que le pasa), con un consejo al final.

**Guion (21,6 s):** «POV: eres la esterilla del flaco. Me compró en enero… con muchísima ilusión. Desde entonces:
enrollada, en un rincón. Un año viéndole hacer scroll… de vídeos de abdominales. Hoy me ha mirado. ¡Me ha cogido!
¡Por fin! …Solo me ha cambiado de sitio. Consejo: deja la esterilla a la vista, y empieza con cinco minutos al día.
¿Te ha pasado? Comenta.» Sin promesas de salud.

Voz: `ef_dora` a 1,0 con `tools/pronuncia.json` ({"scroll": "escrol"}). Objeto nuevo del motor: `esterilla`
(esterilla enrollada, de pie, con cara: habla, mira, levanta las cejas, tiembla y se mueve con `xk`, `yk` y `rot`).
Todo pasa en la cocina; el recuerdo de enero va con una capa amarilla. El flaco la mira, la coge (pose COGE), se la
lleva (pose LLEVA)… y la deja en otro rincón. Píldoras POV: ERES LA ESTERILLA, ENERO, ¡QUÉ ILUSIÓN!, ENROLLADA,
EN UN RINCÓN, 365 DÍAS, SCROLL…, VÍDEOS DE ABDOMINALES, ¡ME HA MIRADO!, ¡POR FIN! y CAMBIO DE RINCÓN; tarjeta de
consejo con DÉJALA A LA VISTA y 5 MINUTOS AL DÍA; la llamada pregunta «¿TE HA PASADO?» con el ejemplo «¡la mía sigue
enrollada!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-82
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
