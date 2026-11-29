# Vídeo viral 26 · Tipos de gente del gym · Nº 5: el que grita en cada repetición

**Formato que copia:** «tipos de gente del gym» narrado como documental de naturaleza, con el contraste entre la
preparación épica y el resultado (una mancuerna de 5 kg, una repetición).

**Guion (21 s):** Rubén se prepara como para un récord… con una mancuerna de cinco kilos. «¡Vamos! ¡Vamos!
¡VAMOS!» (120 dB), todo el gimnasio se gira a mirar, y hace una repetición. Una. Consejo: motivarse está bien,
pero sin dejar sordo a nadie. Cierra con «¿conoces a alguno? Etiquétalo». Sin declaraciones de salud.

Voces: narrador `em_alex` a 0,92, Rubén `em_santa` a 1,2 (`tools/voces.json`). Gimnasio con `pared` y sin
marcador; la mancuerna es el prop `mancuerna`. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-26
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
