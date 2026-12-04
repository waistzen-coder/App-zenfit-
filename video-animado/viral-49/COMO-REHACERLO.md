# Vídeo viral 49 · Soy la botella de agua del flaco

**Formato que copia:** «POV: eres un objeto» contado por el propio objeto (la botella habla en primera persona).

**Guion (18 s):** la botella cuenta su semana: el lunes el flaco la llena, la mira y la deja en la encimera; el
martes, lo mismo; en el gimnasio bebe del grifo con la mano, y ella sigue llena desde el lunes (con telaraña).
Consejo: prepara la mochila la noche antes, con la botella dentro. Cierra con «¿tú también te la olvidas? Comenta».
Sin declaraciones de salud.

Voz: `em_santa` a 1,0. La línea empieza por «Soy…» (no «POV»), para que la voz no lo deletree. La botella es un
`botevivo` con diseño `AGUA` (azul, «1 LITRO»); la telaraña es el objeto `telarana`; las gotas del grifo son
`gotas` más el icono `drop` en la mano. Cocina y gimnasio (`pared`), sin marcador. Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-49
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
