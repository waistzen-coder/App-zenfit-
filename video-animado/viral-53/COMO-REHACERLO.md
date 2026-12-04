# Vídeo viral 53 · Tipos de gente del gym · Nº 11: el que lo estrena todo el primer día

**Formato que copia:** «tipos de gente del gym» con narración de documental (serie con número).

**Guion (23 s):** el novato llega con guantes, cinturón y cascos nuevos… y la etiqueta de las zapatillas todavía
puesta; tarda veinte minutos en prepararse para una serie de diez. Consejo: no hace falta tenerlo todo el primer día,
lo que cuenta es volver mañana. Cierra con «¿conoces a alguno? Etiquétalo». Sin declaraciones de salud.

Voz: narrador `em_alex` a 0,92 (`tools/pronuncia.json`: gym → «yim»). Gimnasio con `pared` y `polea`, sin marcador.
El novato es el personaje `comp` (gafas) con cascos verdes (`ropa`); los guantes son el icono `hand-palm` pegado a
cada mano; la etiqueta es el icono `tag` junto a la zapatilla (plano de los pies a ×2,4); el cronómetro de los veinte
minutos es el objeto `reloj`. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-53
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
