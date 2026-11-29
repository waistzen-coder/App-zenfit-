# Vídeo viral 37 · La creatina responde: «¿Puedo mezclarla con la proteína?»

**Formato que copia:** responder a un comentario con un vídeo, con el Whey de invitado y ficha.

**Guion (16 s):** sí: en el mismo batido, 3 g de creatina y tu proteína; el Whey: «somos el dúo perfecto»; no se anulan («ni nos peleamos… bueno, a veces»). Eso sí: bébelo al momento, que disuelta se estropea. Cierra con «¿otra duda? Comenta». Sin promesas.

Voces: creatina `ef_dora` 1,05, Whey `em_alex` 0,95 (`tools/voces.json`). Cocina. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-37
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
