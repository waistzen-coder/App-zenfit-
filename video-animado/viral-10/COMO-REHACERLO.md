# Vídeo viral 10 · El gimnasio el 2 de enero vs el 19 de enero

**Formato que copia:** los memes de enero (el gimnasio lleno por los propósitos de año nuevo y vacío a las
pocas semanas), que vuelven cada año. **Publicar a principios de enero** (y repetir hacia el 19).

**Historia (17 s):** el 2 de enero el gimnasio de la serie está a reventar con todos los personajes (cola
para la cinta, para la máquina y para la foto); el 19 de enero solo quedan el flaco, su creatina y el de la
polea, que sigue con el móvil. Mensaje: el secreto no es empezar fuerte, es no parar. Cierra con
«¿cuánto aguantaste tú? Comenta».

Motor común: `../comun/mitos` (cortes de cámara, personajes que desaparecen con `oculto`, `pared`, marcador
de semanas que pasa de la 1 a la 3).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-10
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
