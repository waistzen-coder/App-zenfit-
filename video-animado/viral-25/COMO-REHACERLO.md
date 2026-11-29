# Vídeo viral 25 · El Armario · Capítulo 6: el pre-entreno solo en casa

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», cortes de reality, un giro final
y votación en comentarios. Resuelve el gancho del capítulo 5.

**Capítulo 6 (20 s):** de noche, el pre-entreno monta una fiesta (luces de colores y notas de música); el Whey se
despierta a las tres de la mañana, el multi avisa de que es mala idea… y el flaco vuelve antes de las
vacaciones: se enciende la luz, la creatina sale de la maleta («¿qué ha pasado aquí?») y el pre-entreno se hace
el dormido. Votación: ¿lo castigamos? Sin declaraciones de salud.

Voces: multi `em_alex` 1,12, pre-entreno `em_santa` 1,2, Whey `em_alex` 0,95, creatina `ef_dora` 1,05
(`tools/voces.json`). Las luces de discoteca son tres capas `oscuro` (negro, magenta y cian) que se encienden
por turnos. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-25
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
