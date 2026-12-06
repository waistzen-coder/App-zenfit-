# Vídeo viral 139 · Expectativa vs realidad: entrenar en el parque

**Formato que copia:** expectativa/realidad en primera persona (como el de la primera dominada o el del boxeo), con
tinte dorado en las expectativas y azul oscuro en las realidades.

**Guion (23,1 s):** «Expectativa vs realidad: entrenar en el parque. Expectativa: sale el sol… y entreno al aire libre,
tan a gusto. Realidad: hace un frío que pela… y las barras están mojadas. Expectativa: hago dominadas… y todo el parque
me mira. Realidad: el único que me mira… es una paloma. Consejo: abrígate bien… y calienta antes de empezar. ¿Tú entrenas
en el parque? Comenta.» Sin promesas de salud. No nombra marcas.

Voz: `em_alex` a 1,0 (el flaco).

En un parque de noche, junto a una barra de dominadas. EXPECTATIVA VS REALIDAD → ENTRENAR EN EL PARQUE. SALE EL SOL… (se
estira, sale un sol) → ENTRENO AL AIRE LIBRE (saltos de tijera) → ¡TAN A GUSTO! (brillos). HACE UN FRÍO QUE PELA
(tiembla con los brazos cruzados, copos de nieve). ¡LAS BARRAS, MOJADAS! (de cerca: salta a la barra, gotean… y resbala
hasta el suelo). HAGO DOMINADAS… (una serie limpia) → ¡TODOS ME MIRAN! (Rubén y Laura dejan el móvil, boquiabiertos, con
corazones). EL ÚNICO QUE ME MIRA… (colgado, ya no sube) → …¡ES UNA PALOMA! (posada en la barra). La tarjeta del consejo:
ABRÍGATE BIEN / CALIENTA ANTES DE EMPEZAR. La llamada pregunta «¿ENTRENAS EN EL PARQUE?» con el ejemplo «¡con guantes!».

**Novedad en el motor común** (`../comun/mitos/construir.mjs` y `serie.js`):

- `parque`: decorado de un parque de noche a la izquierda de la tienda (ponlo con `fondo: true`): césped, setos,
  árboles y un banco. `x0`/`x1` = de dónde a dónde; `arboles` = `[x, …]`; `banco` = x del banco (`null`, sin banco).
  El suelo sigue siendo la acera (1800).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-139
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
