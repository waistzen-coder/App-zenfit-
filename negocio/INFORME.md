# Negocio operado por IA: investigación, selección y ejecución

Fecha: 11 de diciembre de 2026. Preparado por Claude para el titular de Waistzen.

## Resumen en un minuto

**Proyecto principal recomendado: PliegoYa**, una web que lee el pliego de una
licitación pública en dos minutos (requisitos, criterios con puntos, plazos,
riesgos y si merece la pena presentarse) y, por 79 € + IVA, redacta el borrador de
la memoria técnica ordenado según lo que puntúa la mesa.

Por qué este y no otro:

- **La demanda está probada con dinero**, no con opiniones: al menos diez empresas
  españolas ya cobran por esto (desde 31-39 €/mes en suscripción hasta 290 € + IVA
  por memoria con revisión humana) [6][9][12].
- **Los datos son públicos y gratuitos**: Hacienda publica todas las licitaciones
  de la Plataforma de Contratación en formato reutilizable [5].
- **Casi todo el trabajo lo hago yo**: producto, web, contenido, anuncios y
  soporte. Coste de producción ~1 € por cliente atendido.
- **El riesgo de dinero es pequeño**: la validación cuesta ~300 € y tiene criterios
  objetivos para abandonar.

El punto débil, dicho claro: **el mercado ya tiene competidores con IA lanzados
en 2025-2026**. No ganamos por ser los primeros, sino por precio por uso,
inmediatez y cita de página en cada dato. Si en la validación no se paga, se
abandona (criterios en el apartado 9).

**En paralelo, la vía más corta a la primera venta es Waistzen**, que ya está
construida: faltan dos ajustes tuyos en Shopify. Pero el modelo financiero
muestra algo que conviene saber antes de gastar en anuncios: **con un producto
de ~14 € de coste, cada pedido deja ~18,5 € antes de publicidad; si un pedido
cuesta más de eso en anuncios, cada venta pierde dinero** (apartado 6).

**Ya hecho en esta sesión**: investigación, puntuación de 41 oportunidades,
modelo financiero ejecutable, nombre y dominio comprobados, identidad visual,
precios, producto programado y probado, y web de venta.
**Lo que necesito de ti** está al final del apartado 10.

---

## 1. Objetivos progresivos y su viabilidad real

Ninguna cifra está garantizada. La columna de plazo es mi estimación con los
supuestos del modelo (apartado 6), no un resultado.

| Hito | Con qué | Plazo realista | Qué lo hace posible |
|---|---|---|---|
| Primera venta | Waistzen (ya hecha) o primera memoria de PliegoYa | 1-4 semanas | Activar contrareembolso y publicar tema; lanzar PliegoYa |
| 100 € de beneficio | PliegoYa: 2-3 memorias o 3 suscripciones | 1-2 meses | Margen ~90 % |
| 1.000 €/mes | PliegoYa escenario realista | mes 4-6 | ~20 suscriptores + ~10 memorias al mes |
| 3.000 €/mes | PliegoYa realista al mes 12 | ~12 meses | 60 suscriptores + 40 memorias |
| 5.000 €/mes | PliegoYa + segundo producto (accesibilidad o agencia) | 12-18 meses | Dos líneas con margen alto |
| 10.000 €/mes | PliegoYa optimista | 12-24 meses | 200 suscriptores, expansión a Portugal |
| 30.000 €/mes | Varias líneas + expansión LATAM | 24+ meses | Requiere equipo o partners |
| 100.000 €/mes de facturación | Solo verosímil con comercio electrónico a escala o SaaS con miles de clientes | 3+ años | Probabilidad baja; no lo planificaría hoy |

## 2. Qué puedo hacer yo realmente (comprobado hoy, no supuesto)

**Puedo hacerlo directamente, ya:**

- Investigar en internet (búsquedas), aunque solo puedo abrir páginas de unos
  pocos dominios permitidos en esta sesión.
- Programar, probar y versionar software en GitHub (este repositorio).
- Comprobar disponibilidad y precio de dominios (Vercel, solo lectura).
- Publicar páginas privadas para que tú las veas (artefactos de Claude).
- Leer tu correo de Gmail y preparar borradores; leer y crear archivos en Google
  Drive; leer tu calendario.
- Calcular modelos financieros y hojas de cálculo.

**Puedo hacerlo con tu autorización (lo tengo conectado, pero afecta a tu cuenta o
a terceros):**

- Desplegar la web en tu cuenta de Vercel (equipo `waistzen-coders-projects`).
- Comprar el dominio (11,90 $/año `pliegoya.com`).
- Enviar correos en tu nombre.
- Crear campañas en Meta, Google o TikTok a través de Supermetrics, una vez que
  inicies sesión en tus cuentas publicitarias desde Supermetrics.

**Puedo hacerlo si conectas una herramienta:**

- **Shopify**: la conexión pide volver a iniciar sesión. Sin ella no puedo tocar
  Waistzen.
- Stripe, PayPal, HubSpot, Mailchimp, Canva, Notion, Zapier, TikTok y otros
  conectores fallan porque la red de este entorno no les deja pasar. Se arregla
  añadiendo sus dominios a la red del entorno.

**Tienes que hacerlo tú (exige identidad, firma o dinero):**

- Darte de alta (autónomo o sociedad) y facturar con tu NIF.
- Crear la cuenta de Stripe y el enlace de pago.
- Activar el saldo de IA en Vercel (añadir una tarjeta) y poner un tope de gasto mensual.
- Activar el contrareembolso y publicar el tema en Shopify.
- Aprobar cualquier gasto.

## 3. Investigación de mercado: hechos verificados

Marco las cifras que vienen de un proveedor interesado o de una sola fuente.

**Comercio electrónico en España.** 29.296 M€ en el tercer trimestre de 2025,
+19,3 % interanual (CNMC) [1].

**Tejido empresarial.** 3.487.421 autónomos en julio de 2026 [2]; 2.956.165
pymes en abril de 2026 [3].

**Contratación pública.** Fue el 24,05 % del gasto público en 2024; el sector
público local concentra el 48 % de las licitaciones (OIReScon) [4]. Los datos de
la Plataforma de Contratación se descargan en ATOM, diarios o mensuales [5].

**Regulación con fecha (crea demanda, pero cambia):**

- Verifactu: 1/1/2027 sociedades, 1/7/2027 resto. Hacienda anunció el 5 de
  octubre un aplazamiento a 2028 que, a 13 de noviembre, no estaba en el BOE
  [15]. **Por eso no lo elijo como negocio principal**: la fecha puede moverse.
- Factura electrónica B2B: 6/10/2027 empresas de más de 8 M€, 6/10/2028 resto
  (RD 238/2026; varias fuentes, conviene confirmarlo en el BOE) [16].
- Accesibilidad (EAA, Ley 11/2023): obligatoria para comercio electrónico desde
  el 28/6/2025; el RD 143/2026 creó en febrero una unidad técnica de vigilancia
  que recoge denuncias de ciudadanos [17].
- Kit Digital: el plazo de solicitud terminó en 2025 [27]. La demanda
  subvencionada de webs se ha acabado.

**Canales de captación que se han estropeado:**

- Tráfico de Google a editores: -34 % entre diciembre de 2024 y diciembre de 2025
  (Chartbeat); -47 % de clics donde aparece una respuesta de IA (Pew) [26]. Los
  negocios de blog y afiliación SEO salen peor puntuados por esto.
- YouTube aclaró en julio de 2026 su política de contenido repetitivo y en enero
  cerró 16 canales con 35 M de suscriptores [25]. Riesgo alto para canales hechos
  en serie con IA.
- Correo comercial en frío: la LSSI lo prohíbe sin consentimiento o relación
  previa; la AEPD lo sanciona también cuando se dirige a empresas [21]. **Toda
  captación B2B que propongo evita el correo en frío.**

**Mercados saturados que parecían oportunidades:**

- Formularios de contrareembolso: EasySell tiene más de 900 reseñas y Releasit
  es gratis hasta 60 pedidos/mes [23].
- Confirmación de pedidos por WhatsApp: más de 15 apps de 1 a 15 $/mes [23].
  Esto descarta vender como producto lo que construimos para Waistzen.

**Costes de herramientas que afectan a los márgenes:**

- API de Claude Opus 5.5: 4 $ por millón de tokens de entrada y 20 $ de salida
  [34]. Analizar un pliego de ~60.000 tokens cuesta ~0,40 €; una memoria, ~1,20 €.
- WhatsApp Business en España: ~0,0585 € por mensaje de marketing y ~0,0166 € por
  mensaje de servicio (fuentes secundarias; Meta publica la tarifa oficial) [22].
- App Store de Shopify: 0 % de comisión sobre el primer millón de dólares de
  por vida, 15 % después [28].
- Vender productos digitales a toda la UE con IVA resuelto: Lemon Squeezy y
  Paddle cobran ~5 % + 0,50 $ y actúan como vendedor registrado [29].

## 4. Las 41 oportunidades puntuadas

Puntuación sobre 100 con tus pesos: beneficio 20, automatización 20, demanda 15,
rapidez 10, escala 10, inversión baja 10, competencia 5, recurrencia 5, riesgo 5.
En competencia y riesgo, más puntos = menos competencia o menos riesgo.
**Las puntuaciones son mi juicio razonado sobre las fuentes**, no una medición.
Los datos están en `negocio/oportunidades.json`.

| # | Oportunidad | Ben | Aut | Dem | Rap | Esc | Inv | Comp | Rec | Rie | **Total** |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 1 | IA para licitaciones: pliegos y memoria técnica | 15 | 17 | 12 | 6 | 8 | 9 | 1 | 5 | 4 | **77** |
| 2 | Agencia de agentes de IA para pymes locales | 15 | 13 | 13 | 7 | 6 | 9 | 3 | 5 | 3 | **74** |
| 3 | Alertas de licitaciones por sector con IA | 11 | 18 | 11 | 5 | 7 | 9 | 1 | 5 | 5 | **72** |
| 4 | Accesibilidad (EAA) para tiendas online | 13 | 15 | 10 | 6 | 7 | 9 | 3 | 4 | 3 | **70** |
| 5 | Recepcionista de voz IA para clínicas | 15 | 13 | 12 | 5 | 6 | 8 | 3 | 5 | 2 | **69** |
| 6 | Webs con IA para negocios locales | 11 | 14 | 12 | 8 | 5 | 10 | 1 | 4 | 4 | **69** |
| 7 | Newsletter de pago B2B de nicho | 9 | 17 | 9 | 5 | 6 | 10 | 3 | 5 | 4 | **68** |
| 8 | Leads para reformistas e instaladores | 13 | 13 | 12 | 6 | 7 | 7 | 3 | 4 | 3 | **68** |
| 9 | Creatividades de anuncio UGC con IA | 11 | 14 | 12 | 8 | 6 | 9 | 2 | 3 | 3 | **68** |
| 10 | Subvenciones con IA (BDNS), cobro a éxito | 12 | 15 | 11 | 5 | 7 | 9 | 2 | 3 | 3 | **67** |
| 11 | Automatizaciones n8n/Make para pymes | 12 | 12 | 11 | 7 | 5 | 10 | 2 | 4 | 4 | **67** |
| 12 | Informes de rentabilidad para tiendas Shopify | 10 | 16 | 9 | 5 | 7 | 9 | 2 | 5 | 4 | **67** |
| 13 | Escalar Waistzen (un producto, ES/PT/IT) | 15 | 12 | 11 | 10 | 9 | 4 | 2 | 1 | 2 | **66** |
| 14 | Plantillas Excel/Sheets para autónomos | 6 | 19 | 9 | 9 | 5 | 10 | 2 | 1 | 5 | **66** |
| 15 | Contenido de LinkedIn para profesionales | 9 | 13 | 10 | 8 | 5 | 10 | 2 | 5 | 4 | **66** |
| 16 | Traducción de tiendas a PT, IT, FR | 10 | 16 | 10 | 7 | 6 | 9 | 2 | 2 | 4 | 66 |
| 17 | Chatbot de atención para tiendas | 9 | 15 | 10 | 6 | 7 | 9 | 1 | 5 | 4 | 66 |
| 18 | API de datos públicos para desarrolladores | 9 | 18 | 7 | 3 | 8 | 9 | 3 | 5 | 4 | 66 |
| 19 | Calculadora de rentabilidad contrareembolso | 8 | 17 | 8 | 5 | 7 | 9 | 2 | 5 | 4 | 65 |
| 20 | Confirmación COD por WhatsApp (app) | 7 | 18 | 10 | 5 | 7 | 8 | 1 | 5 | 4 | 65 |
| 21 | Redes sociales con IA para comercios | 10 | 13 | 12 | 7 | 5 | 9 | 1 | 5 | 3 | 65 |
| 22 | Fotografía de producto con IA | 8 | 16 | 10 | 8 | 6 | 10 | 1 | 2 | 4 | 65 |
| 23 | Directorio especializado de pago | 8 | 16 | 8 | 5 | 7 | 10 | 3 | 4 | 4 | 65 |
| 24 | Verifactu: comparador con afiliación | 9 | 17 | 9 | 7 | 6 | 10 | 2 | 2 | 3 | 65 |
| 25 | Bases de datos comerciales B2B | 10 | 16 | 10 | 6 | 7 | 9 | 2 | 4 | 0 | 64 |
| 26 | Guía o curso de contrareembolso en España | 8 | 17 | 8 | 8 | 6 | 10 | 2 | 1 | 4 | 64 |
| 27 | Comparador de software para pymes | 9 | 16 | 9 | 4 | 7 | 10 | 2 | 3 | 4 | 64 |
| 28 | Extensión de navegador de nicho | 7 | 17 | 7 | 4 | 7 | 10 | 3 | 4 | 4 | 63 |
| 29 | Programmatic SEO con datos abiertos | 8 | 17 | 8 | 3 | 8 | 10 | 3 | 2 | 4 | 63 |
| 30 | Plantillas de productividad internacionales | 5 | 19 | 8 | 8 | 6 | 10 | 1 | 1 | 5 | 63 |
| 31 | Comunidad de pago para dropshippers | 9 | 13 | 8 | 6 | 6 | 10 | 2 | 5 | 3 | 62 |
| 32 | Motor de testeo de productos DTC | 15 | 12 | 10 | 8 | 9 | 3 | 2 | 1 | 2 | 62 |
| 33 | Tiendas contrareembolso llave en mano | 9 | 13 | 9 | 8 | 4 | 10 | 2 | 1 | 3 | 59 |
| 34 | Licencia del formulario contrareembolso | 5 | 19 | 7 | 8 | 4 | 10 | 1 | 1 | 4 | 59 |
| 35 | Software Verifactu propio | 13 | 14 | 10 | 2 | 8 | 5 | 1 | 5 | 1 | 59 |
| 36 | Blog de afiliación SEO | 7 | 16 | 9 | 2 | 6 | 10 | 2 | 3 | 3 | 58 |
| 37 | Canal de YouTube sin aparecer, con IA | 9 | 14 | 9 | 3 | 8 | 9 | 2 | 2 | 2 | 58 |
| 38 | Print on demand de nicho | 6 | 15 | 9 | 7 | 6 | 9 | 1 | 1 | 4 | 58 |
| 39 | Marca propia en Amazon o Miravia | 13 | 10 | 11 | 5 | 8 | 3 | 2 | 2 | 2 | 56 |
| 40 | Distribución B2B de fabricantes españoles | 12 | 9 | 9 | 4 | 8 | 4 | 3 | 3 | 3 | 55 |
| 41 | Reventa con arbitraje (Wallapop, Vinted) | 7 | 8 | 9 | 8 | 4 | 8 | 2 | 1 | 3 | 50 |

Empates a 66: entran en las 15 mejores las de más rapidez de ingresos (Waistzen,
plantillas, LinkedIn).

## 5. Las 15 mejores en profundidad

Lo marcado como **supuesto** no tiene fuente verificada en esta investigación;
al lado digo cómo comprobarlo.

### 5.1 IA para licitaciones: PliegoYa (77/100)

| | |
|---|---|
| Qué es | Web: subes el pliego (PDF) y en ~2 min ves solvencia exigida, criterios con puntos, plazos, garantías, riesgos y una lista de «¿me presento?». Por 79 € + IVA, borrador de memoria técnica ordenado por criterios. |
| Problema | Leer 50-150 páginas y redactar la memoria. Un proveedor dice que una memoria típica lleva 20-40 h [8] (dato del propio proveedor). |
| Cliente | Pymes y autónomos que licitan servicios (limpieza, mantenimiento, formación, eventos, obra menor) y consultoras pequeñas. |
| Evidencia de demanda | Al menos 10 empresas cobrando: Tendios desde 31 €/mes y 600 € o 1 % por ayuda en una oferta [6]; El Vínculo 39 €/mes [9]; Pliego Claro 290 € + IVA por memoria con revisión humana [12]. Existen consultoras dedicadas solo a memorias [14]. |
| Competidores | Tendios, Jorpex, Licitaciones.es, Telicita, laLicita.ai, Licita-ia, Licitabot, El Vínculo, Licitados, LICITAI, Pliego Claro [6]-[13]. |
| Precios del mercado | 31-39 €/mes en suscripción; 290 € + IVA por memoria; 600 € o 1 % del presupuesto por ayuda. |
| Coste inicial | ~150 € (dominio, textos legales, pruebas de API). |
| Gastos mensuales | ~60 € fijos + ~0,40 € por análisis y ~1,20 € por memoria [34] + anuncios. |
| Margen bruto | ~88-90 % (modelo). |
| Beneficio neto potencial | 594 / 3.241 / 10.767 €/mes al mes 12 (pesimista / realista / optimista). |
| Primera venta | 2-4 semanas después de publicar (supuesto). |
| Dificultad | Media. El producto ya está programado; lo difícil es la calidad y la captación. |
| Automatización | ~90 %. |
| Tus horas | 2-4 h/semana. |
| Herramientas | Vercel, API de Claude, Stripe, Google Ads, Search Console. |
| Barreras | Confianza; calidad de redacción; competidores con financiación. |
| Riesgos | Memorias genéricas que no puntúan; errores en requisitos (se mitiga citando página y avisando); saturación. |
| Captación | Anuncios de búsqueda por intención («memoria técnica licitación», «analizar pliego»); análisis gratis como gancho; páginas por sector; acuerdos con gestorías y asociaciones. Sin correo en frío. |
| Ventaja | Pago por uso sin suscripción, entrega inmediata, cita de página en cada dato, 79 € frente a 290 €. |
| Fuentes | [4][5][6][8][9][12][14][34] |

### 5.2 Agencia de agentes de IA para pymes locales (74/100)

| | |
|---|---|
| Qué es | Montar y mantener un asistente que contesta WhatsApp, web y teléfono, da citas y resuelve dudas. Alta + cuota. |
| Problema | Llamadas y mensajes que nadie atiende; citas perdidas. |
| Cliente | Clínicas, fisios, peluquerías, talleres, academias. |
| Evidencia | Recepcionistas IA de 50-300 $/mes en EE. UU.; £150-800/mes en clínicas dentales del Reino Unido [18]; las ausencias cuestan 2.500-7.500 €/mes a una clínica privada [19]. |
| Competidores | CloudTalk, Retell, ElevenLabs Agents, AInora; centralitas con IA (Zerovoz, Fonvirtual, Ringover) [18]. |
| Precios | 120-350 €/mes estimado en España (fuente sin respaldo) [18]. Propuesta: 490 € alta + 149 €/mes. |
| Coste inicial | ~200 €. |
| Gastos mensuales | ~80 € + ~35 € por cliente en minutos, mensajes y API (supuesto: medirlo con el primer cliente). |
| Margen bruto | ~75 %. |
| Beneficio neto potencial | 369 / 1.436 / 3.766 €/mes al mes 12. |
| Primera venta | 2-6 semanas, por contactos. |
| Dificultad | Media. |
| Automatización | ~65 %: vender y arrancar con cada cliente es trabajo humano. |
| Tus horas | 6-10 h/semana. |
| Herramientas | Plataforma de voz (Retell, Vapi o ElevenLabs), WhatsApp Business [22], calendario. |
| Barreras | Confianza local; integración con el software de citas. |
| Riesgos | Datos de salud (RGPD, categoría especial), dependencia de proveedores, LSSI [21]. |
| Captación | Visitas y llamadas en tu ciudad, demo en vivo, referidos. |
| Ventaja | Montaje en horas; precio por debajo de una centralita con agente. |
| Fuentes | [18][19][20][21][22] |

### 5.3 Alertas de licitaciones por sector (72/100)

| | |
|---|---|
| Qué es | Correo diario con las licitaciones de tu sector y provincia, resumen de 5 líneas y «encaja / no encaja». |
| Evidencia | Varios servicios cobran por esto; la propia Plataforma lo da gratis con un correo diario [6]. |
| Competidores | PLACSP (gratis), Tendios, Jorpex, Licitaciones.es, Telicita, Infoconcurso, Gobierto [6]. |
| Precio de mercado | Desde 31 €/mes [6]. |
| Costes | ~100 € inicial; ~40 €/mes + céntimos de API por resumen. |
| Margen / neto | ~90 % / 300-3.000 €/mes (supuesto). |
| Primera venta / automatización / horas | 4-8 semanas / 95 % / 1-2 h. |
| Riesgos | Compite con lo gratuito; usuarios reportan retrasos en los ficheros públicos [5]. |
| Decisión | **No va solo: entra como parte del plan de PliegoYa**. |

### 5.4 Accesibilidad (EAA) para tiendas online (70/100)

| | |
|---|---|
| Qué es | Auditoría automática + revisión con IA + lista de correcciones para tiendas Shopify o WooCommerce; vigilancia mensual. |
| Evidencia | Obligación desde el 28/6/2025; unidad de vigilancia desde febrero de 2026; sanciones que pueden llegar a retirar la web [17]. |
| Cliente | Tiendas que no sean microempresas (hay que confirmar en la ley el alcance exacto de la exención). |
| Competidores | Capas automáticas tipo accessiBe o UserWay, consultoras y agencias. |
| Precios | Sin verificar (supuesto: auditoría 490 €, vigilancia 59 €/mes). Comprobar con 5 presupuestos de consultoras. |
| Neto potencial | 429 / 2.305 / 7.470 €/mes al mes 12. |
| Primera venta / automatización / horas | 3-6 semanas / 75 % / 3-5 h. |
| Riesgos | Responsabilidad si sancionan al cliente; muchos posibles clientes están exentos. |
| Captación | Auditoría gratis de la portada como gancho; acuerdos con agencias Shopify. |
| Fuentes | [17] |

### 5.5 Webs con IA para negocios locales (69/100)

| | |
|---|---|
| Qué es | Web de una página + ficha de Google + mantenimiento, entregada en 48 h. |
| Evidencia | Demanda general alta; pero el Kit Digital, que pagaba muchas de estas webs, cerró en 2025 [27]. |
| Precios | Supuesto: 300-900 € + 15-39 €/mes. Comprobar en Malt y Fiverr. |
| Neto / automatización / horas | 300-2.000 €/mes / 70 % / 5-8 h. |
| Riesgos | Competencia enorme y precios a la baja. |

### 5.6 Recepcionista de voz IA para clínicas (69/100)

Es la versión vertical del 5.2. Mismo modelo, mayor precio posible (las clínicas
del Reino Unido pagan £150-800/mes más £500-3.000 de alta [18]) y mayor riesgo
legal por datos de salud. Integración con software dental (Gesden, Clinic Cloud)
[18]. Lo dejo como especialización de la agencia, no como negocio aparte.

### 5.7 Creatividades de anuncio estilo UGC con IA (68/100)

| | |
|---|---|
| Qué es | Paquetes de vídeos cortos para anuncios de tiendas, hechos con IA y guion de conversión. |
| Evidencia | Un creador humano cobra 150-500 $ por vídeo; las herramientas de IA, 1-15 $ por vídeo [31]. |
| Precios | Supuesto: 5 vídeos por 199-399 €. |
| Neto / automatización / horas | 500-3.000 €/mes / 80 % / 4-6 h. |
| Riesgos | Las herramientas son autoservicio y baratas: el cliente puede hacerlo solo. Normas de Meta sobre contenido generado. |
| Ventaja propia | Sabes vender contrareembolso en España: guiones que ya probaste. |

### 5.8 Leads para reformistas e instaladores (68/100)

| | |
|---|---|
| Qué es | Webs locales de captación (p. ej. «aire acondicionado en Alcalá») que venden cada solicitud a profesionales. |
| Evidencia | Habitissimo cobra por solicitud según trabajo y zona [33]; precio exacto en España no verificado. |
| Neto / automatización / horas | 500-4.000 €/mes / 70 % / 3-5 h. |
| Riesgos | Consentimiento RGPD del que pide presupuesto; calidad de los contactos; dependencia de Google. |

### 5.9 Newsletter de pago B2B de nicho (68/100)

| | |
|---|---|
| Qué es | Boletín semanal de pago, p. ej. «licitaciones de limpieza esta semana». |
| Evidencia | Mediana de 10 $/mes y conversión a pago del 0,62 % (beehiiv, datos propios) [32]. |
| Lectura honesta | Con esa conversión hacen falta ~10.000 suscriptores gratis para ~60 de pago. **Mejor como canal de captación de PliegoYa que como negocio.** |

### 5.10 Subvenciones con IA (67/100)

| | |
|---|---|
| Qué es | Buscador que cruza el perfil de la empresa con las convocatorias de la BDNS y prepara la solicitud; cobro a éxito. |
| Evidencia | La BDNS tiene API pública en JSON [30]; ya hay extractores comerciales a 3 $ por 1.000 resultados [30]. |
| Riesgos | Cobro a éxito = meses hasta cobrar; requisitos legales de cada convocatoria. |
| Decisión | Buena segunda línea para PliegoYa (mismo cliente, mismo tipo de datos). |

### 5.11 Automatizaciones n8n/Make para pymes (67/100)

Proyecto a medida (supuesto: 500-3.000 €) + mantenimiento. Automatización 60 %;
exige reuniones con el cliente. Sin fuentes de precio verificadas.

### 5.12 Informes de rentabilidad para tiendas Shopify (67/100)

Panel que cruza ventas, anuncios, envíos y **rechazos de contrareembolso**, que
las apps de beneficio genéricas no tratan bien (supuesto: comprobar sus fichas).
Automatización 90 %. Útil primero para Waistzen; después, app.

### 5.13 Escalar Waistzen (66/100)

| | |
|---|---|
| Qué es | La tienda de un producto que ya tienes (ventosas con luz roja, 49,95 €), con contrareembolso propio. |
| Evidencia | Tienda construida y probada (117 comprobaciones en este repo). El contrareembolso es habitual en dropshipping en España, con rechazos del 15-25 % según blogs del sector de baja fiabilidad [24]. |
| Margen por pedido | ~18,5 € antes de anuncios con coste de producto supuesto de 14 € (modelo). **Ese es el coste máximo por pedido en anuncios.** |
| Neto potencial | -506 / -418 / +4.849 €/mes al mes 12: solo es rentable con anuncios baratos y pocos rechazos. |
| Primera venta | Días, en cuanto actives el contrareembolso y publiques el tema. |
| Tus horas | 5-10 h/semana (proveedor, incidencias, devoluciones). |
| Riesgos | Afirmaciones de salud del producto; anuncios rechazados; rechazos en puerta. |
| Qué haría | Subir el ticket (packs de 2-3, protección de envío), probar con 200 € y parar si el coste por pedido supera 18 €. |

### 5.14 Plantillas de Excel/Sheets para autónomos (66/100)

| | |
|---|---|
| Qué es | Control de IVA trimestral, facturas, gastos y cuota de autónomos en una hoja. |
| Evidencia | 3,49 millones de autónomos [2]. Precio y volumen no verificados. |
| Neto / automatización / horas | 50-800 €/mes / 98 % / 1 h. |
| Ventaja | Se puede vender **mañana con 0 €** desde tu tienda Shopify con productos digitales. |

### 5.15 Contenido de LinkedIn para profesionales (66/100)

Servicio mensual (supuesto: 150-400 €/mes por cliente). Automatización 70 %,
venta personal. Mercado lleno de freelancers. No lo priorizo.

## 6. Escenarios financieros de los finalistas

Calculados con `python3 negocio/modelo.py`. Todos los supuestos están arriba
del script: cambia uno y se recalcula. Importes sin IVA. El IRPF es una
simplificación al 20 % efectivo; el real depende de tus otras rentas. **No incluye
la cuota de autónomo**, que pagas una vez sea cual sea el negocio.

### PliegoYa (IA para licitaciones)

Supuestos: plan Licitador 39 €/mes, memoria 79 €, 12 análisis por suscriptor,
análisis gratis como gancho, anuncios 300/500/1.200 €/mes, reembolsos 3 %.

| | pesimista | realista | optimista |
|---|---:|---:|---:|
| Facturación mes 12 | 1.375 € | 5.500 € | 17.280 € |
| Publicidad (CAC) | 300 € | 500 € | 1.200 € |
| Producción (API) | 204 € | 616 € | 1.704 € |
| Comisiones de pago | 27 € | 108 € | 339 € |
| Devoluciones | 41 € | 165 € | 518 € |
| Software | 60 € | 60 € | 60 € |
| Beneficio antes de IRPF | 743 € | 4.052 € | 13.458 € |
| IRPF estimado (20 %) | 149 € | 810 € | 2.692 € |
| **Beneficio neto mes 12** | **594 €** | **3.241 €** | **10.767 €** |
| Caja acumulada 12 meses | 1.820 € | 16.969 € | 59.350 € |
| Inversión máxima (peor caja) | 688 € | 351 € | 210 € |
| Primer mes en positivo | 5 | 3 | 2 |
| Mes en que se recupera lo invertido | 9 | 4 | 3 |

Hay un cuarto escenario que el modelo no pinta: **nadie paga**. Entonces se
pierde lo que se gaste hasta el criterio de abandono (~300-500 €) y el tiempo.

### Agencia de agentes de IA

Supuestos: 490 € de alta, 149 €/mes, 35 €/mes de coste por cliente, 4 % de bajas
al mes.

| | pesimista | realista | optimista |
|---|---:|---:|---:|
| Facturación mes 12 | 845 € | 2.536 € | 6.341 € |
| **Beneficio neto mes 12** | **369 €** | **1.436 €** | **3.766 €** |
| Caja acumulada 12 meses | 1.687 € | 9.237 € | 25.447 € |
| Inversión máxima | 294 € | 280 € | 280 € |
| Recuperación | mes 6 | mes 2 | mes 2 |

### Accesibilidad (EAA)

Supuestos: auditoría 490 €, vigilancia 59 €/mes.

| | pesimista | realista | optimista |
|---|---:|---:|---:|
| Facturación mes 12 | 844 € | 3.435 € | 10.600 € |
| **Beneficio neto mes 12** | **429 €** | **2.305 €** | **7.470 €** |
| Caja acumulada 12 meses | 1.307 € | 12.217 € | 42.022 € |
| Inversión máxima | 505 € | 225 € | 160 € |
| Recuperación | mes 9 | mes 4 | mes 2 |

### Waistzen

Supuestos: 49,95 € PVP, 60 % contrareembolso con 5 € de recargo, **coste de
producto 14 € (supuesto: pon el real)**, envío 4,50 €, comisión de reembolso
1,50 €, rechazo 25/18/12 %, coste por pedido en anuncios 28/20/15 €.

| | pesimista | realista | optimista |
|---|---:|---:|---:|
| Facturación mes 12 | 1.445 € | 9.508 € | 47.598 € |
| Publicidad | 1.120 € | 5.000 € | 18.000 € |
| Producto, envíos y rechazos | 761 € | 4.782 € | 23.064 € |
| **Beneficio neto mes 12** | **-506 €** | **-418 €** | **4.849 €** |
| Caja acumulada 12 meses | -3.597 € | -3.023 € | 31.275 € |

Margen por pedido antes de anuncios: 16,75 € con 25 % de rechazo, 18,55 € con
18 %, 20,10 € con 12 %. **Por encima de ese coste por pedido, cada venta pierde
dinero.** Es la cifra que hay que vigilar en el administrador de anuncios.

Las tablas completas, con comisiones y devoluciones, están en
`negocio/escenarios.md`.

## 7. Qué se puede construir con cada presupuesto

| Presupuesto | Qué haría | Por qué |
|---|---|---|
| 0 € | Plantillas para autónomos vendidas desde tu tienda Shopify; preventa de PliegoYa a contactos | Solo usa lo que ya pagas |
| 100 € | PliegoYa publicado (dominio, Vercel Pro, API) con captación orgánica y partners | Producto ya programado |
| 300 € | Lo anterior + un mes de anuncios de búsqueda para validar (~250 €) | Prueba de pago real |
| 500 € | PliegoYa validado dos meses + prueba de Waistzen con 200 € para medir el coste por pedido | Dos experimentos baratos |
| 1.000 € | PliegoYa + Waistzen con 600 € en tres creatividades | Decide con datos cuál escalar |
| 3.000 € | PliegoYa con campañas continuas y contenido por sector; agencia de IA en un vertical | Segunda línea recurrente |
| 5.000 € | Lo anterior + PliegoYa en Portugal o subvenciones como segunda línea | Expansión con el mismo producto |

## 8. Selección

| Categoría | Elegido | Motivo |
|---|---|---|
| Dinero rápido | **Waistzen** | Ya construida; primera venta en días. Vigilar el coste por pedido. |
| Ingresos recurrentes | **PliegoYa** | Suscripción con margen ~90 %. |
| Automatización casi completa | **PliegoYa** | ~90 % del trabajo lo hace la IA. |
| Sin inversión | **Plantillas para autónomos** | Se venden desde tu tienda actual. |
| Escalar a largo plazo | **PliegoYa** | España → Portugal → países con datos de contratación abiertos (por verificar). |
| Hasta 1.000 € | **PliegoYa** con validación pagada | Riesgo acotado. |
| Hasta 5.000 € | **PliegoYa + agencia de IA vertical** | Dos líneas recurrentes. |

**Los tres mejores modelos globales:**

| | PliegoYa | Agencia de agentes IA | Accesibilidad EAA |
|---|---|---|---|
| Puntuación | 77 | 74 | 70 |
| Beneficio neto mes 12 (realista) | 3.241 € | 1.436 € | 2.305 € |
| Automatización | 90 % | 65 % | 75 % |
| Tus horas | 2-4 h | 6-10 h | 3-5 h |
| Demanda probada con precios publicados | Sí, varios | Sí (sobre todo fuera de España) | Obligación legal; precios sin verificar |
| Competencia | Alta | Media | Media |
| Riesgo principal | Saturación | Venta y RGPD | Responsabilidad y exenciones |

**Recomendación: PliegoYa como proyecto principal**, Waistzen como caja rápida si
el coste por pedido lo permite, y la agencia de IA o la accesibilidad como
segunda línea solo cuando PliegoYa supere los 1.000 €/mes.

## 9. Validación antes de invertir, y criterios para seguir o abandonar

**Prueba 1: ¿alguien paga por PliegoYa? (4 semanas, ≤300 €)**

1. Publicar la web con el análisis gratis y la memoria a 79 €.
2. Anuncios de búsqueda en España con 8-10 €/día en términos de intención:
   «memoria técnica licitación», «cómo hacer una memoria técnica», «analizar
   pliego», «requisitos solvencia licitación».
3. Medir: visitas, análisis hechos, clics en «comprar memoria», pagos.

| Resultado a 4 semanas | Decisión |
|---|---|
| ≥5 memorias pagadas o ≥3 suscripciones | **Seguir**: subir a 500 €/mes de anuncios y crear páginas por sector |
| 1-4 pagos y ≥100 análisis gratis | **Ajustar**: precio (49 €), mensaje y sector; 4 semanas más |
| 0 pagos y <50 análisis | **Abandonar** PliegoYa; pasar a la agencia de IA o a la accesibilidad |

**Prueba 2: ¿Waistzen es rentable? (2-3 semanas, ≤200 €)**

| Resultado | Decisión |
|---|---|
| Coste por pedido < 15 € y rechazo < 20 % | Escalar poco a poco |
| 15-18 € | Subir ticket (packs, protección de envío) antes de escalar |
| > 18 € | Parar: cada pedido pierde dinero |

Sin testimonios inventados, sin «X empresas confían en nosotros» y sin promesas
de adjudicación. La web de PliegoYa avisa de que la IA puede equivocarse y de que
hay que revisar el pliego.

## 10. Ejecución: lo que ya está hecho

- **Nombre: PliegoYa.** `pliegoya.com` disponible a 11,90 $/año y `pliegoya.es`
  disponible (comprobado hoy en el registro). Descartados por ocupados:
  pliegia, adjudicalo, licitaya, concursia, adjudika, adjudicia, licitapro.
  **Falta comprobar la marca** en la OEPM y la EUIPO: desde aquí no llego a esas
  webs.
- **Identidad**: azul de expediente oficial, blanco de papel y un rosa de
  subrayador para lo que puntúa. Tipografía Hanken Grotesk.
- **Precios**: análisis gratis; borrador de memoria 79 € + IVA; plan Licitador
  39 €/mes + IVA (análisis ilimitados razonables y 2 memorias al mes).
- **Producto programado** en `pliegoya/`: lectura del PDF en el navegador,
  análisis estructurado con citas de página, borrador de memoria en streaming,
  códigos de acceso para memorias pagadas (7 días y hasta 3 intentos), límites
  contra abuso y 12 pruebas automáticas que pasan. Probado también de punta a
  punta en un navegador con un pliego ficticio en PDF y el modelo simulado:
  falta la primera llamada real a Claude, que necesita tu clave.
- **Web de venta** en `pliegoya/public/index.html` y textos legales en
  `pliegoya/public/legal.html`, con los campos que debes completar marcados.
  Cómo publicarla y cobrar: `pliegoya/README.md`.
- **Publicada** en https://pliegoya.vercel.app (proyecto «pliegoya» de tu
  Vercel), sin dominio propio por ahora.
- **Cobro automático**: tras pagar en Stripe, la web comprueba el pago y entrega
  el código al momento; el análisis y los datos de empresa no se pierden al ir a
  pagar.
- **Kit de lanzamiento** en `negocio/lanzamiento.md`: campaña de Google Ads,
  publicaciones propias y cómo se mide la prueba sin cookies.

**Lo que necesito de ti, por orden:**

1. Decir si apruebas PliegoYa como proyecto principal.
2. Activar el saldo de IA en Vercel: añadir una tarjeta en AI Gateway (lo pide
   Vercel para usar su saldo gratuito) y poner un tope de gasto mensual en
   AI Gateway → Budgets (p. ej. 50 $). No hace falta cuenta en Anthropic: la web
   ya llega a Claude por la pasarela de IA de Vercel.
3. Crear la cuenta de Stripe, dos enlaces de pago (memoria 79 € y plan 39 €/mes)
   y una clave restringida de lectura (pasos en `pliegoya/README.md`).
4. Pasar Vercel al plan Pro cuando empieces a cobrar; el dominio, más adelante.
5. Darme tu nombre o razón social, NIF, dirección y correo para el aviso legal.
6. Para Waistzen: volver a conectar Shopify, activar el contrareembolso en
   Ajustes → Pagos y publicar el tema; y decirme el coste real del producto.

## Fuentes

1. CNMC, comercio electrónico 3T 2025: https://cnmc.es/prensa/datos-comercio-electronico-3T-2025-20260424
2. Ministerio de Trabajo, autónomos julio 2026: https://www.mites.gob.es/estadisticas/AUT/AUT_07_2026.pdf
3. Ipyme, Cifras PYME abril 2026: https://ipyme.org/Publicaciones/Cifras%20PYME/CifrasPyme_abril_2026.pdf
4. OIReScon, Informe anual de supervisión 2025: https://www.hacienda.gob.es/rsc/oirescon/informe-anual-supervision-2025/ias2025-resumen-ejecutivo-es.pdf
5. Hacienda, datos abiertos de licitaciones: https://www.hacienda.gob.es/es-ES/GobiernoAbierto/Datos%20Abiertos/Paginas/LicitacionesContratante.aspx y especificación: https://www.hacienda.gob.es/Documentacion/Publico/D.G.%20PATRIMONIO/Plataforma_Contratacion/especificacion-sindicacion-1-3.pdf
6. Jorpex, comparativas (es competidor: dato interesado): https://jorpex.com/es/compare/tendios-alternativa/ y https://jorpex.com/es/compare/alertas-licitaciones-comparativa/
7. laLicita.ai: https://lalicita.ai/
8. Licita-ia: https://licita-ia.com/
9. El Vínculo: https://el-vinculo.com/analisis-de-pliegos-con-ia
10. Licitados: https://licitados.com/analisis-de-pliegos
11. LICITAI: https://licitacionesia.com/
12. Pliego Claro: https://pliego-claro.github.io/
13. Licitabot: https://licitabot.net/
14. Diario de Avisos, memorias técnicas: https://diariodeavisos.elespanol.com/canariasenred/la-importancia-de-las-memorias-tecnicas-en-las-licitaciones-de-obra-publica-mucho-mas-que-una-cuestion-de-precio/
15. Verifactu: https://insovi.com/publicaciones/verifactu-aplazamiento-pendiente-plazos-2027/ y https://www.qubiq.es/blog/blog-10/moratoria-verifactu-pyme-519
16. Factura electrónica B2B: https://www.wolterskluwer.com/es-es/expert-insights/factura-electronica-obligatoria-que-es-plazos
17. Accesibilidad: https://www.cuatrecasas.com/es/global/propiedad-intelectual/art/claves-proxima-entrada-vigor-ley-accesibilidad-espana , https://www.boe.es/eli/es/rd/2026/02/25/143 y https://www.legalitas.com/actualidad/european-accessibility-act
18. Precios de recepcionistas IA: https://www.wellnessliving.com/blog/virtual-receptionist-pricing-costs-models/ , https://www.javadex.es/blog/asistente-voz-ia-clinicas-dentales-centros-medicos-2026 y https://ainora.lt/es/blog/recepcionista-virtual-ia-clinicas-dentales-espana-2026
19. Vozpópuli, ausencias en clínicas: https://www.vozpopuli.com/sanitatem/las-ausencias-a-citas-medicas-cuestan-hasta-7500-euros-al-mes-a-las-clinicas-privadas.html
20. Mercado de recepcionistas IA: https://scoop.market.us/ai-receptionist-market-news/
21. AEPD, comunicaciones comerciales (LSSI art. 21): https://www.aepd.es/documento/a-00239-2014.pdf
22. Meta, precios de WhatsApp Business: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
23. App Store de Shopify: https://apps.shopify.com/easy-order-form , https://apps.shopify.com/releasit-cod-order-form , https://apps.shopify.com/confirmaya-1 , https://apps.shopify.com/cod-confirm-3
24. Contrareembolso: https://www.shopify.com/es/blog/envio-pago-contrareembolso y (baja fiabilidad) https://www.andreybusiness.com/espana/blog/la-verdad-del-dropshipping-contrareembolso-en-espana-2026
25. YouTube: https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/ y https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
26. Tráfico de Google: https://www.neowin.net/news/report-ai-overviews-are-crushing-small-publishers-as-google-search-traffic-drops-60 y https://www.searchenginejournal.com/google-ai-overviews-impact-on-publishers-how-to-adapt-into-2026/556843/
27. Kit Digital: https://espanadigital.gob.es/lineas-de-actuacion/programa-kit-digital
28. Shopify, comisión de apps: https://shopify.dev/docs/apps/launch/distribution/revenue-share
29. Lemon Squeezy, IVA: https://docs.lemonsqueezy.com/help/payments/sales-tax-vat
30. BDNS: https://datos.gob.es/es/catalogo/e05250001-base-de-datos-nacional-de-subvenciones y https://apify.com/flets_sv/subvenciones-bdns-espana
31. Coste de vídeos UGC: https://fluxnote.io/guides/how-much-do-ugc-ads-cost y https://www.eesel.ai/en/blog/arcads-ai-pricing
32. beehiiv, estado de las newsletters 2026: https://www.beehiiv.com/blog/the-state-of-newsletters-2026
33. Habitissimo: https://www.habitissimo.com.mx/premium
34. Tarifas de la API de Claude (documentación oficial de Anthropic, consultada el 11/12/2026): https://platform.claude.com/docs/en/about-claude/pricing
35. Disponibilidad y precio de dominios: consulta directa al registro de Vercel en esta sesión.
