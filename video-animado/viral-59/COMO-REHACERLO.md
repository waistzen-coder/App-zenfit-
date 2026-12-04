# Vídeo viral 59 · POV: eres un bote de creatina recién abierto (¿y el cacito?)

**Formato que copia:** POV de objeto que habla + truco útil al final.

**Guion (18 s):** el flaco quita el precinto y busca el cacito: mete la cuchara, nada; mete la mano, nada; mete el
brazo hasta el codo… y sale todo blanco. Truco: cierra bien el bote, agítalo un poco y el cacito suele subir solo.
Cierra con «¿te ha pasado? Comenta». Sin declaraciones de salud.

Voz: la creatina con `ef_dora` a 1,05. Sustituye a la idea del calendario (el calendario del motor no tiene cara).
Cocina con la creatina (`botevivo`, que tiembla y gira al «agitarla») y el flaco, que entra trotando, se inclina
(`lean`) y mete el brazo detrás del bote; iconos `seal-check` (precinto) y `hand-grabbing`, `flash` en «blanco»,
`cacitos` (1) en la mano del flaco al final; tarjeta TRUCO con tres filas. Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-59
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
