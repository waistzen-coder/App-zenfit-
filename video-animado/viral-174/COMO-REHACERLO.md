# Vídeo viral 174 · Expectativa vs realidad: hacer mountain climbers

**Formato que copia:** «Expectativa vs realidad» (como el 154, el 159, el 164 y el 169), en primera persona.

**Guion (23,4 s):** «Expectativa vs realidad: hacer mountain climbers. Expectativa: plancha perfecta… y rodillas al
pecho: rápido, rápido, rápido. Realidad: la cadera por las nubes… y los pies, arrastrando. Expectativa: un minuto
entero. Realidad: a los diez segundos… ¿ya ha pasado el minuto? Consejo: espalda recta… y empieza despacio, sin prisa.
¿Cuánto aguantas tú? Comenta.» Sin promesas de salud: solo técnica.

Voz: `em_alex` a 1,0 (el flaco). `tools/pronuncia.json` lee «mountain climbers» como «máuntein cláimbers».

La plancha es la del 169 (`gira` 58 sobre los pies). Las rodillas al pecho van en `patas`, una y otra (la función
`escala`: cada 0,17 s en la expectativa, cada 0,4 s en la realidad y despacio en el consejo). La cadera por las nubes es
una V invertida: `gira` 12, `lean` 100 y los brazos adelantados (−152 / 152) para que las manos apoyen en la
esterilla; los pies arrastran con pasos cortos.

Expectativa (luz cálida, brillos): PLANCHA PERFECTA… → …Y RODILLAS AL PECHO → ¡RÁPIDO, RÁPIDO, RÁPIDO!. Realidad (luz
fría, gotas, tiembla): LA CADERA POR LAS NUBES… (nube) → …Y LOS PIES, ARRASTRANDO. Expectativa: UN MINUTO ENTERO
(cronómetro). Realidad: A LOS 10 SEGUNDOS… → ¿YA HA PASADO EL MINUTO? (se desploma en la esterilla). Consejo en
tarjeta (ESPALDA RECTA · EMPIEZA DESPACIO) mientras lo hace despacio. Llamada: «¿CUÁNTO AGUANTAS?» con el ejemplo
«¡doce segundos!» (y se tumba).

```bash
VOZ=em_alex VEL=1.0 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-174
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
