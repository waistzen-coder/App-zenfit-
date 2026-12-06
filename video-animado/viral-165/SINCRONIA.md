# Sincronía imagen–voz

Cada fila: lo que se ve, la palabra que lo nombra, cuándo empieza esa palabra en la voz y cuántos fotogramas (a 30 fps) de diferencia hay entre la palabra y el primer fotograma en que se ve. Margen aceptado: ±3 fotogramas.

| | Qué se ve | Palabra | Empieza | Diferencia |
| --- | --- | --- | --- | --- |
| ✓ | pildora ¡CLARO QUE SÍ! | «claro» | 0.84 s | +1 fot. (+0.03 s) |
| ✓ | prop vaso | «fria» | 1.89 s | +0 fot. (+0.00 s) |
| ✓ | prop vasoHielo | «hielo2» | 2.43 s | +1 fot. (+0.03 s) |
| ✓ | prop vaso | «tiempo» | 3.02 s | +1 fot. (+0.03 s) |
| ✓ | icono | «fria» | 1.89 s | +1 fot. (+0.03 s) |
| ✓ | icono | «hielo2» | 2.43 s | +1 fot. (+0.03 s) |
| ✓ | icono | «tiempo» | 3.02 s | +1 fot. (+0.03 s) |
| ✓ | icono | «remueve» | 5.14 s | +1 fot. (+0.03 s) |
| ✓ | icono | «grumos» | 6.39 s | +1 fot. (+0.03 s) |
| ✓ | pildora FRÍA… | «fria» | 1.89 s | +1 fot. (+0.03 s) |
| ✓ | pildora …CON HIELO… | «hielo2» | 2.43 s | +1 fot. (+0.03 s) |
| ✓ | pildora …O DEL TIEMPO | «o» | 2.75 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¡A MÍ ME DA IGUAL! | «mi» | 3.64 s | +1 fot. (+0.03 s) |
| ✓ | pildora ESO SÍ: REMUEVE BIEN… | «eso» | 4.57 s | +1 fot. (+0.03 s) |
| ✓ | pildora …¡QUE NO QUEDEN GRUMOS! | «que2» | 5.84 s | +1 fot. (+0.03 s) |
| ✓ | prop vasoHielo | «y2» | 7.05 s | 0 fot. (-0.00 s) |
| ✓ | gotas | «y2» | 7.05 s | 0 fot. (-0.00 s) |
| ✓ | icono | «verano» | 7.38 s | +1 fot. (+0.03 s) |
| ✓ | icono | «pues» | 8.12 s | +1 fot. (+0.03 s) |
| ✓ | pildora «¿Y EN VERANO?» | «y2» | 7.05 s | +1 fot. (+0.03 s) |
| ✓ | pildora ¡PUES CON HIELO… | «pues» | 8.12 s | +1 fot. (+0.03 s) |
| ✓ | pildora …MÁS FRESQUITA! | «mas1» | 8.83 s | +1 fot. (+0.03 s) |
| ✓ | tarjeta LO QUE CUENTA | «lo» | 10.05 s | +1 fot. (+0.03 s) |
| ✓ | fila «3 g AL DÍA» | «tres» | 10.89 s | +1 fot. (+0.03 s) |
| ✓ | fila «COMO MÁS TE GUSTE» | «como» | 12.07 s | +1 fot. (+0.03 s) |
| ✓ | ENVIAR → ENVIADO | «comenta» | 14.19 s | +1 fot. (+0.03 s) |

Todo cae en su palabra.

## Zonas seguras

- ✓ comentario 2 (0.00–0.54 s) · letra mínima 47.0 px
- ✓ pildora 3 (1.24–1.39 s) · letra mínima 66.9 px
- ✓ pildora 12 (2.29–2.13 s)
- ✓ pildora 13 (2.83–2.46 s)
- ✓ pildora 14 (3.15–3.34 s) · letra mínima 55.3 px
- ✓ pildora 15 (4.04–4.27 s) · letra mínima 55.8 px
- ✓ pildora 16 (4.97–5.54 s) · letra mínima 51.9 px
- ✓ pildora 17 (6.24–6.55 s) · letra mínima 52.5 px
- ✓ pildora 22 (7.45–7.82 s) · letra mínima 49.5 px
- ✓ pildora 23 (8.52–8.53 s) · letra mínima 50.4 px
- ✓ pildora 24 (9.23–9.55 s) · letra mínima 51.0 px
- ✓ tarjeta REALIDAD (12.57–12.81 s) · letra mínima 47.9 px
- ✓ llamada (13.71–15.10 s) · letra mínima 46.6 px
