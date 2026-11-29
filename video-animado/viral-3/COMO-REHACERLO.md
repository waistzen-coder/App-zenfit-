# Vídeo viral 3 · La creatina responde: «¿Deja calvo?»

**Formato que copia:** responder a un comentario (la pegatina «Respuesta a @usuario» de TikTok) para
desmontar un mito. El mito de la calvicie es de los que más circulan sobre la creatina en redes.

**Historia (20 s):** el bote se ofende («¿Yo?»), explica de dónde sale el rumor con una tarjeta que crece
fila a fila, culpa a la genética… y entra el abuelo. Cierra pidiendo más preguntas en comentarios, que
son el material de los siguientes vídeos de la serie.

**Datos (comprobados):**
- 2009, jugadores de rugby (van der Merwe et al.): tras unas semanas de creatina subió la DHT; no se midió el pelo.
- 2025, ensayo aleatorizado de 12 semanas en hombres que entrenan fuerza (Journal of the International
  Society of Sports Nutrition): ni cambios en la DHT ni en el pelo frente a placebo.
- No se promete nada de la creatina: solo se aclara un mito.

Hecho con el motor común (`../comun/mitos`). Lo que pasa en cada palabra: `tools/episodio.mjs`.
Cómo suenan «2009», «2025» y «DHT»: `tools/pronuncia.json`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-3
```

Entrega: `video-FINAL.mp4` y `video-SIN-SUBTITULOS.mp4`. Sincronía y zonas seguras: `SINCRONIA.md`.

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
