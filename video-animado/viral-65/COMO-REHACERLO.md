# Vídeo viral 65 · El Armario · capítulo 13: el whey y la vegetal hacen las paces

**Formato que copia:** microdrama por capítulos con «anteriormente…» (sigue al capítulo 12).

**Guion (19 s):** «Anteriormente, en El Armario: llegó la proteína vegetal. Hoy, el whey sigue sin hablarle. —Oye,
whey… ¿empezamos de cero? —¿Y si me quitas el sitio? —No vengo a quitarte nada: tú, el chocolate; yo, los batidos de
Laura. —Vale… ¿amigos? —¡Amigos! Por fin. ¿Qué debería pasar en el próximo capítulo? Comenta.» Sin promesas de salud.

Voces (`tools/voces.json`): la creatina narra con `ef_dora` a 1,05; la vegetal (líneas 3, 5 y 7) con `em_santa` a
1,05; el whey (líneas 4 y 6) con `em_alex` a 0,95; `tools/pronuncia.json`: whey → «güei». Los seis botes `botevivo`
del capítulo 12 en la encimera; planos alternos del whey, de la vegetal y de los dos; corazones y brillos sobre los dos
al decir «¡amigos!»; píldoras SIN HABLARSE, ¿EMPEZAMOS DE CERO?, ¿Y MI SITIO?, TÚ: EL CHOCOLATE, YO: LOS DE LAURA,
¿AMIGOS? y ¡POR FIN!. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-65
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
