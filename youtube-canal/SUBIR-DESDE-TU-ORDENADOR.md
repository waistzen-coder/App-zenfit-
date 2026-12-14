# Subir vídeos desde tu ordenador, sin límite

Upload-Post gratis da 10 subidas al mes. YouTube Studio no tiene ese límite.

La sesión de Claude que hace los vídeos vive en la nube. No ve tu ordenador ni la pestaña de YouTube que tengas abierta. Por eso la subida sin límite se hace en tu ordenador, de una de estas dos formas. Las dos usan la misma ficha.

## Qué te llega con cada vídeo

- `rNN-tema.mp4`: el vídeo. Descárgalo del chat a tu carpeta **Descargas**.
- `rNN-tema-subir.txt`: la ficha, con título, descripción, etiquetas, comentario fijado y fecha. Se crea con `python3 herramientas/publicar.py ficha <reel> --programar "AAAA-MM-DD HH:MM"`.

## Forma 1 · Tú, en 2 minutos

1. Abre studio.youtube.com y pulsa **Crear > Subir vídeos**. Elige el MP4.
2. Copia y pega el título y la descripción de la ficha.
3. Marca «No, no es contenido creado para niños».
4. En «Mostrar más»:
   - pega las etiquetas;
   - en «Contenido alterado o sintético» marca **No**.
5. Ve a **Visibilidad > Programar** y pon la fecha de la ficha.
6. Cuando salga el vídeo, pon el comentario de la ficha y fíjalo.

Puedes subir varios vídeos de golpe y programar cada uno en su día.

## Forma 2 · Que Claude lo haga en tu navegador

Abre en tu ordenador la **app de escritorio de Claude** con acceso a Chrome (o la extensión **Claude in Chrome**). Deja abierto YouTube Studio con tu sesión iniciada y pega el texto de la ficha. Claude rellena todo y te pide el OK antes de pulsar «Programar».

Mientras lo hace, mira lo que hace. Nunca le des tu contraseña ni le pidas que inicie sesión por ti.

## Lo que no hacemos

- **Bots que suban solos con tu sesión, o con tu usuario y contraseña.** Las condiciones de YouTube prohíben entrar al servicio con medios automatizados que no sean su API oficial, y es una forma rápida de perder el canal.
- **Una API propia de Google** (Google Cloud con YouTube Data API). Los vídeos subidos así se quedan en privado hasta que Google audita el proyecto, que tarda semanas. No compensa para un canal nuevo.
- **La vía de pago sin tocar nada:** Upload-Post Basic, 24 $/mes. Sube sin límite desde la nube y añade TikTok.
