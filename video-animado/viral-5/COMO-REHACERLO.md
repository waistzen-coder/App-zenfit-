# Vídeo viral 5 · El Armario · Capítulo 1: llega la proteína

**Formato que copia:** las microseries de objetos que hablan con historia por capítulos, finales abiertos y
votación en comentarios (el formato de 2026 que más visitas ha sacado: unos 10 millones por capítulo).
Personajes, nombre y estética son propios; no se usa el nombre ni el logotipo de ningún programa.

**Reparto (voces Kokoro):**
- La creatina, «la veterana»: `ef_dora` a 1,05.
- El pre-entreno, «el hiperactivo»: `em_santa` a 1,2 (`tools/voces.json`).
- Whey, la proteína de chocolate, «el nuevo» (con gafas de sol): `em_alex` a 0,95.
- El omega 3, «sin abrir»: no habla (por ahora), con telarañas y polvo.

**Capítulo 1 (29 s):** avance de reality («llega alguien nuevo… y no a todos les gusta»), presentación de
cada uno con su rótulo, Whey cae del cielo bajo un foco, confesionario de la creatina («no me fío») y
«¿a quién se toma? Vota en comentarios». Planos con cortes secos de reality.

**Siguientes capítulos (ideas):** gana la votación…, el pre-entreno a las 23:00, el omega 3 habla por fin,
llega el multivitamínico, el flaco se va de vacaciones.

Motor común: `../comun/mitos` (botes con `diseno`, `lineas`, `gafas`; `confesionario`; `foco`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-5
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
