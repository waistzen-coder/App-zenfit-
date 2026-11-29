# Vídeo viral 13 · Tipos de gente del gym · Nº 2: el que no recoge los discos

**Formato que copia:** «tipos de gente del gimnasio» narrado como documental de naturaleza.

**Historia (22 s):** Rubén termina su serie con orgullo y se marcha dejando la barra cargada y los discos por
el suelo; Marta tiene que quitar cien kilos antes de empezar. Consejo: lo que cargas, lo descargas. Cierra
con «¿conoces a alguno? Etiquétalo».

Narrador: `em_alex` a 0,92. Motor común: `../comun/mitos` (`barraRack` con discos que se quitan uno a uno,
`discosSuelo`, `pared`).

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-13
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
