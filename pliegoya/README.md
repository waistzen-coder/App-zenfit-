# PliegoYa

Web que analiza pliegos de licitaciones públicas españolas con Claude y redacta borradores de memoria técnica.

- **Análisis gratis**: el PDF se convierte en texto en el navegador (pdf.js) con marcas `[[Página N]]`; la función `api/analizar.js` pide a Claude un análisis con esquema JSON fijo (ficha, solvencia, criterios con puntos, riesgos, preguntas previas, índice de memoria), cada dato con su página.
- **Borrador de memoria, de pago**: `api/memoria.js` comprueba un código de acceso firmado y envía la memoria en streaming según se escribe, con huecos `[COMPLETAR: …]` donde falta un dato de la empresa.

## Estructura

| Ruta | Qué es |
|---|---|
| `public/index.html` | Web de venta y herramienta (HTML y JS sin dependencias de compilación) |
| `public/legal.html` | Aviso legal, privacidad y condiciones: **completar los campos en rosa** |
| `api/analizar.js`, `api/memoria.js` | Funciones de Vercel |
| `lib/pliego.js` | Validación, llamadas a Claude, códigos de acceso, límites de uso |
| `scripts/codigo.js` | Genera el código que se envía a quien paga |
| `scripts/servidor.js` | Servidor local que imita a Vercel |
| `test/` | Pruebas sin red (`npm test`) |

## Probar en local

```bash
npm install
npm test
ANTHROPIC_API_KEY=... PLIEGOYA_SECRETO=$(openssl rand -hex 24) node scripts/servidor.js
# abre http://localhost:3000
```

## Publicar en Vercel

1. Proyecto nuevo con **Root Directory = `pliegoya`**. `vercel.json` ya indica que la web sale de `public/` y que las funciones pueden durar 300 s.
2. Variables de entorno:
   - `ANTHROPIC_API_KEY`: clave de la consola de Anthropic. **Pon un tope de gasto mensual en la consola** (por ejemplo 50 €) antes de abrir la web: es el freno real contra el abuso.
   - `PLIEGOYA_SECRETO`: cadena aleatoria de 32+ caracteres. Quien la tenga puede fabricar códigos.
   - `PLIEGOYA_ANALISIS_HORA` (opcional, 5 por defecto): análisis gratis por IP y hora.
   - `PLIEGOYA_MODEL` (opcional): modelo; por defecto `claude-opus-5-5`.
3. El plan Hobby de Vercel no admite uso comercial: para cobrar hace falta el plan Pro.

## Cobrar (versión manual del primer mes)

1. En Stripe, crea dos enlaces de pago: «Borrador de memoria técnica» 79 € + IVA y «Plan Licitador» 39 € + IVA al mes. Activa la recogida de datos fiscales y la factura.
2. Pega las dos URL y el correo de contacto en `CONFIG` al principio del `<script>` de `public/index.html`.
3. Con cada pago, genera el código y envíalo por correo:

   ```bash
   PLIEGOYA_SECRETO=... node scripts/codigo.js --ref "pedido 1043"                 # borrador suelto: 7 días
   PLIEGOYA_SECRETO=... node scripts/codigo.js --memorias 2 --dias 31 --ref "sub"   # plan mensual
   ```

Cuando haya ventas, el siguiente paso es automatizarlo: webhook de Stripe → código → correo.

## Coste por uso (estimación, compruébalo con el uso real)

Con los precios de la API de noviembre de 2026 (Opus 5.5: 4 $ / 20 $ por millón de tokens de entrada / salida): un pliego de 40 páginas son unos 30.000–60.000 tokens de entrada, así que un análisis cuesta del orden de 0,20–0,50 € y una memoria (más salida y esfuerzo alto) del orden de 1–2 €. `api/analizar.js` devuelve los tokens usados en `uso` para medirlo.

## Límites conocidos

- Un PDF escaneado no tiene texto: la web lo detecta y pide pegar el contenido.
- Los límites por IP y por código viven en la memoria de cada instancia del servidor: frenan el abuso casual, no son contables. Un código de borrador admite 3 intentos por instancia. Para un control exacto hace falta una base de datos (por ejemplo Upstash Redis).
- No guarda historial: si el usuario cierra la página, pierde el análisis (puede descargar la memoria en `.md`).
- La IA puede equivocarse. La web lo dice y cita la página de cada dato para comprobarlo.
