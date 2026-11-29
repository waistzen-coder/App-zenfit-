# Vídeo viral 21 · Tipos de gente del gym · Nº 4: el que da consejos sin que se los pidan

**Formato que copia:** «tipos de gente del gym» narrado como documental de naturaleza, con un segundo
personaje que habla y el remate del reloj («diez minutos después…»).

**Guion (23 s):** Rubén acecha a su presa: Marta, con los cascos puestos, haciendo su serie en la polea.
«Bro, ¿te doy un consejo?» Nadie ha dicho que sí, pero él ya está explicando (bla, bla, bla…). Diez minutos
después, la serie sigue sin empezar y Marta se queda dormida. Consejo: si alguien lleva cascos, déjale
entrenar. Cierra con «¿conoces a alguno? Etiquétalo». Sin declaraciones de salud.

Voces: narrador `em_alex` a 0,92, Rubén `em_santa` a 1,05 (`tools/voces.json`). Gimnasio con `pared` y sin
marcador; Marta lleva cascos (`ropa: { marta: { cascos } }`). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-21
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
