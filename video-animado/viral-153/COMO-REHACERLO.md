# Vídeo viral 153 · POV: eres la bici de spinning

**Formato que copia:** los POV de objetos del gimnasio que hablan (el banco, la mancuerna, la polea…), ahora con la
bici de spinning.

**Guion (21,7 s):** «POV: eres la bici de spinning. Se sube uno, me pone la resistencia a tope… ¡venga, campeón! Dos
pedaladas… y me la baja al mínimo. Y así toda la clase. Luego viene otra: resistencia en medio… y pedalea sin parar.
¡Por fin alguien que me entiende! Consejo: elige una resistencia que puedas mantener… y súbela poco a poco. ¿Tú la
subes o la bajas? Comenta.» Sin promesas de salud: el consejo es solo de técnica.

Voz: `ef_dora` a 1,05 (la bici narra todo el vídeo).

POV: LA BICI DE SPINNING (la bici sola, con cara en el volante) → SE SUBE UNO… (sube el del gimnasio) → ¡RESISTENCIA
A TOPE! (la perilla roja gira al máximo, el panel se pone rojo, la bici aprieta la cara) → «¡VENGA, CAMPEÓN!» → DOS
PEDALADAS… → …¡Y AL MÍNIMO! (la perilla vuelve a cero, el panel a verde) → ¡Y ASÍ TODA LA CLASE! (sube y baja sin
parar). LUEGO VIENE OTRA… (Laura) → RESISTENCIA EN MEDIO… (panel ámbar) → …¡Y SIN PARAR! (pedaleo constante) → ¡POR
FIN ALGUIEN…! → «¡…QUE ME ENTIENDE!» (corazones). Tarjeta CONSEJO: UNA QUE PUEDAS MANTENER / SÚBELA POCO A POCO. La
llamada: «¿LA SUBES O LA BAJAS?» con el ejemplo «¡la subo… un poquito!».

La bici es el objeto nuevo `biciviva` del motor común (`comun/mitos/construir.mjs` y `comun/mitos/serie.js`): la
misma bici de siempre con cara en el protector del volante, un panel con la barra de resistencia y una perilla roja.
Se le dice quién la monta (`quien`, para que bielas y rueda giren con su pedaleo) y la resistencia por momentos
(`resist`, de 0 a 1: la perilla gira y la barra crece y cambia de verde a ámbar y a rojo). Lleva además `habla`,
`cejas`, `mira` y `temblor`, como los demás objetos con cara.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-153
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
