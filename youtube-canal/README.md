# Así Vivían: fábrica de reels

Todo lo necesario para producir los reels del canal desde código, sin derechos de terceros.

- [ESTRATEGIA.md](ESTRATEGIA.md): nicho, algoritmos, monetización, normas, calendario y cómo se suben.
- [PUBLICAR.md](PUBLICAR.md): títulos, descripciones y hashtags de cada reel, listos para copiar.
- `video/`: el motor (Remotion + Python).

## Qué hace cada pieza

| Pieza | Qué hace |
|---|---|
| `video/src/reels/<reel>/guion.json` | El guion: escenas, frases, qué aparece en pantalla y en qué palabra. **Es lo único que se escribe a mano para un reel nuevo.** |
| `PROMPT-CHATGPT.md` | Prompt para que ChatGPT escriba guiones y textos de publicación con las mismas reglas y en el formato del motor. |
| `marca/perfil.png` · `marca/perfil-con-nombre.png` | Foto de perfil del canal (800 × 800): Nico con casco de centurión y corona de laurel. Se rehace con `node herramientas/perfil.mjs` (código en `video/src/Perfil.tsx`), que deja también una prueba recortada en círculo en `out/pruebas/perfil-circulos.png`. |
| `SUBIR-DESDE-TU-ORDENADOR.md` | Cómo subir vídeos sin el límite de Upload-Post: a mano en YouTube Studio o con Claude en tu ordenador, usando la ficha de `publicar.py ficha`. |
| `video/herramientas/voz.py` | Voz en off, tiempos de cada palabra (Whisper) y `timeline.json`. Por defecto usa Chatterbox Multilingual (licencia MIT) copiando la voz de un locutor real que la donó para voces sintéticas (`herramientas/voces/dave.wav`, CC0; ver `herramientas/voces/LEEME.md`). El gancho se dice con más energía (`expresividad_gancho`); si Whisper no entiende bien una frase, la repite (hasta 3 veces). También corta lo que suene después de la última palabra (respiraciones o palabras inventadas que Chatterbox añade a veces al final). Con `"voz": {"motor": "piper"}` en el guion usa la voz antigua (Piper `es_ES-davefx`). Avisa si el reel pasa de 50 s o si una palabra de sincronía no existe en su frase. |
| `video/herramientas/musica.py` | Música original y efectos de sonido, sintetizados (sin Content ID). |
| `video/herramientas/sonidos_cien.py` | Música y efectos del reel «Elige un muñequito» (r21), atados a los tiempos de su voz: ejecútalo después de `voz.py`. |
| `video/herramientas/sonidos_barcos.py` | Música y efectos del reel «Elige un barco» (r22): cada barco es un instrumento y se calla cuando se pierde. Ejecútalo después de `voz.py`. |
| `video/herramientas/revisar.mjs` | Hoja de contacto con un fotograma por escena, para revisar el reel sin renderizarlo entero. |
| `video/herramientas/fotogramas.mjs` | Pone en fila fotogramas concretos (`node herramientas/fotogramas.mjs r02-cerveza 0 4 10`), para revisar el gancho u otro momento. |
| `video/herramientas/render.mjs` | Renderiza los MP4 finales y sus portadas en `video/out/`. |
| `video/herramientas/publicar.py` | Publica un reel en YouTube, TikTok, Instagram y Facebook con la API de Upload-Post (textos en `publicar.json` de cada reel). `comprobar` revisa la clave y las redes conectadas. `estadisticas` enseña el nombre del canal y los datos de cada vídeo que hay en él ahora mismo (también los subidos a mano), y avisa de los que ya no están: ejecútalo antes de hacer un reel. |
| `video/src/motor/` | Nico (el muñeco), iconos, fondos, tipos de escena, subtítulos karaoke y el montaje. |

## Puesta en marcha (una vez)

```bash
cd youtube-canal/video
npm install
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python -r herramientas/requirements.txt
.venv/bin/python herramientas/musica.py
```

Hace falta `ffmpeg` y Python 3.12 (la versión con la que está probado). Los modelos de voz y de Whisper se descargan solos la primera vez. Chatterbox se instala solo en `.venv-voz` la primera vez que hace falta (unos 3 GB, con `herramientas/requirements-voz.txt`). En CPU tarda unos 20 minutos por reel.

## Hacer un reel nuevo

1. Copia una carpeta de `video/src/reels/` (por ejemplo `r01-sueldo`) con el nuevo nombre (`r04-taberna`) y reescribe su `guion.json`. Pon las fuentes en `"fuentes"`.
2. Añade el reel a `video/src/reels/index.ts` (dos `import` y una entrada en `REELS`).
3. Voz y tiempos: `.venv/bin/python herramientas/voz.py r04-taberna`. Debe durar 35–45 s (formato corto, ver ESTRATEGIA.md) y no dar "ERRORES de sincronía".
4. Revisión: `node herramientas/revisar.mjs r04-taberna` y abre `out/pruebas/hoja-r04-taberna.png`.
5. Render: `node herramientas/render.mjs r04-taberna` → `out/r04-taberna.mp4` y `out/r04-taberna-portada.png`.
6. Textos de publicación: crea `publicar.json` (mismo formato que el de `r01-sueldo`) y añádelos a [PUBLICAR.md](PUBLICAR.md).
7. Publicar: `python3 herramientas/publicar.py r04-taberna --perfil asivivian --redes youtube,instagram,facebook` (añade `--privado` para probar, o `--programar "AAAA-MM-DD HH:MM"`).

Para ver y retocar en directo: `npm run studio`.

## Tipos de escena

`gancho` (titular + Nico), `escena` (actores, objetos, textos y efectos como `pelea` o `fila_diez`), `cifra` (número que sube + monedas), `lista` (filas con ✓ o −), `monedas` (monedas que se van), `barras` (comparación), `cita` (tablilla, papiro o pergamino con traducción) y `cta` (pregunta + botón MÁNDASELO).

Cualquier escena puede llevar `"reacciones"`: emojis que saltan en una palabra (`{"emoji": "💀", "en": "piedras", "x": 0.85, "y": 0.33}`). Pon una o dos por escena en los momentos fuertes, a los lados de los muñecos y con `x` entre 0,15 y 0,85.

Cada plano tiene cortes de zoom automáticos en las palabras con peso (cada ~1,3 s), así que no hace falta pedirlos.

Cada elemento aparece en un momento: una palabra (`"en": "denarios"`), una palabra de otra frase (`{"palabra": "x", "linea": 1}`) o un fotograma.

## Usar tu propia voz

Graba cada frase con el móvil y guárdala como `video/grabaciones/<reel>/<escena>-<n>.wav` (`n` empieza en 0). `voz.py` la usará en lugar de la voz sintética y sincronizará los subtítulos con tu grabación.
