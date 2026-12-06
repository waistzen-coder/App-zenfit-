# Vídeo viral 143 · POV: eres el reloj de la pared del gym (en la cinta, cada minuto dura una hora)

**Formato que copia:** objeto que habla en primera persona (como la pesa rusa del 138 o el disco del 133).

**Guion (18,6 s):** «POV: eres el reloj de la pared del gym. Él se sube a la cinta… y me mira. Un minuto. Me vuelve a mirar…
treinta segundos. Y otra vez… ¡diez segundos! —¿Este reloj está roto? —¡No estoy roto! Es que no paras de mirarme.
Truco: pon tu música… y deja de mirarme. ¿Te pasa también? Comenta.» Sin promesas de salud. No nombra marcas.

Voces: `em_alex` a 1,0 (el reloj) y `em_santa` a 1,1 en la línea 4 (el flaco).

Plano y contraplano: el reloj en la pared y el flaco trotando en la cinta. POV: ERES EL RELOJ… → …DE LA PARED DEL GYM.
SE SUBE A LA CINTA… → …Y ME MIRA → 1 MINUTO (la aguja roja da una vuelta). ME VUELVE A MIRAR… (suda) → 30 SEGUNDOS
(media vuelta) → Y OTRA VEZ… → ¡10 SEGUNDOS! (apenas se mueve). «¿ESTÁ ROTO?» (lo señala) → ¡NO ESTOY ROTO! (el reloj
tiembla, enfadado) → ¡NO PARAS DE MIRARME!. TRUCO: PON TU MÚSICA… (notas musicales; el flaco sonríe) → …Y DEJA DE
MIRARME (las agujas vuelan: media hora en un momento). La llamada pregunta «¿TE PASA TAMBIÉN?» con el ejemplo «¡a mí en
la bici!».

**Novedad en el motor común** (`../comun/mitos/serie.js` y `construir.mjs`): `relojpared`, un reloj de pared que habla
(boca con la voz, ojos, cejas, mirada y temblor, como los otros objetos con cara). Sus agujas giran con `minutos` (claves
en minutos desde `hora` en punto) y `segundos` (claves en segundos; sin claves, la roja avanza a saltitos con el vídeo).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-143
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
