# Vídeo viral 68 · Tipos de gente del gym · Nº 14: el que hace curl en el rack de sentadilla

**Formato que copia:** «tipos de gente del gym» con narración de documental de naturaleza.

**Guion (23,8 s):** ver `_guiones/viral-68.txt`. Rubén hace curl de bíceps en el único rack libre mientras detrás
espera una cola de tres para hacer sentadilla; no se entera, termina… y empieza otra serie. Consejo: si el
ejercicio se puede hacer en otro sitio, deja el rack libre. Sin declaraciones de salud.

Voz: `em_alex` a 0,92 con `tools/pronuncia.json` ({"gym": "yim"}). Gimnasio (`pared` x 1900, ancho 2800); curl con
poses propias (brazo pegado y solo se dobla el codo); cola de Marta, Laura (reloj de arena) y el flaco; corte a la
reacción de la cola en «otra serie»; píldoras Nº 14, RACK LIBRE: 1, CURL DE BÍCEPS, LA COLA: 3, NI SE ENTERA,
TERMINA…, ¡OTRA SERIE!; tarjeta de consejo con dos filas; la llamada propone «@curl_en_el_rack». Motor común:
`../comun/mitos`.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-68
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
