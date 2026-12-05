// Vídeo viral 122: «El Armario · cap. 24: ¡noche de karaoke!» (lo pidió la llamada del cap. 23: «¿Y en el cap. 24?», con
// el ejemplo «¡el karaoke!»). Anteriormente: estatuas y otro empate. Hoy, noche de karaoke. El primero en cantar es el
// whey: coge el micro, respira hondo… y desafina. El pre-entreno: «¡Subid el volumen!», y canta tan fuerte que tiembla
// todo el armario. ¿Quién gana? La creatina (la jueza, que narra): una sola nota, y bien afinada. Solo los botes (las
// personas no salen). Sin canciones reales ni promesas de salud. El pie de micro es un prop nuevo («micro»).
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina (la jueza), el whey (en medio) y el pre-entreno
const G = [5970, 1250, 0.9]; // el armario entero
const W = [WH_X + 60, 1280, 1.2]; // el whey, de cerca
const P = [PR_X - 40, 1290, 1.2]; // el pre-entreno, de cerca
const C = [CR_X + 60, 1290, 1.2]; // la creatina, de cerca
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const F1 = ["hoy", 0, 9]; // empieza la fiesta… hasta que el whey coge el micro
const F2 = ["canta", 0, 7]; // el pre-entreno canta a tope
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (P, a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (P, amp) => golpes(P).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]);
const tramo = (P, fase, nivel) => golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]);
const luz = (fase, nivel) => [[0, 0], ...tramo(F1, fase, nivel), [["coge", 0], 0, "step"], ...tramo(F2, fase, nivel), [["y4", 0], 0, "step"]];

export default {
  numero: 122,
  palabras: {
    anteriormente: ["Anteriormente"], estatuas: ["estatuas"], hoy: ["Hoy"], karaoke: ["karaoke"], y2: ["Y", 2], primero: ["primero"], whey: ["whey"],
    coge: ["Coge"], respira: ["respira"], y3: ["y", 3], desafina: ["desafina"], subid: ["Subid"], volumen: ["volumen"], el6: ["El", 6], canta: ["canta"],
    que1: ["que", 1], tiembla: ["tiembla"], armario2: ["armario", 2], y4: ["Y", 4], gana: ["gana"], yo: ["Yo"], una: ["Una"], nota: ["nota"], y5: ["y", 5],
    afinada: ["afinada"], pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "estatuas", "empate", "karaoke", "primero", "whey", "micro", "hondo", "desafina", "subid", "volumen", "fuerte", "tiembla",
    "gana", "yo", "nota", "afinada", "veinticinco", "comenta"],

  cam: [
    ...plano(0, ["y2", -0.01], G, true),
    ...plano("y2", ["subid", -0.01], W),
    ...plano("subid", ["el6", -0.01], P),
    ...plano("el6", ["y4", -0.01], G),
    ...plano("y4", ["pasa", -0.3], C),
    [["pasa", 0.1], 5970, 1053, 0.98, "io3"],
    [["fin", 0.5], 5970, 1052, 0.99, "s"],
  ],
  sacudidas: [["desafina", 0.05, 2], ["tiembla", 0.05, 6], ["armario2", 0.05, 4], ["yo", 0.05, 2]],
  musica: {
    // fiesta; baja cuando el whey coge el micro y sube a tope cuando canta el pre-entreno
    curva: [[0, -26], [["hoy", -0.02], -26], [["hoy", 0.2], -22], [["coge", -0.02], -22], [["coge", 0.3], -30], [["el6", -0.02], -30], [["el6", 0.2], -18],
      [["y4", -0.02], -18], [["y4", 0.3], -28], [["pasa", 0], -28], [["pasa", 0.4], -26]],
  },

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0.2], [["hoy", -0.02], 0.2], [["hoy", 0.2], 0.45, "io"], [["pasa", -0.3], 0.45], [["pasa", 0.2], 0, "io"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.18) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.16) },
    {
      // la creatina: narra, hace de jueza… y gana con una sola nota
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      emo: [[0, "alegre"], ["estatuas", "aburrida"], ["hoy", "feliz"], ["coge", "alegre"], ["desafina", "sorpresa"], ["subid", "seria"], ["tiembla", "sorpresa"],
        ["y4", "alegre"], ["yo", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["estatuas", "abajo"], ["hoy", "arriba"], ...baile(F1, "arriba", "jarras"), ["primero", "senala"], ["desafina", "posa"], ["subid", "jarras"],
        ["el6", "senala"], ["tiembla", "posa"], ["y4", "jarras"], ["yo", "arriba"], ["una", "dedo"], ["afinada", "abiertos"], ["pasa", "saludo"]],
      saltos: ["yo"],
      rot: [[0, 0], ...vaiven(F1, 6), [["coge", 0], 0, "o"]],
      temblor: [[0, 0], [["tiembla", 0], 0], [["tiembla", 0.05], 0.4], [["y4", -0.1], 0.4], ["y4", 0]],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["primero", 1, 0], ["subid", 1, 0], ["y4", 0, 0.2], ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: «¡Subid el volumen!»… y canta a tope
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206,
      habla: [[["subid", -0.05], ["volumen", 0.6]], [["canta", 0], ["armario2", 0.6]]],
      emo: [[0, "alegre"], ["estatuas", "aburrida"], ["hoy", "feliz"], ["coge", "alegre"], ["desafina", "sorpresa"], ["subid", "feliz"], ["y4", "sorpresa"],
        ["yo", "triste"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["estatuas", "abajo"], ["hoy", "arriba"], ...baile(F1, "abiertos", "arriba"), ["coge", "jarras"], ["desafina", "posa"], ["subid", "arriba"],
        ...baile(F2, "abiertos", "arriba"), ["y4", "abajo"], ["yo", "abiertos"], ["pasa", "arriba"]],
      saltos: ["subid", "tiembla"],
      rot: [[0, 0], ...vaiven(F1, 8), [["coge", 0], 0, "o"], [["canta", 0], 0], ...vaiven(F2, 10), [["y4", 0], 0, "o"]],
      temblor: [[0, 0], [["tiembla", 0], 0], [["tiembla", 0.05], 0.5], [["y4", -0.1], 0.5], ["y4", 0]],
      mira: [[0, 0, 0.2], ["desafina", -1, 0], ["subid", 0, 0.2], ["y4", -1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el whey: canta el primero… y desafina
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, gafas: true, diseno: WHEY, habla: [["desafina", ["subid", -0.15]]],
      emo: [[0, "alegre"], ["estatuas", "aburrida"], ["hoy", "feliz"], ["respira", "seria"], ["desafina", "feliz"], ["subid", "sorpresa"], ["tiembla", "sorpresa"],
        ["y4", "alegre"], ["yo", "sorpresa"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["estatuas", "abajo"], ["hoy", "arriba"], ...baile(F1, "posa", "arriba"), ["coge", "senala"], ["respira", "abiertos"], ["desafina", "arriba"],
        ["subid", "abajo"], ["tiembla", "abiertos"], ["y4", "jarras"], ["afinada", "abiertos"], ["pasa", "saludo"]],
      rot: [[0, 0], ...vaiven(F1, 10), [["coge", 0], 0, "o"], [["desafina", 0], 0], [["desafina", 0.2], -6, "io"], [["desafina", 0.5], 4, "io"], [["subid", -0.1], 0, "io"]],
      temblor: [[0, 0], [["desafina", 0], 0], [["desafina", 0.05], 0.4], [["subid", -0.1], 0.4], ["subid", 0], [["tiembla", 0], 0], [["tiembla", 0.05], 0.5], [["y4", -0.1], 0.5], ["y4", 0]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["coge", 1, 0], ["respira", 0, -0.4], ["desafina", 0, 0.2], ["subid", 1, 0], ["y4", -1, 0], ["pasa", 0, 0.2]],
    },
    { tipo: "prop", fondo: true, que: "altavoz", x: 5700, y: 1683, s: 0.9, t0: -1 },
    { tipo: "prop", que: "micro", x: WH_X + 195, y: 1500, s: 0.95, t0: "coge", t1: ["subid", -0.05] },
    { tipo: "prop", que: "micro", x: PR_X + 150, y: 1500, s: 0.6, t0: "subid", t1: ["y4", -0.05] },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: 4, dy: -300, t0: "hoy", t1: "coge" },
    { tipo: "icono", x: WH_X - 210, y: 1130, icono: "music-notes", color: "#EF4444", size: 100, rot: -25, tiembla: true, deco: true, t0: "desafina", t1: ["subid", -0.05] },
    { tipo: "icono", x: WH_X + 260, y: 1120, icono: "music-notes", color: "#F59E0B", size: 84, rot: 30, tiembla: true, deco: true, t0: "desafina", t1: ["subid", -0.05] },
    { tipo: "icono", x: 5700, y: 1595, icono: "speaker-high", color: "#22D3EE", size: 90, tiembla: true, deco: true, t0: "volumen", t1: ["y4", -0.05] },
    { tipo: "rayos", bote: 6, dy: 40, t0: "tiembla", t1: ["y4", -0.05] },
    { tipo: "icono", x: CR_X + 150, y: 1340, icono: "microphone", color: "#C9CED6", size: 90, rot: -20, deco: true, t0: "yo", t1: ["pasa", -0.1] },
    { tipo: "icono", x: CR_X, y: 1100, icono: "crown", color: "#F59E0B", size: 110, deco: true, t0: "yo", t1: ["pasa", -0.1] },
    { tipo: "icono", x: CR_X - 170, y: 1120, icono: "music-note", color: "#22D3EE", size: 90, deco: true, t0: "nota", t1: ["pasa", -0.1] },
    { tipo: "icono", x: CR_X + 190, y: 1110, icono: "sparkle", color: "#FFE27A", size: 80, tiembla: true, deco: true, t0: "afinada", t1: ["pasa", -0.1] },
    { tipo: "pildora", x: G[0], y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["estatuas", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "ESTATUAS… Y EMPATE", icono: "handshake", color: "#6B7280", t0: "estatuas", t1: ["hoy", -0.05], size: 56, w: 860 },
    { tipo: "pildora", x: G[0], y: 820, texto: "HOY: ¡NOCHE DE KARAOKE!", icono: "microphone", color: "#EC4899", t0: "hoy", t1: ["y2", -0.25], size: 54, w: 980 },
    { tipo: "pildora", x: W[0], y: 980, texto: "EL PRIMERO… ¡EL WHEY!", icono: "microphone", color: "#5B3A29", t0: "y2", t1: ["coge", -0.05], size: 42, w: 760 },
    { tipo: "pildora", x: W[0], y: 980, texto: "COGE EL MICRO…", icono: "microphone", color: "#8B5CF6", t0: "coge", t1: ["respira", -0.05], size: 42, w: 560 },
    { tipo: "pildora", x: W[0], y: 980, texto: "RESPIRA HONDO…", icono: "wind", color: "#0EA5E9", t0: "respira", t1: ["y3", -0.05], size: 42, w: 580 },
    { tipo: "pildora", x: W[0], y: 980, texto: "…¡Y DESAFINA!", icono: "smiley-x-eyes", color: "#EF4444", t0: "y3", t1: ["subid", -0.25], size: 44, w: 560 },
    { tipo: "pildora", x: P[0], y: 985, texto: "«¡SUBID EL VOLUMEN!»", icono: "speaker-high", color: "#D62828", t0: "subid", t1: ["el6", -0.25], size: 42, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "CANTA TAN FUERTE…", icono: "speaker-high", color: "#D62828", t0: "el6", t1: ["que1", -0.05], size: 58, w: 820 },
    { tipo: "pildora", x: G[0], y: 820, texto: "…¡QUE TIEMBLA EL ARMARIO!", icono: "lightning", color: "#F59E0B", t0: "que1", t1: ["y4", -0.25], size: 52, w: 980 },
    { tipo: "pildora", x: C[0], y: 985, texto: "¿Y QUIÉN GANA?", icono: "trophy", color: "#6B7280", t0: "y4", t1: ["yo", -0.05], size: 44, w: 560 },
    { tipo: "pildora", x: C[0], y: 985, texto: "¡YO!", icono: "crown", color: "#F59E0B", t0: "yo", t1: ["una", -0.05], size: 48, w: 300 },
    { tipo: "pildora", x: C[0], y: 985, texto: "UNA SOLA NOTA…", icono: "music-note", color: "#1D6BFF", t0: "una", t1: ["y5", -0.05], size: 44, w: 580 },
    { tipo: "pildora", x: C[0], y: 985, texto: "…Y BIEN AFINADA", icono: "check-circle", color: "#16A34A", t0: "y5", t1: ["pasa", -0.3], size: 44, w: 620 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 800, titulo: "¿Y EN EL CAP. 25?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡se va la luz!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y2", "subid", "el6", "y4"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["estatuas", "pop-2", -15, "estatuas y empate"],
    [["karaoke", 0.05], "campanilla", -13, "¡karaoke!"],
    ["whey", "pop-1", -14, "el whey"],
    ["coge", "pop-2", -15, "coge el micro"],
    ["respira", "whoosh-2", -17, "respira hondo"],
    ["desafina", "boing", -12, "desafina"],
    [["desafina", 0.3], "crujido", -15, "desafina"],
    ["subid", "pop-3", -14, "¡subid!"],
    ["tiembla", "golpe-climax", -14, "tiembla el armario", 1.0],
    ["armario2", "disco-metal", -16, "todo el armario"],
    [["yo", 0.05], "campanilla", -13, "¡yo!"],
    ["nota", "pop-1", -15, "una nota"],
    ["afinada", "pop-2", -14, "bien afinada"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
