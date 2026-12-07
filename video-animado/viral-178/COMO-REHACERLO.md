# Vídeo viral 178 · POV: eres la máquina de remo (todos tiran solo con los brazos)

**Formato que copia:** «POV: eres el objeto del gym que habla» (como el 153, la bici de spinning, y el 173, el cajón
de saltos), con el objeto como narrador.

**Guion (24,0 s):** «POV: eres la máquina de remo. Se sienta uno… piernas quietas… y a tirar solo con los brazos.
Uno, dos, uno, dos… —¡Esta máquina no va! ¡Que no estoy rota! ¡Usa las piernas! Luego viene otra: empuja con las
piernas… se echa atrás… y tira con los brazos. ¡Eso es remar! Consejo: primero piernas, luego espalda… y al final,
brazos. ¿Tú remas con las piernas o solo con los brazos? Comenta.» El consejo es solo de técnica: sin promesas de
salud.

Voces: `ef_dora` a 1,05 (la máquina) y `em_santa` a 1,1 en la línea 3 (Rubén: «¡Esta máquina no va!»).

Objeto nuevo en el motor común: `removiva` (`comun/mitos/construir.mjs` y `serie.js`), la máquina de remo con su
raíl, el asiento, el reposapiés y la cara en el volante (260 por delante del reposapiés). El asiento va debajo de la
cadera de `quien` mientras rema; la cadena sale del volante hasta el puño, que va entre las manos en los tramos
`tira` (y al cogerlo o soltarlo va y vuelve del gancho en 0,2 s).

Novedad en el muñeco (`comun/mitos/_rig.js`): `remo: [x, y]` y `rema: [[desde, hasta]]`. En esos tramos las dos
piernas resuelven muslo y rodilla para que los pies lleguen al reposapiés: con la cadera cerca, rodillas al pecho;
lejos, piernas estiradas. Sentado: `y = suelo + 54`, pies en `[x, suelo − 150]`, cadera entre `x − 228` (piernas
estiradas) y `x − 112` (rodillas al pecho).

Plano corto de la máquina (POV: LA MÁQUINA DE REMO). Rubén: SE SIENTA UNO… → PIERNAS QUIETAS… → …¡Y SOLO BRAZOS! →
UNO, DOS, UNO, DOS… (siete tirones solo con los brazos, con las piernas estiradas). Plano corto de Rubén: «¡ESTA
MÁQUINA NO VA!» (suelta el puño). Plano corto de la máquina, enfadada: ¡NO ESTOY ROTA! → ¡USA LAS PIERNAS!. Laura:
VIENE OTRA… → 1 · ¡PIERNAS! → 2 · ¡ESPALDA ATRÁS! → 3 · ¡BRAZOS! (una remada lenta, cada fase en su palabra) →
¡ESO ES REMAR! y luego remadas seguidas de 1,6 s hasta el final. Consejo en tarjeta (1 · PRIMERO, PIERNAS · 2 ·
LUEGO, ESPALDA · 3 · AL FINAL, BRAZOS). Llamada: «¿PIERNAS O BRAZOS?» con el ejemplo «¡yo, solo brazos!».

Ropa: pantalones claros (Rubén azul, Laura lila) para que las piernas se vean bien sobre el suelo oscuro.

El `check` de HyperFrames da un error de contraste (1,32:1) en el texto «GYM»: es el neón de la fachada, que en los
planos del consejo y de la llamada queda tapado por la pared del interior y por la tarjeta (el mismo falso positivo
del 173). El resto de comprobaciones, sin errores.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-178
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
