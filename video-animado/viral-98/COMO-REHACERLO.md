# Vídeo viral 98 · POV: eres la barra de dominadas (solo te usan de percha)

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el rodillo del 93): el objeto cuenta lo que le
hacen y cierra con un consejo y una pregunta.

**Guion (21,5 s):** «POV: eres la barra de dominadas del gym. Me pusieron aquí para que la gente se colgara… de mí.
Llega uno. ¡Allá vamos!… Y me cuelga la toalla. Luego, otra: la sudadera. Y otro… la mochila. Ya no soy una barra. Soy
un perchero. Consejo: tus cosas, a la taquilla… y la barra, para colgarte tú. ¿Qué es lo más raro que has visto
colgado? Comenta.» Sin promesas de salud.

Voz: `em_santa` a 0,95 (la barra); «gym» se lee «yim». Objeto nuevo del motor: `barravivo` (barra de dominadas con
la cara en la viga de arriba, misma cara y animación que el rodillo: boca con la voz, cejas, mirada y temblor). Props
nuevos: `toallaColgada`, `sudaderaColgada` y `mochilaColgada` (cuelgan de la barra; el origen es la barra). Rubén le
cuelga la toalla, Marta la sudadera y otro la mochila, cada prenda aparece en su palabra; luego se quedan charlando
alrededor (Marta con el móvil). En «taquilla» la ropa desaparece y Marta y el otro se van; en «colgarte» Rubén salta
y se cuelga con las rodillas dobladas (`patas`), y la barra tiembla de alegría. Cámara: primer plano de la cara, plano
general con la gente, plano medio de la barra con la ropa («Ya no soy una barra») y plano general para el consejo.
Píldoras POV: ERES LA BARRA, ME PUSIERON AQUÍ…, PARA COLGARSE DE MÍ, LLEGA UNO…, ME CUELGA LA TOALLA, OTRA: LA
SUDADERA, OTRO: LA MOCHILA, YA NO SOY UNA BARRA…, SOY UN PERCHERO, TUS COSAS, A LA TAQUILLA y LA BARRA, PARA COLGARTE
TÚ; la llamada pregunta «¿QUÉ HAS VISTO COLGADO?» con el ejemplo «¡una bolsa de la compra!». Motor común:
`../comun/mitos`.

```bash
VOZ=em_santa VEL=0.95 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-98
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
