# Vídeo viral 119 · Expectativa vs realidad: entrenar con un amigo

**Formato que copia:** «expectativa vs realidad» (como el 99, el 104, el 109 y el 114): dos expectativas, cada una con
su realidad, y un consejo. Tinte dorado en las expectativas y azul oscuro en las realidades.

**Guion (22,0 s):** «Expectativa vs realidad: entrenar con un amigo. Expectativa: nos motivamos el uno al otro… ¡y
choca esos cinco! Realidad: cuarenta minutos hablando… y una serie. Expectativa: vamos los dos, todos los días.
Realidad: «Tío, hoy no puedo»… y voy yo solo. Consejo: busca a alguien con tu mismo horario… y quedad a una hora fija.
¿Con quién entrenas tú? Etiquétalo.» Sin promesas de salud.

Voz: `em_santa` a 1,05 (Rubén, en off, como en el 114).

Rubén y su amigo (el flaco) en el gimnasio, cara a cara. Expectativa: hacen curl a la vez (NOS MOTIVAMOS…) y chocan los
cinco con brillo (¡CHOCA ESOS CINCO!). Realidad: hablan y hablan con las manos, con un bocadillo de charla (40 MINUTOS
HABLANDO…), y Rubén hace una sola repetición (…Y UNA SERIE). Expectativa: entran los dos juntos desde la calle con la
bolsa de IRON FUEL (LOS DOS… …TODOS LOS DÍAS). Realidad: Rubén, solo y con el móvil, recibe el mensaje «Tío, hoy no
puedo» (una tarjeta de mensaje) y se va a entrenar solo, con pena (…Y VOY YO SOLO). Tarjeta CONSEJO con BUSCA TU MISMO
HORARIO y QUEDAD A UNA HORA FIJA; al final vuelven a chocar los cinco. La llamada pregunta «¿CON QUIÉN ENTRENAS?» con el
ejemplo «@mi_compi». Motor común: `../comun/mitos`.

```bash
VOZ=em_santa VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-119
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
