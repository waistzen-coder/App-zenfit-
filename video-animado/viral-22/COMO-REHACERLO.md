# Vídeo viral 22 · El Armario · Capítulo 5: el flaco se va de vacaciones

**Formato que copia:** microserie de objetos que hablan, con «anteriormente…», resolución de la votación del
capítulo anterior y un nuevo gancho para comentar.

**Capítulo 5 (24 s):** el Whey se cree el favorito, pero el flaco abre la maleta y elige a la creatina («¿por
qué ella?», protesta el pre-entreno): «lo importante es no saltarse ni un día; ni en vacaciones». El omega 3 se
cuela de polizón en la maleta. Gancho: el pre-entreno se queda en casa, a oscuras y sin vigilancia… ¿qué va a
hacer? Comenta. Sin declaraciones de salud.

Voces: creatina `ef_dora` 1,05, Whey `em_alex` 0,95, pre-entreno `em_santa` 1,2, omega 3 `em_santa` 0,9
(`tools/voces.json`); «omega 3» se lee «omega tres» (`tools/pronuncia.json`). La maleta abierta son dos piezas
(`maletaTapa` detrás de los botes y `maletaCaja` delante). Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-22
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
