# Vídeo viral 126 · Tipos de gente del gym · Nº 26: el que carga la barra a tope… y baja dos centímetros

**Formato que copia:** «tipos de gente del gym» con narración de documental (como el 116 y el 121).

**Guion (23,0 s):** «Tipos de gente del gym, número veintiséis: el que carga la barra a tope… y baja dos centímetros.
Observen al ejemplar. Un disco… otro disco… y otro más. Respira hondo, se concentra… y baja… dos centímetros. ¿Eso es
una sentadilla? ¡Es una sentadilla corta! Consejo: quita peso… y baja hasta donde controles. ¿Conoces a alguno?
Etiquétalo.» Sin promesas de salud: solo el consejo de técnica. No nombra marcas.

Voces: narrador `em_alex` a 0,92; Laura (línea 4) `ef_dora` a 1,05; el ejemplar (línea 5) `em_santa` a 1,1
(`tools/voces.json`).

En el gimnasio. Presentación: el ejemplar con la barra cargada a tope (seis discos, la barra doblada), temblando, y
al «baja dos centímetros» flexiona apenas las rodillas (TIPOS DE GENTE DEL GYM → Nº 26: EL DE LOS 2 CM). Al
«Observen» la barra está vacía y se carga disco a disco (UN DISCO… → OTRO DISCO… → …¡Y OTRO MÁS!), con el ruido del
metal; con el último, la barra se dobla, él empieza a temblar y a sudar. Plano corto: RESPIRA HONDO… → SE
CONCENTRA… → …Y BAJA… → ¡2 CENTÍMETROS! (baja casi nada, con una regla al lado, y vuelve a subir orgulloso). Llega
Laura: «¿ESO ES UNA SENTADILLA?» → «¡SENTADILLA CORTA!». Tarjeta CONSEJO con QUITA PESO (le quedan dos discos y deja
de temblar) y BAJA CON CONTROL (baja despacio hasta abajo y sube). La llamada pregunta «¿CONOCES A ALGUNO?» con el
ejemplo «@el_de_los_2cm».

Sin cambios en el motor común: la barra (`barra`, con `discos` y `flex`) y `agacha` ya existían.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-126
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
