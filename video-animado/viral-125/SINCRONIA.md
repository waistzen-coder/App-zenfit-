# Sincronía imagen–voz

Cada fila: lo que se ve, la palabra que lo nombra, cuándo empieza esa palabra en la voz y cuántos fotogramas (a 30 fps) de diferencia hay entre la palabra y el primer fotograma en que se ve. Margen aceptado: ±3 fotogramas.

| | Qué se ve | Palabra | Empieza | Diferencia |
| --- | --- | --- | --- | --- |
| ✓ | pildora ¡PUES CLARO! | «pues» | 0.89 s | +1 fot. (+0.03 s) |
| ✓ | prop yogur | «yogur2» | 1.91 s | +0 fot. (+0.00 s) |
| ✓ | cacitos | «cacito» | 2.52 s | +1 fot. (+0.03 s) |
| ✓ | icono | «lo1» | 3.76 s | +1 fot. (+0.03 s) |
| ✓ | icono | «y2» | 4.68 s | +1 fot. (+0.03 s) |
| ✓ | icono | «listo» | 4.76 s | +1 fot. (+0.03 s) |
| ✓ | pildora UN YOGUR… | «yogur2» | 1.91 s | +1 fot. (+0.03 s) |
| ✓ | pildora + MI CACITO DE 3 g | «mi» | 2.37 s | +1 fot. (+0.03 s) |
| ✓ | pildora LO REMUEVES BIEN… | «lo1» | 3.76 s | +1 fot. (+0.03 s) |
| ✓ | pildora …¡Y LISTO! | «y2» | 4.68 s | +1 fot. (+0.03 s) |
| ✓ | prop bolCereales | «y3» | 5.44 s | +1 fot. (+0.03 s) |
| ✓ | prop sarten | «y4» | 7.59 s | +1 fot. (+0.03 s) |
| ✓ | icono | «tambien» | 6.73 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¿Y CON CEREALES? | «y3» | 5.44 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¡TAMBIÉN! | «tambien» | 6.73 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¿Y EN LA TORTILLA? | «y4» | 7.59 s | +1 fot. (+0.03 s) |
| ✓ | icono | «mejor» | 9.02 s | +1 fot. (+0.03 s) |
| ✓ | icono | «eh» | 8.91 s | +1 fot. (+0.03 s) |
| ✓ | pildora EH… | «eh» | 8.91 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¡MEJOR NO! | «mejor» | 9.02 s | +1 fot. (+0.03 s) |
| ✓ | tarjeta LO QUE CUENTA | «lo2» | 10.02 s | +1 fot. (+0.03 s) |
| ✓ | fila «3 g CADA DÍA» | «tres2» | 10.91 s | +1 fot. (+0.03 s) |
| ✓ | fila «QUE NO SE TE OLVIDE» | «que2» | 12.23 s | +1 fot. (+0.03 s) |
| ✓ | ENVIAR → ENVIADO | «comenta» | 14.30 s | +1 fot. (+0.03 s) |

Todo cae en su palabra.

## Zonas seguras

- ✓ comentario 2 (0.00–0.59 s) · letra mínima 47.0 px
- ✓ pildora 3 (1.29–1.29 s) · letra mínima 64.8 px
- ✓ pildora 9 (2.31–2.07 s)
- ✓ pildora 10 (2.77–3.46 s) · letra mínima 52.9 px
- ✓ pildora 11 (4.16–4.38 s) · letra mínima 54.0 px
- ✓ pildora 12 (5.08–4.94 s)
- ✓ pildora 16 (5.84–6.43 s) · letra mínima 52.1 px
- ✓ pildora 17 (7.13–7.29 s) · letra mínima 57.1 px
- ✓ pildora 18 (7.99–8.41 s) · letra mínima 53.7 px
- ✓ pildora 21 (9.31–8.72 s)
- ✓ pildora 22 (9.42–9.52 s) · letra mínima 53.4 px
- ✓ tarjeta REALIDAD (12.73–12.93 s) · letra mínima 47.9 px
- ✓ llamada (13.83–15.20 s) · letra mínima 46.6 px
