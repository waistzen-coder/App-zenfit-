# Vídeo viral 104 · Expectativa vs realidad: ir al gym en hora punta

**Formato que copia:** «expectativa vs realidad» (como el 84, el 89, el 94 y el 99), con el tinte dorado para la
expectativa y el azul oscuro para la realidad.

**Guion (22,8 s):** «Expectativa vs realidad: ir al gym a las siete de la tarde. Expectativa: el gym vacío… todas las
máquinas para mí. Realidad: hay cola… y alguien en cada máquina. Expectativa: entreno en cuarenta minutos. Realidad:
hora y media… y la mitad, esperando. Consejo: si puedes, ve en horas tranquilas… y lleva un plan con alternativas. ¿A
qué hora entrenas tú? Comenta.» Sin promesas de salud.

Voz: el flaco narra con `em_alex` a 1,0; «gym» se lee «yim». El flaco entra andando al gym vacío y abre los brazos con
brillos; en las realidades aparece la gente (clave `oculto` de los actores): Rubén en la polea, el ejemplar haciendo curl
y una cola (la vecina, el compañero con el móvil y Marta) con el flaco al final, de brazos cruzados o mirando el móvil.
En la segunda expectativa hace curl tan a gusto con un cronómetro al lado. Píldoras EXPECTATIVA VS REALIDAD, A LAS 7 DE
LA TARDE, EL GYM VACÍO + TODAS PARA MÍ, HAY COLA… + ALGUIEN EN CADA MÁQUINA, ENTRENO EN 40 MIN y HORA Y MEDIA… + LA
MITAD, ESPERANDO (las dobles se apilan para que cada una dure más); tarjeta CONSEJO con VE EN HORAS TRANQUILAS y UN PLAN
CON ALTERNATIVAS. La llamada pregunta «¿A QUÉ HORA ENTRENAS?» con el ejemplo «¡a las 6 de la mañana!». Motor común:
`../comun/mitos`.

La comprobación de contraste avisa (aviso, no error) del cartel «GYM» en 21,53 s: está tapado por la tarjeta de la
llamada (comprobado en el fotograma).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-104
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
