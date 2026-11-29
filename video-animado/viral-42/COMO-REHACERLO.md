# Vídeo viral 42 · El Armario · Capítulo 9: duelo de shakers

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», duelo con planos cortos de reality
y votación en comentarios. Sigue al capítulo 8.

**Capítulo 9 (22 s):** shaker nuevo («soy nuevo y brillo») contra shaker viejo («tengo experiencia… y olor»),
hasta que el flaco hace lo que nadie esperaba: ¡lava el shaker viejo! («¡vuelvo a oler a limpio!»). Ahora tiene
dos: uno en casa y otro en la mochila. Cierra con «¿cuál es tu shaker favorito? Comenta». Sin declaraciones de
salud.

Voces: creatina `ef_dora` 1,05, shaker nuevo `em_santa` 1,05, shaker viejo `em_alex` 1,05 (`tools/voces.json`);
«shaker» se lee «chéiker». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-42
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
