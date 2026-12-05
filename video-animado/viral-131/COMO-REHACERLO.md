# Vídeo viral 131 · Tipos de gente del gym · Nº 27: el que entrena en chanclas

**Formato que copia:** «Tipos de gente del gym» con narración de documental (como el 121 y el 126). El tema de la
cola era «el que nunca entrena pierna», pero eso ya salió en el vídeo 19, así que se cambió por este.

**Guion (21,4 s):** «Tipos de gente del gym, número veintisiete: el que entrena en chanclas. Observen al ejemplar.
Entra en la sala… chap, chap, chap. Coge la comba, empieza a saltar… y la chancla sale volando. ¿Esto es tuyo? ¡Son
mis chanclas de la suerte! Consejo: entrena con zapatillas cerradas… y bien atadas. ¿Conoces a alguno? Etiquétalo.»
Sin promesas de salud: solo el consejo del calzado. No nombra marcas.

Voces: el narrador, `em_alex` a 0,92; Laura (línea 4), `ef_dora` a 1,05; el ejemplar (línea 5), `em_santa` a 1,1.

En el gimnasio. Presentación del ejemplar (camiseta azul, chanclas naranjas): TIPOS DE GENTE DEL GYM → Nº 27: EL DE
LAS CHANCLAS, y primer plano de las chanclas con una señal de aviso. OBSERVEN AL EJEMPLAR: la sala vacía; entra
andando desde la izquierda (CHAP, CHAP, CHAP…, con un golpe en cada «chap»). COGE LA COMBA… → EMPIEZA A SALTAR… (tres
saltos con la cuerda pasando por debajo) → ¡LA CHANCLA SALE VOLANDO! (la chancla sale del pie dando vueltas, cae al
suelo y ese pie se queda descalzo). Llega Laura y señala la chancla del suelo: «¿ESTO ES TUYO?». Él, orgulloso, con un
trébol: ¡MIS CHANCLAS DE LA SUERTE!. Tarjeta CONSEJO con ZAPATILLAS CERRADAS e Y BIEN ATADAS. La llamada pregunta
«¿CONOCES A ALGUNO?» con el ejemplo «@el_de_las_chanclas».

**Novedades en el motor común** (`../comun/mitos`):

- Chanclas en la ropa de un personaje: `ropa: { gym: { chanclas: "#F59E0B" } }` dibuja el pie descalzo sobre una
  suela fina con tira (`construir.mjs`). Con `descalzoL` / `descalzoR` en el actor (rangos de tiempo) se quita la
  chancla de ese pie (`serie.js`).
- El prop `chancla` (una chancla suelta, de lado).
- Los props sueltos (sin `quien`) se pueden mover: `xk`, `yk` (desplazamiento sobre `x`, `y`) y `rot` (en grados),
  con fotogramas clave como los de los personajes.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-131
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
