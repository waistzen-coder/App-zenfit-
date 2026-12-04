# Vídeo viral 54 · Soy el multivitamínico del armario (nadie se acuerda de mí)

**Formato que copia:** «POV: eres un objeto» contado por el propio objeto (el bote habla en primera persona).

**Guion (21 s):** el multi cuenta que el flaco lo compró en enero y sigue detrás del whey (con telaraña); cada mañana
el flaco abre el armario, lo mira… y coge la creatina. Hoy por fin lo mueve… para alcanzar el café. Consejo: lo que
tomes cada día, déjalo a la vista; y ningún complemento sustituye una dieta variada. Cierra con «¿a ti también se te
olvida? Comenta». Sin declaraciones de salud.

Voz: el multi con `em_alex` a 1,1 (`tools/pronuncia.json`: whey → «güei»). Los cinco botes del armario son
`botevivo`; el multi se dibuja antes que el whey para quedar detrás, y se mueve con `xk`/`yk` cuando el flaco lo
aparta. La telaraña es el objeto `telarana`; el café, el prop `taza`. Motor común: `../comun/mitos`.

```bash
VOZ=em_alex VEL=1.1 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-54
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
