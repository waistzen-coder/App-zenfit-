# Vídeo viral 48 · Tipos de gente del gym · Nº 10: el que canta con los cascos puestos

**Formato que copia:** «tipos de gente del gym» con narración de documental (serie con número).

**Guion (21 s):** Rubén hace su serie en la polea con los cascos puestos, convencido de que nadie le oye: primero
tararea bajito y luego suelta el estribillo a pleno pulmón; el resto del gimnasio se tapa los oídos y acaba
sabiéndose la canción. Consejo: si llevas cascos, canta por dentro. Cierra con «¿conoces a alguno? Etiquétalo».
Sin declaraciones de salud.

Voz: narrador `em_alex` a 0,92 (`tools/pronuncia.json`: gym → «yim»). Gimnasio con `pared` y `polea`, sin marcador;
cascos verdes de Rubén con `ropa`. Las notas musicales son `corazones` con el icono `music-notes`. Motor común:
`../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-48
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
