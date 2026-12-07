# Vídeo viral 184 · Expectativa vs realidad: hacer el puente de glúteo

**Formato que copia:** «Expectativa vs realidad» (dos versiones de la misma escena, la bonita y la de verdad, con
corte y cambio de luz entre una y otra).

**Guion (25,2 s):** «Expectativa vs realidad: hacer el puente de glúteo. Expectativa: tumbada, pies en el suelo… subo
la cadera… y bajo. ¡Uno, dos, tres! Realidad: me tumbo… se está tan a gusto… que me quedo dormida. Expectativa: con
una pesa encima, como en el gym. Realidad: con la pesa… no subo ni un centímetro. Consejo: empieza sin peso… y aprieta
arriba un segundo, sin arquear la espalda. ¿Tú subes o te duermes? Comenta.» El consejo es solo de técnica: sin
promesas de salud.

Voz: `ef_dora` a 1,0 (Laura, que lo cuenta). «gym» se pronuncia «yim» (`tools/pronuncia.json`).

Laura tumbada en la esterilla, de lado, con los pies apoyados y los brazos a lo largo del cuerpo. La EXPECTATIVA va
con luz dorada y brillos: sube la cadera (puente), baja, y tres repeticiones en «¡uno, dos, tres!». La REALIDAD va con
luz azul y oscura: se tumba, sonríe («…QUÉ A GUSTO…») y se queda dormida, con zzz y una luna. Segunda vuelta con una
mancuerna sobre la cadera: en la expectativa sube con ella; en la realidad la pesa la aplasta, suda y «…¡NI UN
CENTÍMETRO!». Consejo en tarjeta (EMPIEZA SIN PESO · APRIETA ARRIBA 1 s · SIN ARQUEAR LA ESPALDA), con Laura haciendo
puentes lentos. Llamada: «¿SUBES O TE DUERMES?» con el ejemplo «¡me duermo seguro!».

Tumbada: `y` = 2004 (la pelvis sobre la esterilla) y `lean` −80; en el puente, `y` − 100 y `lean` −110. Los pies se
quedan clavados en el suelo con `remo` y `rema`.

```bash
VOZ=ef_dora VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-184
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
