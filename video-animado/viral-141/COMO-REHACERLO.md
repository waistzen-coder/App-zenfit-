# Vídeo viral 141 · Tipos de gente del gym · Nº 29: el que hace curl con todo el cuerpo

**Formato que copia:** tipos de gente del gym con narración de documental (como los números 1 a 28). El tema que había en
la cola («el que descansa diez minutos entre serie y serie») ya salió en el vídeo 9, así que se cambió por este.

**Guion (23,6 s):** «Tipos de gente del gym, número veintinueve: el que hace curl con todo el cuerpo. Observen al
ejemplar. Coge la mancuerna más pesada… y para subirla… se balancea entero. Brazos, espalda, rodillas… —¿Estás
entrenando el bíceps o bailando? —¡Es que pesa mucho! Consejo: baja el peso… y sube la mancuerna despacio, sin balanceo.
¿Conoces a alguno? Etiquétalo.» Sin promesas de salud. No nombra marcas.

Voces: `em_alex` a 0,92 (el narrador), `ef_dora` a 1,05 en la línea 4 (Laura) y `em_santa` a 1,1 en la línea 5 (el
ejemplar).

En la zona de pesas. TIPOS DE GENTE DEL GYM → Nº 29: EL QUE HACE CURL… → …¡CON TODO EL CUERPO! (el ejemplar saca bíceps).
OBSERVEN AL EJEMPLAR → LA MANCUERNA MÁS PESADA… (se agacha y coge una mancuerna enorme; tiembla). PARA SUBIRLA… →
¡SE BALANCEA ENTERO! (seis repeticiones: abajo se inclina y dobla las rodillas, arriba se echa hacia atrás) → BRAZOS,
ESPALDA, RODILLAS (una señal de aviso en cada una). ¿BÍCEPS… O BAILANDO? (llega Laura; salen notas de música) → ¡ES QUE
PESA MUCHO!. La tarjeta del consejo: BAJA EL PESO (cambia a una mancuerna más pequeña) / DESPACIO, SIN BALANCEO (curl
lento y sin moverse). La llamada pregunta «¿CONOCES A ALGUNO?» con el ejemplo «@el_del_balanceo».

**Novedad en el motor común** (`../comun/mitos/serie.js`): un objeto en la mano (`prop` con `quien`) acepta `s`
(escala); aquí, la mancuerna más pesada sale 1,5 veces más grande.

```bash
VOZ=em_alex VEL=0.92 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-141
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
