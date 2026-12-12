# Voces de referencia

Chatterbox copia el timbre y la entonación de una grabación corta de referencia. Solo se usan voces cuyo dueño las cedió para crear voces sintéticas.

| Archivo | Qué es | Origen y licencia |
|---|---|---|
| `dave.wav` (la de por defecto) | Un locutor real: tres frases del conjunto «dave» (0200000042, 0200000069 y 0100000030), limpiadas, unidas y aceleradas 1,22× (10,5 s) para que la voz generada tenga ritmo de vídeo corto sin acelerar después el audio. | [OHF-Voice/voice-datasets](https://github.com/OHF-Voice/voice-datasets), `es_ES/dave`, grabado y donado para voces sintéticas de Home Assistant. CC0 (dominio público). |
| `narrador.wav` | 10 s de la voz sintética Piper `es_ES-davefx-medium` (entrenada con ese mismo conjunto). Suena más robótica: se dejó de usar. | CC0. |

Para usar otra voz en un reel: `"voz": {"referencia": "<nombre sin .wav>"}` en su `guion.json`. No uses grabaciones de personas que no hayan dado permiso: en España la voz está protegida como la imagen (LO 1/1982).
