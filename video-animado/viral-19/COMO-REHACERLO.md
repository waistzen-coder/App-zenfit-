# Vídeo viral 19 · El día de pierna (el flaco se lo salta… otra vez)

**Formato que copia:** el meme clásico del gimnasio «skip leg day»: semana día a día y resultado exagerado
(arriba un armario, abajo dos palillos).

**Guion (19,5 s):** lunes pecho, martes brazos, miércoles pecho otra vez; jueves, día de pierna… y al flaco de
repente le duele la rodilla; viernes hace frío, sábado está cansado. Resultado: el torso crece y las piernas se
quedan igual. «No te saltes el día de pierna.» Cierra con «etiqueta a quien se lo salta». Sin declaraciones de
salud (el cuerpo es una caricatura del meme).

Voz: narrador `em_alex` a 1,0. Gimnasio con `pared` y sin marcador. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-19
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
