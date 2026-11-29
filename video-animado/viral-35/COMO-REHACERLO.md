# Vídeo viral 35 · El Armario · Capítulo 8: en la bolsa venía… un shaker nuevo

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», cortes de reality y votación (resuelve el gancho del cap. 7).

**Guion (22 s):** de la bolsa sale un shaker nuevo, recién lavado; todos se giran hacia el shaker viejo (el del vídeo 18): «¿me vais a cambiar por ese?»; el Whey: «tío… hueles a día siete». Consejo: lávalo después de cada batido. Votación: ¿equipo shaker nuevo o viejo?

Voces: creatina `ef_dora` 1,05, shaker nuevo `em_santa` 1,05, shaker viejo `em_alex` 1,05, Whey `em_alex` 0,95 (`tools/voces.json`); «shaker» se lee «chéiker». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-35
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
