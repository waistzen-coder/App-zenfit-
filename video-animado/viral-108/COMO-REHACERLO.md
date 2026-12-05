# Vídeo viral 108 · POV: eres la mancuerna de 20 kg (nadie te devuelve a tu sitio)

**Formato que copia:** «objeto que habla» en POV (como el 103, la mancuerna de 2 kg). Aquí habla la de 20 kg, que
lleva tres días tirada en el suelo.

**Guion (22 s):** «POV: eres la mancuerna de veinte kilos del gym. Mi sitio es ese hueco del estante… pero llevo tres
días en el suelo. Me usan, me sueltan… y se van. —¿Alguien ha visto la de veinte?— ¡Aquí abajo! ¡En el suelo! Y por
fin… me coge, y me devuelve a mi sitio. ¡En casa! Consejo: cuando termines, devuelve el material a su sitio. ¿Tú lo
devuelves siempre? Comenta.» Sin promesas de salud.

Voces: la mancuerna con `em_santa` a 1,05; la pregunta de Laura (línea 4) con `ef_dora` a 1,05 (`tools/voces.json`);
«gym» se pronuncia «yim» (`tools/pronuncia.json`).

Plano corto de la mancuerna en el suelo (POV: LA DE 20 KG); corte al estante con el hueco vacío de la balda de arriba
y una flecha (MI SITIO); vuelta al suelo con telaraña (3 DÍAS EN EL SUELO). Rubén la levanta, la suelta con un golpe y
se va (ME USAN, ME SUELTAN… / …Y SE VAN). Laura, junto al estante: «¿ALGUIEN HA VISTO LA DE 20?». La mancuerna salta
(¡AQUÍ ABAJO!), Laura llega trotando, la coge con las dos manos, la lleva al estante y la deja en su hueco justo en
«mi sitio»; brillos y ¡EN CASA! con Laura levantando los brazos. Tarjeta CONSEJO: CUANDO TERMINES… / DEVUÉLVELO A SU
SITIO. La llamada pregunta «¿LO DEVUELVES SIEMPRE?» con el ejemplo «¡siempre a su sitio!».

El estante es un objeto nuevo del motor común, `mancuernero` (`../comun/mitos/construir.mjs`): dos baldas con las
mancuernas que se le pasen en `filas` (`null` deja el hueco vacío), con la misma forma y escala que `mancuernavivo`
para que la que habla encaje en su hueco. Toda la escena está entre x 2800 y 4500, dentro del interior del gimnasio
(el estante ocupa 2800–3770 y la mancuerna está en el suelo en x 4080). Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-108
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
