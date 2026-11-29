# Vídeo viral 12 · La creatina responde: «¿Solo para hombres?» (con Marta)

**Formato que copia:** responder a un comentario. El contenido sobre creatina crece sobre todo entre mujeres.

**Historia (20 s):** la creatina se indigna, explica que la dosis y lo que hace son iguales (con 3 g al día,
más rendimiento en esfuerzos cortos e intensos, la declaración autorizada en la UE), Marta se imagina enorme
(bocadillo de pensamiento) y se aclara que eso cuesta años de entreno, no un cacito. «Cada vez más chicas me
toman». Sin más promesas.

Motor común: `../comun/mitos`. Coreografía: `tools/episodio.mjs`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-12
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
