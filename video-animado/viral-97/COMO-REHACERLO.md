# Vídeo viral 97 · El Armario · cap. 19: el flaco se apunta a la fiesta

**Formato que copia:** microdrama de objetos por capítulos, con «anteriormente» y una pregunta para el siguiente
(lo pidió la llamada del cap. 18: «¿qué pasa en el capítulo diecinueve?»).

**Guion (20,1 s):** «Anteriormente, en El Armario: el flaco nos pilló de fiesta… y se puso a bailar. Hoy, el flaco
vuelve del gym… con un altavoz. ¿Fiesta oficial? ¡Fiesta oficial! Pero primero, lo de siempre: sus tres gramos de
creatina, en el batido. Y ahora sí… ¡que suene la música! Y entonces… llaman a la puerta. ¿Quién será? Comenta.»
Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; «¿Fiesta oficial?» es del pre-entreno (`em_santa` a 1,2) y «¡Fiesta
oficial!» del flaco (`em_alex` a 1,0), en `tools/voces.json`; «gym» se lee «yim». Prop nuevo del motor: `altavoz`
(altavoz portátil con asa). El flaco entra con el altavoz en la mano (postura `bolsa`), lo levanta en «¡Fiesta
oficial!» y en «pero» lo deja en el suelo; en «batido» sostiene el batido. La fiesta usa las mismas luces que los
caps. 17 y 18 (capas de color que se alternan cada 0,36 s), con bola de discoteca y notas sobre la creatina, desde
«suene» hasta «llaman»: entonces se apagan las luces, se corta la música (curva de `musica`), suena el timbre dos veces
(`campanilla`) y todos se quedan congelados mirando a la derecha. Los botes y el altavoz llevan `fondo: true` para
pintarse detrás del flaco. Píldoras ANTERIORMENTE…, ¡NOS PILLÓ DE FIESTA!, VUELVE DEL GYM…, ¿FIESTA OFICIAL?, ¡FIESTA
OFICIAL!, PERO PRIMERO…, SUS 3 g DIARIOS, EN EL BATIDO, ¡QUE SUENE LA MÚSICA! y ¡LLAMAN A LA PUERTA!; «…y se puso a
bailar» y «…con un altavoz» duran muy poco para una píldora y salen como iconos (notas y altavoz) en su palabra. La
llamada pregunta «¿QUIÉN SERÁ?» con el ejemplo «¡la vecina, seguro!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-97
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
