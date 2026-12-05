# Vídeo viral 96 · Tipos de gente del gym · Nº 20: el que pone su música sin cascos

**Formato que copia:** «tipos de gente del gym» con narración de documental y un consejo al final (como el 92).

**Guion (22,5 s):** «Tipos de gente del gym, número veinte: el que pone su música sin cascos. Observen al ejemplar.
Saca el móvil… y le da al play. Todo el gimnasio escucha su lista. Si él entrena pierna… todos entrenan pierna. —¡Esta
canción es un temazo! Consejo: trae tus cascos… y deja que cada uno elija su música. ¿Conoces a alguno? Etiquétalo.» Sin
promesas de salud.

Voces: narrador `em_alex` a 0,92 («gym» se lee «yim»); el ejemplar `em_santa` a 1,05 (línea 5, en `tools/voces.json`).
El ejemplar es Rubén (cinta amarilla): saca el móvil, le da al play y salen notas musicales por todo el gimnasio; Marta
deja el curl y Laura deja de estirar para mirarle raro. Cuando él hace sentadillas (una cada 0,465 s), ellas se unen al
mismo ritmo en «todos»; luego él baila con el móvil en alto y ellas cruzan los brazos. Píldoras TIPOS DE GENTE DEL GYM,
Nº 20: SIN CASCOS, SACA EL MÓVIL, TODO EL GYM LO ESCUCHA, SI ÉL HACE PIERNA…, TODOS HACEN PIERNA y SU CANCIÓN FAVORITA;
tarjeta de consejo con TRAE TUS CASCOS y CADA UNO SU MÚSICA; la llamada pregunta «¿CONOCES A ALGUNO?» con el ejemplo
«@el_del_altavoz». El Nº 10 era el que canta con los cascos puestos; este es el que no los trae. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-96
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
