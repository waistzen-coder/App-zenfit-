# Vídeo viral 50 · Expectativa vs realidad: entrenar en casa

**Formato que copia:** «expectativa vs realidad» con narrador (cortes en seco entre las dos versiones).

**Guion (18 s):** expectativa: rutina completa en casa, sin distracciones / realidad: el sofá te llama.
Expectativa: 45 minutos de entreno / realidad: cinco minutos… y a mirar el móvil. Consejo: pon una alarma y deja el
móvil en otra habitación. Cierra con «¿te ha pasado? Comenta». Sin declaraciones de salud.

Voz: narrador `em_alex` a 1,0. Cocina con filtro dorado (`oscuro` amarillo) en las expectativas; el sofá es el icono
`couch` que tiembla; el cronómetro de «cinco minutos» es el objeto `reloj`. Las series de curls usan el ayudante
`curls` (poses `flexR`/`reposo`). Sin marcador. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-50
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
