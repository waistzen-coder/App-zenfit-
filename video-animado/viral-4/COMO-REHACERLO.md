# Vídeo viral 4 · La creatina responde: «¿Daña los riñones?»

**Formato que copia:** responder a un comentario (pegatina «Respuesta a @usuario») para aclarar un mito
de salud que circula mucho en redes.

**Historia (21 s):** el bote responde; la tarjeta de los estudios crece fila a fila mientras el flaco se
asusta con su análisis («creatinina alta») y se tranquiliza. Cierra pidiendo más dudas en comentarios.

**Datos (comprobados):**
- La creatina se convierte en creatinina; por eso puede subir un poco en un análisis sin que haya daño.
- En adultos sanos, los ensayos no ven daño en el riñón (filtrado sin cambios): metaanálisis de 2019 y de
  2025 y revisión de 2023 en *Nutrients*.
- Si te vas a hacer un análisis, avisa a tu médico; con problemas de riñón, pregunta antes de tomarla.
- No promete nada de la creatina.

Motor común: `../comun/mitos`. Coreografía: `tools/episodio.mjs`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-4
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
