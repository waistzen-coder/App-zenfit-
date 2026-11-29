# Vídeo viral 30 · Tipos de gente del gym · Nº 6: el que pregunta si te queda mucho

**Formato que copia:** «tipos de gente del gym» narrado como documental de naturaleza, con un segundo personaje
que habla y el contador de vueltas.

**Guion (22 s):** el compañero da vueltas alrededor de Laura, que hace su serie en la polea: «¿te queda mucho?»
(acaba de empezar: repetición 1 de 12), «¿y ahora?», tercera vuelta en treinta segundos. Consejo: pregunta una
vez y, mientras, haz otra cosa. Cierra con «¿conoces a alguno? Etiquétalo». Sin declaraciones de salud.

Voces: narrador `em_alex` a 0,92, el compañero `em_santa` a 1,05/1,1 (`tools/voces.json`). Gimnasio con `pared`
y sin marcador. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-30
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
