# PliegoYa: kit de lanzamiento de la prueba de 4 semanas

Objetivo: saber con 300 € o menos si alguien paga por PliegoYa. Criterios de
decisión en `INFORME.md`, apartado 9: **≥5 memorias o ≥3 suscripciones → seguir;
1-4 pagos y ≥100 análisis → ajustar; 0 pagos y <50 análisis → abandonar.**

## 1. Antes de encender los anuncios

| Paso | Quién | Estado |
|---|---|---|
| Web publicada en https://pliegoya.vercel.app | Claude | Hecho |
| Cobro automático (Stripe → código al momento) programado | Claude | Hecho, falta Stripe |
| Firma de códigos (`PLIEGOYA_SECRETO`) en Vercel | Claude | Hecho |
| Tarjeta añadida en Vercel → AI Gateway y tope de gasto en Budgets; comprobar que `/api/estado` dice `"listo":true` | Tú | Pendiente |
| Nombre, NIF, dirección y correo en `public/legal.html` | Tú (me los das y los pongo) | Pendiente |
| Stripe: dos enlaces de pago con redirección a `/gracias.html?session_id={CHECKOUT_SESSION_ID}` y clave restringida de lectura en Vercel como `STRIPE_SECRET_KEY` | Tú | Pendiente |
| Vercel Pro (el plan gratuito no permite uso comercial) | Tú | Pendiente |
| Primer análisis real con un pliego público y revisión de su calidad | Claude | Tras la clave |
| Conectar Google Ads en Supermetrics para leer resultados y volúmenes de búsqueda | Tú | Pendiente |

## 2. Campaña de Google Ads (búsqueda)

- **Tipo**: solo red de búsqueda. Sin Display ni socios de búsqueda.
- **Ubicación**: España, personas *ubicadas* en España. **Idioma**: español.
- **Presupuesto**: 9 €/día (≈270 € en 30 días).
- **Puja**: «Maximizar clics» con CPC máximo de 1,50 € la primera semana. Sin
  píxel de conversión todavía (exigiría banner de cookies); se mide con los
  registros del servidor y Stripe (apartado 4).
- **Horario**: lunes a viernes, 8:00-20:00. Quien licita busca en horario de oficina.
- **URL final**: `https://pliegoya.vercel.app/?utm_source=google&utm_medium=cpc&utm_campaign=prueba1`

Volúmenes de búsqueda: **sin medir**. Google Ads no está conectado en Supermetrics;
en cuanto lo conectes saco volúmenes y pujas reales y ajusto la lista.

### Grupos de anuncios y palabras clave (concordancia de frase y exacta)

| Grupo | Palabras clave |
|---|---|
| Memoria técnica | "memoria técnica licitación", "cómo hacer una memoria técnica", "memoria técnica concurso público", "redactar memoria técnica", [memoria técnica licitación ejemplo] |
| Análisis de pliegos | "analizar pliego licitación", "resumen pliego licitación", "leer pliego de condiciones", "requisitos licitación pública" |
| Solvencia y criterios | "solvencia técnica licitación", "criterios juicio de valor", "criterios de adjudicación licitación" |
| IA | "ia licitaciones", "inteligencia artificial licitaciones", "chatgpt memoria técnica" |

**Negativas (toda la campaña)**: empleo, trabajo, oposiciones, temario, curso,
máster, gratis pdf, wikipedia, definición, "qué es", boe, "plataforma de
contratación", "licitaciones abiertas", "perfil del contratante", tesis, tfg.

### Anuncio adaptable (títulos ≤30 caracteres, descripciones ≤90; comprobados)

Títulos:
1. Memoria técnica en minutos
2. Analiza el pliego gratis
3. Borrador de memoria: 79 €
4. Lee el pliego en 2 minutos
5. Solvencia, puntos y plazos
6. Con la página de cada dato
7. Ordenada por los criterios
8. ¿Te presentas? Decide ya
9. IA para licitaciones
10. Sin permanencia
11. Sube el PDF y listo
12. Memoria técnica licitación
13. Pliegos de obras y servicios
14. Riesgos del pliego a la vista
15. Plan Licitador 39 €/mes

Descripciones:
1. Sube el pliego y ve solvencia, reparto de puntos, plazos y riesgos, con su página.
2. Borrador de memoria técnica en el orden de los criterios que puntúan. 79 € + IVA.
3. Análisis gratis. Tú revisas, completas y firmas. La IA puede equivocarse: verifica.
4. Para pymes y autónomos que licitan. Sin permanencia. Factura con IVA desglosado.

Fija el título 1 o el 12 en la posición 1 para el grupo «Memoria técnica» y el 2
para «Análisis de pliegos». Nada de «gana licitaciones» ni cifras de éxito: no
las tenemos.

## 3. Canales gratuitos (sin correo en frío)

La LSSI prohíbe enviar correo comercial sin consentimiento, también a empresas.
Lo gratuito va por publicaciones propias:

**Publicación 1 (LinkedIn, tu perfil):**
> He construido una herramienta para quien se presenta a licitaciones públicas:
> subes el pliego en PDF y en un par de minutos ves la solvencia que piden, cómo
> se reparten los puntos, los plazos y los riesgos, cada dato con la página donde
> está para comprobarlo. El análisis es gratis. Si decides presentarte, redacta el
> borrador de la memoria técnica en el orden de los criterios que puntúan.
> Busco empresas que liciten y quieran probarlo con un pliego real y decirme qué
> falla: pliegoya.vercel.app

**Publicación 2 (con un caso):**
> Un pliego de limpieza de 60 páginas: ¿cuánto tardas en encontrar qué pesa la
> memoria técnica, si hay subrogación y dónde está la baja temeraria? Lo he
> probado con PliegoYa [añadir aquí un caso real cuando exista, con un pliego
> público y sin datos de ninguna empresa].

**Publicación 3 (aprendizaje):**
> Tres errores que excluyen ofertas en licitaciones y que se ven leyendo bien el
> pliego: meter en el sobre de juicio de valor datos que van en el de fórmulas,
> no acreditar la solvencia en la forma que pide el pliego y no revisar si hay
> subrogación de personal antes de calcular el precio. PliegoYa marca los tres.

Antes de publicar la 2, hay que tener un caso real: no se inventa.

## 4. Cómo se mide (sin cookies)

| Dato | De dónde sale |
|---|---|
| Clics, coste, CPC | Google Ads (Supermetrics, cuando lo conectes) |
| Análisis hechos y su coste en tokens | Registros del servidor: `{"evento":"analisis",...}` en Vercel |
| Memorias redactadas y su coste | Registros: `{"evento":"memoria",...}` |
| Pagos y abandonos de pago | Stripe: sesiones completadas frente a expiradas |
| Códigos entregados | Registros: `{"evento":"codigo",...}` |

Cada lunes hago el resumen: clics → análisis → intentos de pago → pagos, coste
por análisis y por pago, y la decisión según los criterios.

## 5. Riesgos de esta prueba

- **Calidad del análisis sin medir**: hasta la primera llamada real no sabemos si
  el análisis acierta. Lo primero con la clave es probar con 3 pliegos públicos
  y revisar cada dato a mano.
- **Tiempo de la memoria**: la función de Vercel corta a los 300 s (800 s en
  Pro). Por eso la memoria va con esfuerzo medio y un objetivo de 3.000-5.000
  palabras. Si aun así se corta, la siguiente versión la redacta apartado por
  apartado.
- **Dominio `.vercel.app`**: transmite menos confianza en un anuncio que un
  dominio propio. Si los clics llegan pero nadie analiza, es lo primero a cambiar.
