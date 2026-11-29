# Vídeo viral 17 · El Armario · Capítulo 4: llega el multivitamínico

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», un personaje nuevo que entra
y final abierto pidiendo votos en comentarios.

**Capítulo 4 (24 s):** el omega 3 ya está abierto; llega el multivitamínico («tengo de la A a la zinc»), el
sabelotodo del armario, que explica que es para cuando no llegas con la comida… pero que no sustituye una dieta
variada (la advertencia obligatoria de los complementos alimenticios). Gancho: el flaco se va de vacaciones.
¿A quién se lleva en la maleta? Vota en comentarios (se resuelve en el capítulo 5).

Voces: creatina `ef_dora`, omega 3 `em_santa` 0,9, multivitamínico `em_alex` 1,12, Whey `em_alex` 0,95,
pre-entreno `em_santa` 1,2 (`tools/voces.json`). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-17
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
