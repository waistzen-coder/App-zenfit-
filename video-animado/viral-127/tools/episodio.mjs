// Vídeo viral 127: «El Armario · cap. 25: ¡se va la luz!» (lo pidió la llamada del cap. 24: «¿Y en el cap. 25?», con el
// ejemplo «¡se va la luz!»). Anteriormente: karaoke, y ganó la creatina. Hoy, noche de tormenta: un trueno… y se va la
// luz (en la oscuridad solo se ven los ojos). El whey tiembla y se esconde detrás de la creatina… bueno, lo intenta (es
// el doble de grande). El pre-entreno: «¡Que no cunda el pánico!»… temblando más que nadie. La solución: la linterna del
// móvil… y ya se ven. Solo los botes (las personas no salen). Sin promesas de salud.
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina (narra), el whey y el pre-entreno
const G = [5970, 1250, 0.9]; // el armario entero
const E = [5810, 1290, 1.15]; // el whey y la creatina
const P = [PR_X - 40, 1290, 1.2]; // el pre-entreno, de cerca
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const LINT = CR_X + 120; // el móvil con la linterna, en alto

export default {
  numero: 127,
  palabras: {
    anteriormente: ["Anteriormente"], karaoke: ["karaoke"], gane: ["gané"], yo: ["yo"], hoy: ["Hoy"], tormenta: ["tormenta"], trueno: ["trueno"],
    se1: ["se", 1], luz: ["luz"], el2: ["El", 2], tiembla: ["tiembla"], y3: ["y", 3], esconde: ["esconde"], bueno: ["Bueno"], intenta: ["intenta"],
    que1: ["Que", 1], panico: ["pánico"], grita: ["Grita"], temblando: ["temblando"], la2: ["La", 2], linterna: ["linterna"], y4: ["y", 4], ya: ["ya"],
    vemos: ["vemos"], pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "karaoke", "gane", "yo", "tormenta", "trueno", "luz", "whey", "tiembla", "esconde", "intenta", "panico", "grita", "temblando",
    "nadie", "solucion", "linterna", "movil", "vemos", "veintiseis", "comenta"],

  cam: [
    ...plano(0, ["el2", -0.01], G, true),
    ...plano("el2", ["que1", -0.01], E),
    ...plano("que1", ["grita", -0.01], P),
    ...plano("grita", ["pasa", -0.3], G),
    [["pasa", 0.1], 5970, 1053, 0.98, "io3"],
    [["fin", 0.5], 5970, 1052, 0.99, "s"],
  ],
  sacudidas: [["trueno", 0.05, 5], ["que1", 0.05, 2], ["temblando", 0.05, 4]],
  musica: {
    // tormenta: casi se apaga con la luz y vuelve cuando se encienden las linternas
    curva: [[0, -26], [["trueno", -0.02], -26], [["trueno", 0.3], -30], [["luz", 0], -30], [["luz", 0.3], -34], [["ya", 0], -34], [["ya", 0.4], -26]],
  },

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    // la noche de tormenta, al fondo
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#0B1630", t0: -1, nivel: [[0, 0.15], [["hoy", -0.02], 0.15], [["hoy", 0.3], 0.4, "io"], [["pasa", -0.3], 0.4], [["pasa", 0.2], 0.15, "io"]] },
    {
      // el whey: tiembla… y se esconde detrás de la creatina (va primero para quedar detrás)
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, gafas: true, diseno: WHEY, habla: [],
      xk: [[0, WH_X], [["esconde", 0], WH_X], [["esconde", 0.45], CR_X + 70, "io"], [["ya", 0.2], CR_X + 70], [["ya", 0.8], WH_X, "io"]],
      emo: [[0, "alegre"], ["gane", "triste"], ["hoy", "alegre"], ["trueno", "sorpresa"], ["tiembla", "sorpresa"], ["bueno", "triste"], ["ya", "alegre"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["gane", "abajo"], ["hoy", "jarras"], ["trueno", "arriba"], ["tiembla", "abiertos"], ["esconde", "posa"], ["ya", "abiertos"], ["pasa", "saludo"]],
      temblor: [[0, 0], [["tiembla", 0], 0], [["tiembla", 0.05], 0.5], [["ya", 0], 0.5], [["ya", 0.3], 0]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["trueno", 0, -0.5], ["tiembla", -1, 0], ["bueno", -0.6, 0.4], ["ya", 0, 0.2]],
    },
    {
      // la creatina: narra, tan tranquila… y saca la linterna del móvil
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["gane", "ya"],
      emo: [[0, "alegre"], ["gane", "feliz"], ["hoy", "alegre"], ["trueno", "sorpresa"], ["luz", "seria"], ["bueno", "aburrida"], ["que1", "seria"], ["la2", "alegre"],
        ["ya", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["gane", "arriba"], ["hoy", "jarras"], ["trueno", "abiertos"], ["luz", "jarras"], ["bueno", "abiertos"], ["que1", "jarras"],
        ["la2", "dedo"], ["linterna", "saludo"], ["ya", "arriba"], ["pasa", "saludo"]],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["trueno", 0, -0.5], ["tiembla", 1, 0], ["bueno", 0.6, -0.6], ["que1", 1, 0], ["la2", 0, 0.2], ["linterna", 0.6, -0.6], ["ya", 0, 0.2]],
    },
    {
      // el pre-entreno: «¡Que no cunda el pánico!»… temblando más que nadie
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, habla: [[["que1", -0.05], ["panico", 0.6]]],
      saltos: ["que1"],
      emo: [[0, "alegre"], ["gane", "triste"], ["hoy", "alegre"], ["trueno", "sorpresa"], ["que1", "enfadada"], ["grita", "sorpresa"], ["ya", "alegre"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["gane", "abajo"], ["hoy", "jarras"], ["trueno", "arriba"], ["luz", "abiertos"], ["que1", "arriba"], ["grita", "abiertos"], ["ya", "posa"],
        ["pasa", "arriba"]],
      temblor: [[0, 0], [["grita", 0], 0], [["grita", 0.1], 0.8], [["ya", 0], 0.8], [["ya", 0.3], 0]],
      mira: [[0, 0, 0.2], ["trueno", 0, -0.5], ["que1", 0, 0.2], ["grita", -1, 0], ["ya", 0, 0.2]],
    },
    // el trueno: dos fogonazos
    {
      tipo: "oscuro", x: 5200, w: 1800, color: "#F4F7FF", t0: -1,
      nivel: [[0, 0], [["trueno", 0], 0], [["trueno", 0.03], 0.75, "step"], [["trueno", 0.2], 0, "io"], [["trueno", 0.3], 0.5, "step"], [["trueno", 0.45], 0, "io"]],
    },
    // se va la luz… y la linterna la devuelve a medias; con «ya nos vemos», casi del todo
    {
      tipo: "oscuro", x: 5200, w: 1800, color: "#03050A", t0: -1,
      nivel: [[0, 0], [["luz", 0], 0], [["luz", 0.05], 0.8, "step"], [["linterna", 0], 0.8], [["linterna", 0.25], 0.6, "io"], [["ya", 0], 0.6], [["ya", 0.3], 0.1, "io"]],
    },
    // en la oscuridad solo se ven los ojos
    { tipo: "icono", bote: 2, dy: -262, icono: "eyes", color: "#F4F4F0", size: 150, deco: true, t0: ["luz", 0.05], t1: ["linterna", 0] },
    { tipo: "icono", bote: 3, dy: -210, icono: "eyes", color: "#F4F4F0", size: 120, deco: true, t0: ["luz", 0.05], t1: ["linterna", 0] },
    { tipo: "icono", bote: 4, dy: -183, icono: "eyes", color: "#F4F4F0", size: 104, deco: true, t0: ["luz", 0.05], t1: ["linterna", 0] },
    // la linterna del móvil
    { tipo: "foco", x: LINT, y: 1500, alto: 380, ancho: 430, t0: "linterna", t1: ["pasa", -0.3] },
    { tipo: "icono", x: LINT, y: 1085, icono: "device-mobile", color: "#E5E7EB", size: 84, deco: true, t0: "linterna", t1: ["pasa", -0.3] },
    { tipo: "icono", x: 5520, y: 1010, icono: "cloud-lightning", color: "#94A3B8", size: 96, deco: true, t0: "tormenta", t1: ["el2", -0.05] },
    { tipo: "icono", x: 6420, y: 990, icono: "cloud-lightning", color: "#94A3B8", size: 96, deco: true, t0: "tormenta", t1: ["el2", -0.05] },
    { tipo: "icono", x: 5970, y: 1060, icono: "lightning", color: "#FDE047", size: 130, tiembla: true, deco: true, t0: "trueno", t1: ["luz", 0] },
    { tipo: "icono", x: CR_X, y: 1110, icono: "crown", color: "#F59E0B", size: 100, deco: true, t0: "gane", t1: ["hoy", -0.05] },
    { tipo: "rayos", bote: 4, dy: 40, t0: "temblando", t1: ["la2", -0.05] },
    { tipo: "pildora", x: G[0], y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["karaoke", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "KARAOKE… ¡Y GANÉ YO!", icono: "crown", color: "#F59E0B", t0: "karaoke", t1: ["hoy", -0.05], size: 56, w: 880 },
    { tipo: "pildora", x: G[0], y: 820, texto: "HOY: NOCHE DE TORMENTA", icono: "cloud-lightning", color: "#475569", t0: "hoy", t1: ["trueno", -0.05], size: 54, w: 960 },
    { tipo: "pildora", x: G[0], y: 820, texto: "UN TRUENO…", icono: "lightning", color: "#CA8A04", t0: "trueno", t1: ["se1", -0.05], size: 58, w: 560 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡SE VA LA LUZ!", icono: "lightbulb", color: "#111827", t0: "se1", t1: ["el2", -0.25], size: 58, w: 660 },
    { tipo: "pildora", x: E[0], y: 1000, texto: "EL WHEY TIEMBLA…", icono: "ghost", color: "#5B3A29", t0: "el2", t1: ["y3", -0.05], size: 42, w: 620 },
    { tipo: "pildora", x: E[0], y: 1000, texto: "…Y SE ESCONDE DETRÁS DE MÍ", icono: "eye-slash", color: "#1D6BFF", t0: "y3", t1: ["bueno", -0.05], size: 40, w: 790 },
    { tipo: "pildora", x: E[0], y: 1000, texto: "BUENO… LO INTENTA", icono: "smiley-meh", color: "#6B7280", t0: "bueno", t1: ["que1", -0.25], size: 42, w: 640 },
    { tipo: "pildora", x: P[0], y: 990, texto: "«¡QUE NO CUNDA EL PÁNICO!»", icono: "warning", color: "#D62828", t0: "que1", t1: ["grita", -0.25], size: 40, w: 760 },
    { tipo: "pildora", x: G[0], y: 820, texto: "GRITA EL PRE-ENTRENO…", icono: "megaphone", color: "#D62828", t0: "grita", t1: ["temblando", -0.05], size: 54, w: 830 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡TEMBLANDO MÁS QUE NADIE!", icono: "lightning", color: "#F59E0B", t0: "temblando", t1: ["la2", -0.05], size: 52, w: 960 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¿LA SOLUCIÓN?", icono: "lightbulb", color: "#6B7280", t0: "la2", t1: ["linterna", -0.2], size: 56, w: 620 },
    { tipo: "pildora", x: G[0], y: 820, texto: "LA LINTERNA DEL MÓVIL…", icono: "flashlight", color: "#1D6BFF", t0: ["linterna", -0.16], t1: ["y4", -0.05], size: 54, w: 860 },
    { tipo: "pildora", x: G[0], y: 820, texto: "…¡Y YA NOS VEMOS!", icono: "check-circle", color: "#16A34A", t0: "y4", t1: ["pasa", -0.3], size: 56, w: 760 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 800, titulo: "¿Y EN EL CAP. 26?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la mudanza!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["el2", "que1", "grita"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["karaoke", "pop-2", -15, "karaoke"],
    [["gane", 0.05], "campanilla", -14, "¡y gané yo!"],
    ["hoy", "pop-1", -15, "hoy"],
    [["trueno", 0.02], "golpe-climax", -12, "el trueno", 1.0],
    [["trueno", 0.3], "crujido", -14, "el trueno"],
    [["luz", 0.03], "click-2", -10, "se va la luz"],
    ["tiembla", "pop-3", -16, "tiembla"],
    ["esconde", "whoosh-1", -16, "se esconde"],
    ["bueno", "boing", -14, "lo intenta"],
    ["temblando", "crujido", -15, "temblando"],
    [["linterna", -0.1], "click-1", -10, "la linterna"],
    [["ya", 0.05], "campanilla", -14, "¡ya nos vemos!"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
