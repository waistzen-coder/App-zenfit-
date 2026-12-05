# Vídeo viral 91 · El Armario · cap. 18: el flaco los pilla de fiesta

**Formato que copia:** microdrama de objetos por capítulos, con «anteriormente» y una pregunta para el siguiente
(lo pidió la llamada del cap. 17: «¡que el flaco los pille!»).

**Guion (20,4 s):** «Anteriormente, en El Armario: fiesta de bienvenida… y el flaco casi nos pilla. Hoy, el flaco se
va al gym… y se deja la toalla. ¡Fiesta otra vez! El whey pincha… y el omega tres ya ni se esconde. Y entonces… se abre
la puerta. Nos ha pillado. Silencio… y el flaco… se pone a bailar. ¿Qué pasa en el capítulo diecinueve? Comenta.»
Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; «¡Fiesta otra vez!» es del pre-entreno (`em_santa` a 1,2) y «Nos ha
pillado» del whey (`em_alex` a 0,95), en `tools/voces.json`; «gym» se lee «yim» y «whey», «güei». Prop nuevo del motor:
`toallaDoblada` (toalla doblada para una encimera o un banco). Dos fiestas con las mismas luces que el cap. 17 (capas
de color que se alternan cada 0,36 s): la primera desde «fiesta» hasta «abre», cuando se apagan las luces, se corta la
música (curva de `musica`) y todos se quedan congelados y temblando; la segunda cuando el flaco deja la bolsa y baila
(postura `arriba`/`flex` a golpes y pequeños saltos). El omega baja al suelo en «otra» y baila bajo el foco. Los botes,
las luces y la toalla llevan `fondo: true` para pintarse detrás del flaco, que está delante de la encimera. Píldoras
ANTERIORMENTE…, FIESTA DE BIENVENIDA, ¡CASI NOS PILLA!, EL FLACO SE VA AL GYM, …Y SE DEJA LA TOALLA, ¡FIESTA OTRA VEZ!,
DJ WHEY, EL OMEGA 3, ¡YA NI SE ESCONDE!, SE ABRE LA PUERTA, NOS HA PILLADO, SILENCIO… y ¡SE PONE A BAILAR!; la llamada
pregunta «¿QUÉ PASA EN EL CAP. 19?» con el ejemplo «¡fiesta en el gym!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-91
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
