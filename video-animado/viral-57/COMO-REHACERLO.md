# Vídeo viral 57 · La creatina responde: «¿Me la puedo llevar de viaje?»

**Formato que copia:** respuesta a un comentario («Respuesta a @usuario»), con el bote que habla.

**Guion (15 s):** sí: mete tus dosis en un bote pequeño o en sobres, para no romper la rutina: 3 g cada día, por
ejemplo con el desayuno del hotel. Eso sí… mete también la ropa. Cierra con «¿otra duda? Comenta». Solo la
cantidad de la declaración autorizada de la UE (3 g/día); sin promesas de salud.

Voz: la creatina con `ef_dora` a 1,05. Cocina con la creatina (`botevivo`) en la encimera y el flaco con la `taza`
del desayuno; `prop` libre `maleta` (x 6450, y 1500, s 1,2) que aparece en «viaje»; tarjeta «¿DE VIAJE?» con cuatro
filas; píldora «¿Y LA ROPA?». La palabra clave «Eso» evita «sí», que se confunde con «si». Motor común:
`../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-57
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
