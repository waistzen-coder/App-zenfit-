# Vídeo viral 64 · POV: eres el whey del flaco (te echa en todo)

**Formato que copia:** «POV: eres…» con el objeto que habla y un diario de la semana.

**Guion (19 s):** «POV: eres el whey del flaco. Lunes: me echa en el batido. Normal. Martes: en las tortitas.
Miércoles: en el yogur. Jueves: en el café. Viernes: me mira… y saca una pizza. Recuerda: la proteína en polvo
complementa, no sustituye una dieta variada. ¿Y tú dónde la echas? Comenta.» Sin promesas de salud.

Voz: `em_alex` a 0,95; `tools/pronuncia.json`: whey → «güei». Cocina; el bote de whey de chocolate con gafas cambia
de cara cada día (feliz → sorpresa → seria → enfadada y temblando → triste); el flaco lleva en la mano el batido, la
tarta, el bol, la taza y, el viernes, la pizza; una píldora por día (LUNES: BATIDO…). Tarjeta RECUERDA con tres
filas (COMPLEMENTA, NO SUSTITUYE, UNA DIETA VARIADA). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.95 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-64
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
