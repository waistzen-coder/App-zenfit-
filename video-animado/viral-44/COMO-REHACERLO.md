# Vídeo viral 44 · POV: eres el espejo del gimnasio

**Formato que copia:** «POV: eres…» con un objeto que habla (el espejo, con cara) y desfile de tipos de gente.

**Guion (17 s):** el espejo lo ha visto todo: el que se hace cuarenta fotos entre serie y serie, el que se mira el
bíceps en cada repetición y el que lo usa para peinarse y se va sin entrenar. Consejo: mírame para corregir la
técnica; para lo demás, tengo cola. Cierra con «¿cuál de ellos eres tú? Comenta». Sin declaraciones de salud.

Voz: espejo `em_alex` a 1,1. Gimnasio con `pared` y sin marcador; el espejo es el objeto `espejo` del motor (misma
cara y animación que el `banco`: `cejas` y `mira`). Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.1 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-44
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
