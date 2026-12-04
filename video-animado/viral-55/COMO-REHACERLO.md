# Vídeo viral 55 · El Armario · capítulo 11: el whey se pone celoso

**Formato que copia:** microdrama por capítulos con «anteriormente…» (sigue al capítulo 10).

**Guion (20 s):** tres días seguidos con la creatina y el whey está celoso («¿y yo qué?»). Pero el flaco vuelve del
gimnasio y coge el whey: batido de chocolate («¡me ha elegido a mí!»). La creatina lo resume: aquí no hay
favoritos, cada uno tiene su momento. Cierra con «¿y tú? ¿Con quién te quedas? Comenta». Sin promesas de salud.

Voces: la creatina (narra) con `ef_dora` a 1,05; el whey (líneas 3 y 5) con `em_alex` a 0,95 (`tools/voces.json`);
`tools/pronuncia.json`: whey → «güei». Cinco botes `botevivo` en la encimera; los que no hablan llevan
`habla: CALLA`. El flaco entra trotando con la `bolsa` y luego sostiene el `batido`. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-55
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
