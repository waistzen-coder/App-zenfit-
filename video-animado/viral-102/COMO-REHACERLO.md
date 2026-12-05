# Vídeo viral 102 · El Armario · cap. 20: abren la puerta… y es la vecina

**Formato que copia:** microdrama de objetos por capítulos, con «anteriormente» y una pregunta para el siguiente
(lo pidió la llamada del cap. 19: «¿Quién será?», con el ejemplo «¡la vecina, seguro!»).

**Guion (17,2 s):** «Anteriormente, en El Armario: fiesta oficial… y llaman a la puerta. El flaco abre… y es la vecina.
¿Viene a quejarse del ruido? No… ¡trae su propio altavoz! Eso sí: la música, a volumen de buen vecino. Y la fiesta
sigue… bajito. ¿Qué pasa en el capítulo veintiuno? Comenta.» Sin promesas de salud.

Voces: la creatina narra con `ef_dora` a 1,05; «¿Viene a quejarse del ruido?» es del pre-entreno (`em_santa` a 1,2), en
`tools/voces.json`. El anteriormente repite el final del cap. 19 (luces de fiesta que se alternan cada 0,36 s, todos
bailando) hasta «llaman»: se apagan las luces, se corta la música, suena el timbre y todos se congelan mirando a la
puerta. El flaco va a abrir y entra la vecina (personaje `vec`) con un altavoz en la mano (prop `altavoz`, postura
`bolsa`); plano corto del pre-entreno, que tiembla con cara de susto. En «trae» la vecina levanta su altavoz, vuelven
las luces y la música sube; en «Eso» deja el altavoz en el suelo y levanta el dedo; en «volumen» baja la música (curva
de `musica`), las luces se quedan al 40 % y todos bailan con menos brinco. Píldoras ANTERIORMENTE…, ¡LLAMAN A LA
PUERTA!, ¡ES LA VECINA!, ¿VIENE A QUEJARSE?, ¡TRAE SU ALTAVOZ!, ESO SÍ…, A VOLUMEN DE BUEN VECINO y LA FIESTA SIGUE…
BAJITO; icono de puerta abierta en «abre» y bola de discoteca en la fiesta bajita. La llamada pregunta «¿Y EN EL CAP.
21?» con el ejemplo «¡que baile el whey!». Motor común: `../comun/mitos`.

```bash
VOZ=ef_dora VEL=1.05 python3 ../comun/mitos/voz.py && python3 tools/alinear.py
cd .. && bash comun/mitos/rehacer.sh viral-102
```

[COMPROBAR] El sonido está medido (-14 LUFS), no escuchado: escúchalo antes de publicar.
