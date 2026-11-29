# Vídeo viral 6 · El winter arc del flaco

**Formato que copia:** la tendencia #winterarc (entrenar en serio durante el invierno; vídeos de 4,5 y
24 millones de visitas en temporadas anteriores), contada como diario por la creatina (Día 1, 3, 7, 14, 30),
igual que el vídeo viral 1.

**Historia (20 s):** madrugada a oscuras con nieve en la ventana, alarma a las 6:00, frío (−2 °C), se
levanta igual, ya no lo piensa, su cacito diario y el día 30 amanece. Cierra con «¿empiezas el tuyo?
Comenta "día uno"». Mensaje de constancia, sin prometer resultados.

Publicar ya (noviembre–diciembre). Motor común: `../comun/mitos` (ventana con nieve, `oscuro`, sudadera
con `ropa`, alarma que vibra con `tiembla`).

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-6
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
