# Vídeo viral 93 · POV: eres el rodillo de espuma del gym

**Formato que copia:** «POV: eres el objeto» (como la esterilla del 82): el objeto habla en primera persona y acaba
con un consejo.

**Guion (20,6 s):** «POV: eres el rodillo de espuma del gym. Todos me miran… nadie me usa. Uno se acerca. ¡Por fin!
…Me aparta con el pie. Le estorbaba. Otra se sienta encima… a mirar el móvil. Y yo aquí, esperando mi momento.
Consejo: si no sabes usarlo, pide que te enseñen… y empieza suave. ¿Lo has usado alguna vez? Comenta.» Sin promesas de
salud.

Voz: `em_santa` a 1,0 para todo (el rodillo). El rodillo es un objeto nuevo del motor (`rodillo` en
`../comun/mitos/construir.mjs`): un cilindro azul de espuma tumbado en el suelo, con bultos, tapa en el extremo y la misma
cara que la esterilla (boca con la voz, parpadeo, cejas y mirada); se mueve con `xk` / `yk` / `rot` / `temblor`.
Laura y Rubén lo miran (cruzados y señalando) y se van; el chico de la cinta verde (`gym`) se acerca, el rodillo tiembla de
ilusión y él lo aparta con el pie (sale deslizándose 430 px a la izquierda con un saltito) y se pone a hacer curl donde
estaba. Marta llega y se sienta en la punta del rodillo (sentadilla `agacha` 1) a mirar el móvil, dejando la cara del
rodillo a la vista. Píldoras POV: ERES EL RODILLO, TODOS ME MIRAN, NADIE ME USA, ¡POR FIN!, ¡ME APARTA!, LE ESTORBABA,
¿DE ASIENTO?, A MIRAR EL MÓVIL y ESPERANDO…; tarjeta de consejo con ¿NO SABES USARLO?, PIDE QUE TE ENSEÑEN y EMPIEZA
SUAVE; la llamada pregunta «¿LO HAS USADO?» con el ejemplo «¡yo solo de asiento!». Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-93
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
