# Vídeo viral 92 · Tipos de gente del gym · Nº 19: el que calienta tanto que no le da tiempo a entrenar

**Formato que copia:** «tipos de gente del gym» con narración de documental y un consejo al final.

**Guion (25,5 s):** «Tipos de gente del gym, número diecinueve: el que calienta… y calienta… y calienta. Observen al
ejemplar. Primero, estiramientos. Luego, rotaciones de brazos. Más rotaciones. Veinte minutos después… sigue
calentando. Cuarenta minutos después… se va a casa. —¡Uf, qué buen entreno! Consejo: calienta unos minutos, sube poco a
poco… y a tu rutina. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voces: narrador `em_alex` a 0,92 («gym» se lee «yim»); el ejemplar `em_santa` a 1,05 (línea 6, en
`tools/voces.json`). El ejemplar es el chico de la cinta verde (`gym`): estiramientos laterales (`lean` ±14), círculos
de brazos (posturas `arriba` → `manos` → `reposo` → `manos` cada 0,2 s) y saltos de tijera; un reloj a su lado marca el
tiempo (00:00 → 20:00 a 200 s por segundo, y luego 40:00 fijo). Se va con la bolsa, se gira y hace bíceps con la bolsa
en la mano mientras Marta, que ha estado haciendo curl todo el rato, cruza los brazos y le mira raro. Píldoras TIPOS DE
GENTE DEL GYM, Nº 19: EL QUE CALIENTA (con tres llamas, una por cada «calienta»), ESTIRAMIENTOS, ROTACIONES DE BRAZOS,
MÁS ROTACIONES, 20 MIN DESPUÉS, SIGUE CALENTANDO, 40 MIN DESPUÉS, SE VA A CASA y ¿QUÉ ENTRENO?; tarjeta de consejo con
CALIENTA UNOS MINUTOS, SUBE POCO A POCO e Y A TU RUTINA; la llamada pregunta «¿CONOCES A ALGUNO?» con el ejemplo
«@el_que_calienta». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-92
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
