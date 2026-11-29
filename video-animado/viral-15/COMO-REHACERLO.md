# Vídeo viral 15 · Tipos de gente del gym · Nº 3: el que lo graba todo

**Formato que copia:** «tipos de gente del gym» narrado como documental de naturaleza, con pastillas que
cuentan (3 ángulos, 2 tomas, 1 filtro) y final «¿conoces a alguno? Etiquétalo».

**Guion (19,5 s):** el narrador presenta al que lo graba todo montando su trípode en mitad del gimnasio; una
serie le lleva tres ángulos, dos tomas y un filtro; si pasas por delante, flash: sales en su vídeo. Consejo:
graba lo que quieras, pero sin cortar el paso. Sin declaraciones de salud.

Voz: narrador `em_alex` a 0,92. Gimnasio con `pared` (tapa la fachada) y sin marcador. Motor común:
`../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-15
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
