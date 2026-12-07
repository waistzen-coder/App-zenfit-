# Vídeo viral 187 · El Armario · cap. 37: ¡concurso de talentos!

**Formato que copia:** «El Armario» (microdrama de los botes de la cocina), como el 177 y el 182. Lo pidió la llamada
del cap. 36 (ejemplo «¡concurso de talentos!»).

**Guion (17,1 s):** «Anteriormente, en El Armario: ¡noche de pelis! Hoy: ¡concurso de talentos! Primero, el whey… ¡una
voltereta! —¡Me toca! ¡Bailo más rápido que nadie! …y se marea. —¿Y tú qué sabes hacer? —Yo… estar aquí todos los
días. Tres gramos, sin fallar. ¿Quién gana el concurso? Comenta.» Sin promesas de salud: solo la cantidad de la
declaración autorizada (3 g al día).

Voces: `ef_dora` a 1,05 (la creatina de siempre, que narra), `em_santa` a 1,2 en la línea 3 (el pre-entreno) y
`em_alex` a 1,15 en la línea 5 (la creatina nueva), como en el 177 y el 182. «whey» se pronuncia «güei»
(`tools/pronuncia.json`).

Los cinco botes en la encimera, a oscuras y con la tableta, como al final del cap. 36: ANTERIORMENTE… → …¡NOCHE DE
PELIS!. HOY: ¡CONCURSO DE TALENTOS!: se encienden las luces (clic) y aparece un trofeo en la balda. Plano del whey:
PRIMERO, EL WHEY… → …¡UNA VOLTERETA! (salta y da una vuelta entera en el aire, con `rot` y `centroGiro`; aterriza
con una estrella y los demás aplauden). Plano del pre-entreno: «¡ME TOCA!» → «¡BAILO MÁS RÁPIDO!» (se balancea de lado
a lado a toda velocidad, con notas) → …Y SE MAREA (se tambalea despacio, tiembla, con una espiral encima). Plano de
todos: la nueva, señalando a la creatina: «¿Y TÚ QUÉ SABES HACER?». La creatina: «ESTAR AQUÍ…» → …TODOS LOS DÍAS
(con un calendario) → 3 g, SIN FALLAR. Llamada: «¿QUIÉN GANA?» con el ejemplo «¡el whey y su voltereta!».

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-187
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
