# Vídeo viral 58 · Tipos de gente del gym · Nº 12: el que viene a charlar

**Formato que copia:** «tipos de gente del gym» con narración de documental (sigue al Nº 11).

**Guion (22 s):** lleva cuarenta minutos en el gimnasio… y cero series. Saluda a todos, cuenta su fin de semana… y
se apoya en tu máquina. Cuando por fin coge una mancuerna… se acuerda de otra historia («¿te he contado lo del
sábado?»). Consejo: charla entre series, no en lugar de las series. Cierra con «¿conoces a alguno? Etiquétalo».
Sin declaraciones de salud.

Voz: narrador `em_alex` a 0,92; `tools/pronuncia.json`: gym → «yim». Gimnasio (`pared` x 2700 w 2000, `polea` x 4000)
con el charlatán (personaje `gym`), Laura y el flaco haciendo series en la polea. El charlatán cruza y se apoya en
el poste de la máquina (`lean` 14); burbujas `chat-teardrop-dots` mientras cuenta su finde; `mancuerna` y
`bocadillo` «¿TE HE CONTADO LO DEL SÁBADO?»; tarjeta CONSEJO con dos filas. Todas las poses llevan fotograma de
espera antes de cambiar. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-58
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
