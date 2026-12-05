# Vídeo viral 115 · La creatina responde: «¿En polvo o en cápsulas?»

**Formato que copia:** «la creatina responde» (como el 90, el 95, el 100, el 105 y el 110): el bote que habla contesta
un comentario. La pregunta es la que ponía de ejemplo la llamada del 110.

**Guion (19,4 s):** «¿En polvo o en cápsulas? Te lo explico rápido. Lo que cuenta no es la forma… son los gramos. En
polvo: un cacito, lo mezclas… y listo. En cápsulas: cómodas para llevar… pero mira cuántas hacen falta para llegar a
tres gramos. Tres gramos al día: más rendimiento en esfuerzos cortos e intensos. ¿Otra duda? Comenta.» La única
declaración de salud es la autorizada en la UE para la creatina (3 g al día, rendimiento en esfuerzos cortos e
intensos); nada más. No compara precios ni marcas.

Voz: `ef_dora` a 1,05 (la creatina). Escena en la cocina con Laura. El comentario «¿En polvo o en cápsulas?» abre el
vídeo; luego NO ES LA FORMA… y …SON LOS GRAMOS, y el bote salta. En polvo: Laura coge un cacito y después agita su
batido, con brillos (EN POLVO + 1 CACITO, MEZCLAS… ¡Y LISTO!). En cápsulas: Laura lleva la bolsa de IRON FUEL (EN
CÁPSULAS + CÓMODAS PARA LLEVAR) y, palabra a palabra, van saliendo seis cápsulas en fila encima del bote (¿CUÁNTAS HACEN
FALTA… + …PARA LLEGAR A 3 g?). Tarjeta RECUERDA con 3 g AL DÍA y MÁS RENDIMIENTO EN ESFUERZOS CORTOS E INTENSOS,
mientras Laura levanta su batido. La llamada pregunta «¿OTRA DUDA?» con el ejemplo «¿con agua o con leche?» (la próxima
pregunta de la serie). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-115
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
