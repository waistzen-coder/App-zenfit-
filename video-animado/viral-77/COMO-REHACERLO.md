# Vídeo viral 77 · POV: eres la última mancuerna de 10 kg del gym

**Formato que copia:** «POV: eres un objeto» (el objeto habla y sufre lo que le pasa), con un consejo de convivencia en el gym.

**Guion (23,5 s):** «POV: eres la última mancuerna de diez kilos del gym. Las demás están ocupadas… y de repente, llegan dos
a la vez. ¡La he visto yo primero! ¡Pero yo la necesito para mi serie! Y yo, en medio… tirando de un lado y del otro.
Al final, me usan por turnos: serie tú, serie yo. Consejo: si el material es compartido, alterna series y devuélvelo a
su sitio. ¿Te ha pasado? Comenta.» Sin promesas de salud.

Voces: `em_santa` a 1,0 para la mancuerna; `tools/voces.json` pone la frase 3 a Laura (`ef_dora` 1,05) y la 4 a Rubén
(`em_alex` 1,0); `tools/pronuncia.json` ({"gym": "yim"}). Objeto nuevo del motor: `mancuernavivo` (mancuerna hexagonal
con cara en el disco de delante, que habla, mira, tiembla y se mueve con `xk`, `yk`, `rotK` y `temblorK`). Marta y el
compañero hacen curl al fondo con las otras mancuernas; Laura y Rubén llegan a la vez y tiran cada uno de un lado
(pose propia TIRA). Píldoras POV: LA ÚLTIMA DE 10 KG, LAS DEMÁS: OCUPADAS, ¡2 A LA VEZ!, ¡YO PRIMERO!, ¡PARA MI SERIE!,
TIRA Y AFLOJA y POR TURNOS; tarjeta de consejo con ALTERNA SERIES y DEVUÉLVELO A SU SITIO; la llamada pregunta
«¿TE HA PASADO?» con el ejemplo «¡todos los lunes!». Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-77
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
