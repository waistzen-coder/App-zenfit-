# Vídeo viral 24 · POV: eres el banco de press un lunes

**Formato que copia:** «POV: eres…» con un objeto que habla, sobre el meme del «lunes internacional de pecho»
(todo el mundo quiere el banco el lunes; el martes, nadie).

**Guion (22 s):** el banco de press (con cara: habla, parpadea y frunce el ceño) cuenta su lunes a las seis:
más cola que la carnicería (turno nº 47). El primero, «me quedan dos series», lleva cuarenta minutos; el segundo,
«¿voy contigo?»; la tercera le deja la mochila encima y se va. Martes: nadie, telarañas. Consejo: comparte el
banco y alterna series. Cierra con «¿qué día entrenas tú pecho? Comenta». Sin declaraciones de salud.

Voz: banco `em_alex` a 1,05. Gimnasio con `pared` y sin marcador; el banco es el objeto `banco` del motor
(`cejas` −1 triste … 1 enfadado, `mira` −1 … 1). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-24
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
