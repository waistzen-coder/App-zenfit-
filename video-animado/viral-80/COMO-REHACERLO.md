# Vídeo viral 80 · Expectativa vs realidad: tu primera clase de spinning

**Formato que copia:** «expectativa vs realidad», narrado en primera persona, con un consejo al final.

**Guion (25,1 s):** «Expectativa vs realidad: tu primera clase de spinning. Expectativa: me pongo en primera fila… y pedaleo
al ritmo de la música. Realidad: a los cinco minutos… ya estoy buscando la toalla. Expectativa: me pongo de pie, como la
monitora, sin despeinarme. Realidad: de pie… diez segundos. Y vuelta al sillín. Consejo: ve a tu ritmo, ajusta bien el
sillín… y bebe agua. ¿Cuál es tu clase favorita? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 1,0 con `tools/pronuncia.json` ({"spinning": "espínin"}). Objeto nuevo del motor: `bici` (bici de
spinning con volante y bielas que giran con los pedales de quien la monta). Los personajes tienen opciones nuevas:
`bici` (dónde están los pedales), `pedal` (cuándo pedalea) y `cadencia` (lo rápido que pedalea); las piernas siguen los
pedales solas. El flaco va en el centro, Marta a su izquierda y Laura de monitora enfrente, de pie. Capa amarilla en
las expectativas y azul en las realidades; píldoras EXPECTATIVA VS REALIDAD, 1ª CLASE DE SPINNING, PRIMERA FILA,
AL RITMO, MINUTO 5, ¿Y MI TOALLA?, DE PIE, SIN DESPEINARME, 10 SEGUNDOS y VUELTA AL SILLÍN; tarjeta de consejo con
VE A TU RITMO, AJUSTA EL SILLÍN y BEBE AGUA; la llamada pregunta «¿TU CLASE FAVORITA?» con el ejemplo «¡yoga los
domingos!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-80
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
