# Vídeo viral 78 · Tipos de gente del gym · Nº 16: el que se pone justo delante de tu espejo

**Formato que copia:** «tipos de gente del gym» narrado como documental de naturaleza, con un consejo de convivencia.

**Guion (26,8 s):** «Tipos de gente del gym, número dieciséis: el que se pone justo delante de tu espejo. Aquí vemos a alguien
haciendo elevaciones, mirándose la técnica. Y de repente, el ejemplar se coloca… justo en medio. Con todo el gimnasio
libre, elige este metro cuadrado. El espejo y ella se miran. Nadie dice nada. Consejo: deja un metro de espacio y no
tapes el espejo de quien está entrenando. ¿Conoces a alguno? Etiquétalo.» Sin promesas de salud.

Voz: `em_alex` a 0,92, tono de documental, con `tools/pronuncia.json` ({"gym": "yim"}). Laura hace elevaciones frontales
(posturas propias BAJA y SUBE) delante del espejo que habla; el del gym entra andando, se planta justo delante y saca
músculo. El espejo lleva `fondo: true` (opción nueva del motor: un objeto marcado así se pinta detrás de los
personajes). Píldoras TIPOS DE GENTE DEL GYM, Nº 16: TAPA-ESPEJOS, MIRA SU TÉCNICA, ¡JUSTO EN MEDIO!, GIMNASIO: LIBRE,
ELIGE ESTE 1 M² y SILENCIO…; tarjeta de consejo con DEJA 1 METRO DE ESPACIO y NO TAPES SU ESPEJO; la llamada pregunta
«¿CONOCES A ALGUNO?» con el ejemplo «@el_del_espejo». Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-78
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
