# Vídeo viral 2 · «Bicep heart»

**Formato que copia:** la tendencia #BicepHeart de noviembre de 2026 (flexionar un brazo y hacer un
corazón con la otra mano; decenas de miles de vídeos en una semana, también con mascotas).

**Historia (12 s):** el flaco hace el bicep heart; el bote lo intenta con sus bracitos y no llega («brazos
de T-rex»). Entrena 30 días (saltos y calendario), le crecen los brazos y lo consigue: corazones y
«etiqueta a tu compi». No promete nada de la creatina: el cambio es por entrenar todos los días.

Está hecho con el mismo motor que «Mitos del gimnasio» y el vídeo viral 1 (`../comun/mitos`).
Lo que pasa en cada palabra: `tools/episodio.mjs`. Cómo suenan «bicep heart» y «gym»: `tools/pronuncia.json`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-2
```

Entrega: `video-FINAL.mp4` y `video-SIN-SUBTITULOS.mp4`. Sincronía y zonas seguras: `SINCRONIA.md`.
Publicar cuanto antes: estas tendencias duran 2–3 semanas.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
