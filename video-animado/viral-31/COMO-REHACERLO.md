# Vídeo viral 31 · El Armario · Capítulo 7: el castigo del pre-entreno

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», confesionario de reality y gancho
final para comentar. Resuelve la votación del capítulo 6.

**Capítulo 7 (21 s):** el armario vota y el castigo es una noche en el confesionario: «querido diario: aquí no hay
música, ni luces, ni fiesta»; el Whey: «ya se le pasará»; el pre: «¿alguien tiene un altavoz?». Gancho: el flaco
vuelve de la tienda con una bolsa… ¿quién viene dentro? Sin declaraciones de salud.

Voces: creatina `ef_dora` 1,05, pre-entreno `em_santa` 1,2, Whey `em_alex` 0,95 (`tools/voces.json`).
Confesionario en x 8300 (como en el capítulo 1). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-31
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
