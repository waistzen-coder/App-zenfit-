# Vídeo viral 74 · Tipos de gente del gym · Nº 15: el que da consejos sin que se los pidan

**Formato que copia:** «tipos de gente del gym» con narración de documental de naturaleza.

**Guion (25,9 s):** ver `_guiones/viral-74.txt`. Rubén se acerca a «su presa»: Laura, que entrena tranquila con su
mancuerna. «Eso lo estás haciendo mal.» Nadie le ha preguntado; ella asiente y sigue a lo suyo; él se marcha
satisfecho… y vuelve a los dos minutos. Consejo: si no te lo piden, no lo des; y si ves algo peligroso, avisa al
monitor. Sin declaraciones de salud.

Voces: `em_alex` a 0,92 (narrador) con `tools/pronuncia.json` ({"gym": "yim"}) y `em_santa` a 1,0 en la línea 3
(Rubén, `tools/voces.json`). Gimnasio (`pared` x 1900, ancho 2800); Laura hace curl con poses propias; Rubén
llega trotando, levanta el dedo con un megáfono delante, se va y vuelve; píldoras Nº 15: CONSEJOS GRATIS, SE
ACERCA…, SU PRESA, CONSEJO NO PEDIDO, PREGUNTAS: 0, SIGUE A LO SUYO, MISIÓN CUMPLIDA y VUELVE EN 2 MIN; tarjeta
de consejo con dos filas; la llamada propone «@consejos_gratis». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-74
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
