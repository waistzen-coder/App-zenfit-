# Vídeo viral 18 · POV: eres el shaker del flaco (el que nadie lava)

**Formato que copia:** «POV: eres…» con un objeto que habla y un diario por días (calendario que pasa hoja),
con un final que todo el mundo reconoce.

**Guion (20 s):** el shaker de Iron Fuel cuenta su semana: día 1 lo estrena con un batido de chocolate; día 2,
a la mochila sin lavar; día 3, sigue en la mochila; día 5 «empieza a tener vida propia» (olor verde); día 7 el
flaco abre la mochila… y se desmaya. «Lávame después de cada batido. Por favor.» Cierra con «etiqueta a quien no
lava el shaker». Sin declaraciones de salud.

Voz: shaker `em_alex` a 1,05 (`tools/voces.json`), «shaker» se pronuncia «chéiker» (`tools/pronuncia.json`).
Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-18
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
