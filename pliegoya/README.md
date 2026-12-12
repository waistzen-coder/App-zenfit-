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
| `api/codigo.js` | Entrega el código tras pagar en Stripe |
| `api/estado.js` | Dice si la IA está lista; con `?prueba=` analiza un pliego de ejemplo |
| `public/gracias.html` | Página a la que vuelve Stripe después del pago |
| `scripts/codigo.js` | Genera un código a mano |
| `scripts/servidor.js` | Servidor local que imita a Vercel |
| `test/` | Pruebas sin red (`npm test`) |

## Probar en local

```bash
npm install
npm test
ANTHROPIC_API_KEY=... PLIEGOYA_SECRETO=$(openssl rand -hex 24) node scripts/servidor.js
# o, sin cuenta en Anthropic: AI_GATEWAY_API_KEY=... en lugar de ANTHROPIC_API_KEY
# abre http://localhost:3000
```

## Publicar en Vercel

1. Proyecto nuevo con **Root Directory = `pliegoya`**. `vercel.json` ya indica que la web sale de `public/` y que las funciones pueden durar 300 s.
2. Acceso a Claude, una de las dos formas:
   - **Pasarela de IA de Vercel (recomendada, sin clave):** no hace falta ninguna variable. En Vercel cada petición trae un token OIDC y la pasarela cobra del saldo de IA del equipo de Vercel (AI Gateway → Credits). **Pon un tope de gasto en AI Gateway → Budgets** antes de abrir la web: es el freno real contra el abuso. Fuera de Vercel, usa `AI_GATEWAY_API_KEY`.
   - **Directo a Anthropic:** `ANTHROPIC_API_KEY`, de la consola de Anthropic, con tope de gasto mensual en la consola. Si existe, tiene prioridad sobre la pasarela.
   - Comprueba el estado en `/api/estado`: `{"ia":"pasarela","listo":true}` significa que todo está bien; `"motivo":"sin_saldo"` que falta saldo.
3. Variables de entorno:
   - `PLIEGOYA_SECRETO`: cadena aleatoria de 32+ caracteres. Quien la tenga puede fabricar códigos.
   - `STRIPE_SECRET_KEY` y `PLIEGOYA_STRIPE_ENLACES`: ver «Cobrar con Stripe».
   - `PLIEGOYA_ANALISIS_HORA` (opcional, 5 por defecto): análisis gratis por IP y hora.
   - `PLIEGOYA_MODEL` (opcional): modelo; por defecto `claude-opus-5-5` (directo) y `PLIEGOYA_MODEL_PASARELA`, `anthropic/claude-opus-5.5` (pasarela).
   - `PLIEGOYA_PRUEBA` (opcional, 20+ caracteres): activa `/api/estado?prueba=<valor>`, que hace un análisis real de un pliego inventado (unos céntimos).
4. El plan Hobby de Vercel no admite uso comercial: para cobrar hace falta el plan Pro.

## Cobrar con Stripe (automático)

Quien paga recibe su código al momento, sin que nadie lo envíe a mano:

1. En Stripe, crea dos **enlaces de pago**: «Borrador de memoria técnica» 79 € + IVA (pago único) y «Plan Licitador» 39 € + IVA al mes (suscripción). Activa la recogida de datos fiscales y la factura.
2. En cada enlace, en **Después del pago**, elige redirigir a tu web: `https://pliegoya.vercel.app/gracias.html?session_id={CHECKOUT_SESSION_ID}` (cambia el dominio cuando tengas uno propio).
3. Crea una **clave restringida** con permiso de *lectura* en Checkout Sessions y Subscriptions, y guárdala en Vercel como `STRIPE_SECRET_KEY` (tipo Sensitive).
4. Opcional: `PLIEGOYA_STRIPE_ENLACES` con los identificadores `plink_...` de los dos enlaces, separados por comas, para que ningún otro producto de tu cuenta de Stripe dé códigos.
5. Pega las dos URL de pago, la del portal de clientes de Stripe (para darse de baja) y el correo de contacto en `CONFIG`, al principio del `<script>` de `public/index.html`.

`/gracias.html` llama a `api/codigo.js`, que pregunta a Stripe si la sesión está pagada y devuelve un código firmado. El mismo pago da siempre el mismo código. En el plan, la misma página da el código de cada mes mientras la suscripción esté activa.

Para un código a mano (cortesía, reclamación):

```bash
PLIEGOYA_SECRETO=... node scripts/codigo.js --ref "cortesía 1"                    # un borrador, 7 días
PLIEGOYA_SECRETO=... node scripts/codigo.js --memorias 2 --dias 31 --ref "plan"    # como el plan
```

El análisis, los datos de empresa y el código se guardan en el navegador del visitante, así que al volver del pago encuentra su análisis y el código ya escrito.

## Coste por uso (estimación, compruébalo con el uso real)

Con los precios de la API de noviembre de 2026 (Opus 5.5: 4 $ / 20 $ por millón de tokens de entrada / salida; la pasarela de Vercel cobra lo mismo si no se fija región): un pliego de 40 páginas son unos 30.000–60.000 tokens de entrada, así que un análisis cuesta del orden de 0,20–0,50 € y una memoria (más salida, esfuerzo medio y tope de 32.000 tokens) del orden de 1 €, como mucho unos 1,50 €. `api/analizar.js` devuelve los tokens usados en `uso` para medirlo.

## Límites conocidos

- Un PDF escaneado no tiene texto: la web lo detecta y pide pegar el contenido.
- Los límites por IP y por código viven en la memoria de cada instancia del servidor: frenan el abuso casual, no son contables. Un código de borrador admite 3 intentos por instancia. Para un control exacto hace falta una base de datos (por ejemplo Upstash Redis).
- No guarda historial en el servidor: el último análisis se conserva 7 días solo en el navegador del usuario. La memoria se descarga en `.md`.
- La IA puede equivocarse. La web lo dice y cita la página de cada dato para comprobarlo.
