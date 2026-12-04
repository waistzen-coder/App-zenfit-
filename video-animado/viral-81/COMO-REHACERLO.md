# Vídeo viral 81 · El Armario · capítulo 16: ¿amigas o rivales?

**Formato que copia:** serie de objetos con capítulos («Anteriormente, en…»), con la llamada que pide qué pasa en el
siguiente capítulo. Sigue lo que pidieron en el capítulo 15: «¡que se hagan amigas!».

**Guion (22,4 s):** «Anteriormente, en El Armario: llegó una creatina de repuesto. Hoy… frente a frente. Oye… ¿tú
cuántos gramos das? Tres al día. ¿Y tú? ¡También tres! Pues sois iguales. Entonces… ¿no eres mi rival? ¡Qué va!
Cuando tú te acabes, sigo yo. Trato hecho: amigas. Así el flaco no se salta ni un día. ¿Qué pasa en el capítulo
diecisiete? Comenta.» Solo dice la cantidad (3 g al día); sin promesas de salud.

Voces: `ef_dora` a 1,05 para la narradora y la creatina de siempre; `tools/voces.json` pone las frases 3, 5 y 8 a la
creatina nueva (`em_santa` 1,1) y la 6 al whey (`em_alex` 0,95). Para que no se confundan, el bote nuevo lleva
debajo «REPUESTO» en naranja. Botes en la encimera de la cocina, de izquierda a derecha: omega 3, creatina, creatina de
repuesto, pre-entreno, whey (con gafas, en jarras) y vegetal. Píldoras ANTERIORMENTE…, ¿AMIGAS O RIVALES?,
¿CUÁNTOS GRAMOS?, 3 G AL DÍA, ¡TAMBIÉN 3 G!, IGUALES, ¿NO ERES MI RIVAL?, ¡QUÉ VA!, LUEGO VOY YO, ¡AMIGAS! y
CADA DÍA; la llamada pregunta «¿QUÉ PASA EN EL CAP. 17?» con el ejemplo «¡fiesta en el armario!». Motor común:
`../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-81
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
