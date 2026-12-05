# Vídeo viral 130 · La creatina responde: «¿Y con zumo?»

**Formato que copia:** «La creatina responde» a un comentario (como el 120 y el 125). La pregunta es la que ponía de
ejemplo la llamada del 125.

**Guion (16,9 s):** «¿Y con zumo? ¡Pues claro! Un vaso de zumo, mi cacito de tres gramos… lo remueves… y te lo bebes.
¿Y si lo dejo preparado para mañana? Eh… mejor no. Prepáralo… y bébetelo en el momento. Lo que cuenta: tres gramos
cada día… con agua, leche o zumo. ¿Otra duda? Comenta.» Sin promesas de salud: solo cómo tomarla (3 g al día) y que
se prepare en el momento. No nombra marcas.

Voces: la creatina, `ef_dora` a 1,05; Rubén (línea 3), `em_santa` a 1,1.

En la encimera de la cocina. El comentario «¿Y con zumo?» → ¡PUES CLARO!. Aparece un vaso de zumo de naranja (UN VASO
DE ZUMO…), el cacito encima (+ MI CACITO DE 3 g), las flechas de remover (LO REMUEVES…) y un visto (…¡Y TE LO
BEBES!). Entra Rubén señalando el vaso, con un calendario y una luna encima: ¿Y SI LO DEJO PARA MAÑANA?. Primer plano
de la creatina: EH… → ¡MEJOR NO!. PREPÁRALO… (vuelve el cacito) → …Y BÉBETELO EN EL MOMENTO (Rubén coge el vaso y se
lo lleva a la boca, con un cronómetro). Tarjeta LO QUE CUENTA con 3 g CADA DÍA y CON AGUA, LECHE O ZUMO. La llamada
pregunta «¿OTRA DUDA?» con el ejemplo «¿y si se me olvida?» (el tema del vídeo 135).

**Novedad en el motor común** (`../comun/mitos/construir.mjs`): el prop `vasoZumo` (el mismo vaso que `vasoLeche`,
naranja y con una rodaja en el borde). Sirve suelto (`x`, `y`, `s`) o en la mano de un personaje (`quien`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-130
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
