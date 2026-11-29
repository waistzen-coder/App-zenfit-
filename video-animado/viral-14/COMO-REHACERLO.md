# Vídeo viral 14 · El Armario · Capítulo 3: el omega 3 habla por fin

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», cortes de reality y final
abierto pidiendo comentarios.

**Capítulo 3 (24 s):** el pre-entreno no ha dormido; el omega 3 habla por primera vez («llevo aquí desde el año
pasado, sin abrir, con telarañas»); llega el flaco y por fin lo coge: el omega 3 salta a su mano, se le caen
las telarañas y lo celebran todos. Cierra con «¿qué suplemento tienes olvidado? Comenta». Sin declaraciones
de salud.

Voces: creatina `ef_dora`, pre-entreno `em_santa` 1,2, omega 3 `em_santa` 0,82, Whey `em_alex` 0,95
(`tools/voces.json`). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-14
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
