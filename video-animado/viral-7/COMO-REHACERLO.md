# Vídeo viral 7 · La creatina responde: «¿Es un esteroide?»

**Formato que copia:** responder a un comentario (pegatina «Respuesta a @usuario») para desmontar un mito.

**Historia (19 s):** el bote se ofende y explica qué es de verdad con una tarjeta que crece fila a fila.
Cierra pidiendo más preguntas en comentarios.

**Datos (comprobados):**
- El cuerpo fabrica creatina (alrededor de 1 g al día) a partir de aminoácidos; está en la carne y el pescado.
- No es una hormona y no está en la lista de sustancias prohibidas de la Agencia Mundial Antidopaje.
- Declaración autorizada en la UE: con 3 g al día, mejora el rendimiento en series sucesivas de ejercicios
  cortos y de alta intensidad. No se promete nada más.

Motor común: `../comun/mitos`. Coreografía: `tools/episodio.mjs`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-7
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
