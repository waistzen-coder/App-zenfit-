# Vídeo viral 70 · El Armario · capítulo 14: se pierde el cacito

**Formato que copia:** microdrama por capítulos entre los botes de la balda (sigue al cap. 13; el tema lo propuso
la llamada de ese capítulo).

**Guion (20,1 s):** «Anteriormente, en El Armario: el whey y la vegetal hicieron las paces. Hoy… alguien ha
perdido algo. —¡Mi cacito! ¡No está! ¿Quién ha sido? —A mí no me mires: yo tengo el mío. —¿Y tú, creatina?
—Whey… ¿has mirado en el fondo del bote? —…Estaba ahí. Como siempre. Clásico. ¿Qué debería pasar en el próximo
capítulo? Comenta.» Sin promesas de salud.

Voces: la creatina con `ef_dora` a 1,05; el whey con `em_alex` a 0,95 y la vegetal con `em_santa` a 1,05
(`tools/voces.json`), y `tools/pronuncia.json` ({"whey": "güei"}). Cocina con los seis botes del cap. 13; el whey
tiembla y acusa a todos; el cacito verde de la vegetal y el de chocolate del whey salen encima de su bote (el motor
admite ahora `cacitos` con `bote:`); píldoras ANTERIORMENTE…, SE HA PERDIDO…, ¿MI CACITO?, ¡A MÍ NO!, ¿EN EL FONDO?
y ¡CLÁSICO!; la llamada propone «¡que llegue un bote nuevo!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-70
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
