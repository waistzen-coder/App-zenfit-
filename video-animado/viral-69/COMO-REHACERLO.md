# Vídeo viral 69 · POV: eres la cinta de correr del gym

**Formato que copia:** «objeto que habla» en POV: la cinta de correr cuenta lo que ve.

**Guion (22,7 s):** «POV: eres la cinta de correr del gym. Me compraron para correr… y la gente viene a andar
mirando el móvil. Este lleva cuarenta minutos viendo vídeos, a dos kilómetros por hora. Esta se agarra a mis barras
como si fuera una montaña rusa. Y este corre a tope… cinco minutos, y se va. Consejo: si andas, suelta las barras y
mira al frente. ¿Y tú, qué tipo eres? Comenta.» Sin declaraciones de salud.

Voz: `em_alex` a 1,0 con `tools/pronuncia.json` ({"gym": "yim"}). Gimnasio (`pared` x 1900, ancho 2800) con una
cinta en x 3000; los tres se turnan en la cinta con `oculto`: el flaco andando con el móvil (píldoras 40 MINUTOS y
A 2 KM/H), Marta agarrada a las barras con los dos brazos y temblando (pose propia `AGARRA`, ¡MONTAÑA RUSA!) y Rubén
corriendo a tope y bajándose (¡A TOPE!, 5 MINUTOS, …Y SE VA); en el consejo el flaco vuelve a la cinta andando bien,
sin móvil y mirando al frente; la llamada propone «¡el del móvil!». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-69
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
