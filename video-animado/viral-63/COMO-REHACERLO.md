# Vídeo viral 63 · Tipos de gente del gym · Nº 13: el que suelta las mancuernas desde arriba

**Formato que copia:** «tipos de gente del gym» con narración de documental de naturaleza.

**Guion (25 s):** «Tipos de gente del gym. Número trece: el que suelta las mancuernas desde arriba. Aquí lo vemos
terminar su última repetición… Y en lugar de bajarlas… las suelta. Retumba el suelo. Se cae una botella. Alguien
grita. Él, tranquilo: se mira en el espejo. Consejo: acompaña el peso hasta el suelo. El suelo, y tus vecinos de
máquina, te lo agradecerán. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voz: `em_alex` a 0,92; `tools/pronuncia.json`: gym → «yim». Gimnasio; Rubén hace press con la mancuerna (flexR ↔
bastonArriba) y la suelta: la mancuerna queda en el suelo, la cámara se sacude, Laura y el flaco tiemblan, al flaco
se le cae la botella (gota) y Laura grita (bocadillo ¡AAAH!); Rubén se mira con brillos. Tarjeta de consejo con dos
filas (ACOMPAÑA EL PESO, HASTA EL SUELO). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-63
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
