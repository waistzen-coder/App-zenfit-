# Vídeo viral 128 · POV: eres la comba del gym (todos se enredan contigo)

**Formato que copia:** «POV: eres…» con un objeto del gym que habla (como el 108, el 113, el 118 y el 123).

**Guion (19,6 s):** «POV: eres la comba del gym. Llevo meses colgada… esperando a que alguien salte conmigo. Por fin
viene uno. Me coge… da un salto… y se enreda. ¡Que no es culpa mía! Me deja en el suelo, hecha un lío… y se va a la
cinta. Consejo: ajusta la comba a tu altura… y empieza con saltos bajitos. ¿Te has enredado alguna vez? Comenta.» Sin
promesas de salud: solo el consejo de técnica. No nombra marcas.

Voz: la comba, `ef_dora` a 1,1.

En el gimnasio. La comba está enrollada en su gancho de la pared, con cara (POV: ERES LA COMBA), y le salen telarañas
(MESES COLGADA… → ESPERANDO A ALGUIEN…). Llega Rubén (¡POR FIN VIENE UNO!), la coge (ME COGE…), da un salto (UN
SALTO…) y la cuerda se le queda en los pies (…¡Y SE ENREDA!). Plano de la comba hecha un lío a sus pies, enfadada:
«¡Que no es culpa mía!». ME DEJA EN EL SUELO… → …HECHA UN LÍO → …¡Y SE VA A LA CINTA! (Rubén se va y ella se queda
mirándolo). Tarjeta CONSEJO con COMBA A TU ALTURA y SALTOS BAJITOS. La llamada pregunta «¿TE HAS ENREDADO?» con el
ejemplo «¡al segundo salto!».

**Novedad en el motor común** (`../comun/mitos`): la comba que habla, `combaviva` (`construir.mjs`, y registrada con
los demás objetos con cara en `serie.js`). Tiene dos formas: `forma: "colgada"` (por defecto: enrollada en su gancho;
`y` = el gancho) y `forma: "lio"` (enredada en el suelo; `y` = el suelo). Usa la misma cara que el rodillo y la toalla
(`cejas`, `mira`, `habla`, `xk`/`yk`/`rot`/`temblor`).

```bash
VOZ=ef_dora VEL=1.1 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-128
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
