// Vídeo viral 157: «El Armario · cap. 31: ¡la mudanza!» (lo pidió la llamada del cap. 30: «¿Y en el cap. 31?», con el
// ejemplo «¡la mudanza!»). Anteriormente: el cumpleaños y una tarta con tres velas. Hoy: ¡nos mudamos! Cada bote con su
// maleta, y en marcha. El pre-entreno: «¿Y adónde vamos?». La crema de cacahuete: «¡Lejos, muy lejos!». Saltan uno a uno
// de la encimera… y llegan a la balda de arriba: un metro. «¡Menuda mudanza!». Solo los botes. Sin promesas de salud.
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5490, wh: 5770, pr: 6050, ca: 6330 }; // la fila de la mudanza (en la encimera y luego en la balda)
const ANTES = { cr: [5560, BALDA], wh: [6010, ENCIMERA], pr: [6330, BALDA], ca: [6440, ENCIMERA] }; // donde acabó el cap. 30
const TA_X = 5790; // la tarta, en la balda (solo en «anteriormente»)
const MS = 0.3; // las maletas (prop «maleta», origen en el asa: 250 de alto)
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const M = [5925, 1280, 0.8]; // la encimera y la balda: la mudanza
const B = [5925, 1060, 0.83]; // la balda de arriba
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// el salto de cada uno, en fila (0,12 s entre uno y otro): sube 160 por encima de la balda y cae en ella
const ORDEN = ["cr", "wh", "pr", "ca"];
const J = (k) => 0.12 * k;
const xk = (id) => [[0, ANTES[id][0]], [["hoy", -0.01], ANTES[id][0]], ["hoy", X[id], "step"]];
const yk = (id) => {
  const k = ORDEN.indexOf(id);
  return [[0, ANTES[id][1]], [["hoy", -0.01], ANTES[id][1]], ["hoy", ENCIMERA, "step"], [["saltamos", J(k)], ENCIMERA],
    [["saltamos", J(k) + 0.3], BALDA - 160, "o"], [["saltamos", J(k) + 0.55], BALDA, "i"]];
};
// la maleta de cada uno sigue el mismo salto (en los props, «yk» es un desplazamiento)
const maleta = (id, color) => {
  const k = ORDEN.indexOf(id);
  return {
    tipo: "prop", que: "maleta", x: X[id] + 150, y: ENCIMERA - 250 * MS, s: MS, t0: "maletas", t1: 99, ...(color ? { color } : {}),
    yk: [[0, 0], [["saltamos", J(k)], 0], [["saltamos", J(k) + 0.3], BALDA - 160 - ENCIMERA, "o"], [["saltamos", J(k) + 0.55], BALDA - ENCIMERA, "i"]],
  };
};

export default {
  numero: 157,
  palabras: {
    anteriormente: ["Anteriormente"], cumpleanos: ["cumpleaños"], y1: ["y", 1], con: ["con"], tres: ["tres"], hoy: ["Hoy"], mudamos: ["mudamos"],
    maletas: ["Maletas"], y2: ["y", 2], marcha: ["marcha"], y3: ["Y", 3], lejos1: ["Lejos", 1], saltamos: ["Saltamos"], y4: ["y", 4], a1: ["a", 1],
    un: ["Un"], metro: ["metro"], menuda: ["Menuda"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "cumpleanos", "tarta", "tres", "velas", "mudamos", "maletas", "marcha", "adonde", "vamos", "lejos", "saltamos", "llegamos",
    "balda", "arriba", "metro", "mudanza", "treinta", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["y4", -0.01], M),
    ...plano("y4", ["que", -0.25], B),
    [["que", 0.15], 5905, 810, 0.97, "io3"],
    [["fin", 0.5], 5905, 809, 0.98, "s"],
  ],
  sacudidas: [[["saltamos", J(3) + 0.55], 0.04, 2], ["menuda", 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // la tarta del cap. 30: solo en «anteriormente»
    { tipo: "prop", que: "tarta", fondo: true, x: TA_X, y: BALDA, s: 0.9, t0: -1, t1: ["hoy", -0.01] },
    {
      // el whey: las gafas de la cita
      tipo: "botevivo", fondo: true, x: ANTES.wh[0], y: ENCIMERA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], gafas: [[0, 1]],
      xk: xk("wh"), yk: yk("wh"),
      emo: [[0, "feliz"], ["y3", "seria"], ["lejos1", "feliz"], ["un", "seria"], ["menuda", "feliz"]],
      brazos: [[0, "posa"], ["mudamos", "arriba"], ["maletas", "jarras"], ["y3", "abajo"], ["lejos1", "arriba"], ["un", "jarras"], ["menuda", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["hoy", -1, 0], ["y3", 1, 0], ["saltamos", 0, -0.6], ["un", -1, 0.3], ["que", 0, 0.2]],
    },
    {
      // la crema de cacahuete: «¡Lejos, muy lejos!»
      tipo: "botevivo", fondo: true, x: ANTES.ca[0], y: ENCIMERA, s: 0.7, alto: 100, t0: -1, diseno: CACA, lineas: [4],
      xk: xk("ca"), yk: yk("ca"),
      emo: [[0, "feliz"], ["y3", "alegre"], ["lejos1", "feliz"], ["un", "seria"], ["menuda", "feliz"]],
      brazos: [[0, "posa"], ["mudamos", "arriba"], ["maletas", "jarras"], ["lejos1", "arriba"], ["un", "jarras"], ["menuda", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["y3", -1, 0], ["lejos1", -1, -0.4], ["saltamos", 0, -0.6], ["un", -1, 0.3], ["que", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: ANTES.cr[0], y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 5, 6],
      xk: xk("cr"), yk: yk("cr"),
      saltos: [["mudamos", 0], ["menuda", 0]],
      emo: [[0, "alegre"], ["cumpleanos", "feliz"], ["hoy", "feliz"], ["y3", "alegre"], ["lejos1", "feliz"], ["un", "seria"], ["menuda", "feliz"], ["que", "alegre"]],
      brazos: [[0, "jarras"], ["anteriormente", "senala"], ["hoy", "arriba"], ["maletas", "senala"], ["y3", "jarras"], ["saltamos", "arriba"], ["un", "abiertos"],
        ["menuda", "arriba"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["maletas", 1, 0.4], ["y3", 1, 0.1], ["saltamos", 0, -0.6], ["un", 0, 0.1], ["que", 0, 0.2]],
    },
    {
      // el pre-entreno: «¿Y adónde vamos?»
      tipo: "botevivo", fondo: true, x: ANTES.pr[0], y: ENCIMERA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [3],
      xk: xk("pr"), yk: yk("pr"),
      emo: [[0, "feliz"], ["y3", "sorpresa"], ["lejos1", "feliz"], ["un", "seria"], ["menuda", "feliz"]],
      brazos: [[0, "posa"], ["mudamos", "arriba"], ["maletas", "jarras"], ["y3", "abiertos"], ["lejos1", "arriba"], ["un", "jarras"], ["menuda", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["y3", -1, 0.1], ["lejos1", 1, 0], ["saltamos", 0, -0.6], ["un", -1, 0.3], ["que", 0, 0.2]],
    },
    // las maletas: una por bote, al lado, y saltan con ellos
    maleta("cr"), maleta("wh"), maleta("pr"), maleta("ca"),
    // anteriormente: el cumpleaños
    { tipo: "icono", x: TA_X + 10, y: 860, icono: "cake", color: "#EC4899", size: 80, deco: true, t0: "cumpleanos", t1: ["hoy", -0.05] },
    // ¿adónde? ¡lejos!
    { tipo: "icono", x: 6050, y: 1182, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "y3", t1: ["lejos1", -0.05] },
    { tipo: "icono", x: 6330, y: 1172, icono: "airplane-takeoff", color: "#1D6BFF", size: 76, deco: true, t0: "lejos1", t1: ["saltamos", -0.05] },
    // un metro, y ¡menuda mudanza!
    { tipo: "icono", x: 6215, y: 720, icono: "ruler", color: "#F59E0B", size: 90, deco: true, t0: "un", t1: ["menuda", -0.05] },
    { tipo: "icono", x: 5900, y: 720, icono: "truck", color: "#1D6BFF", size: 90, deco: true, t0: "menuda", t1: ["que", -0.05] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["cumpleanos", -0.05], size: 60, w: 770 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…EL CUMPLEAÑOS…", icono: "cake", color: "#EC4899", t0: "cumpleanos", t1: ["y1", -0.05], size: 60, w: 780 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…¡Y UNA TARTA…", icono: "cake", color: "#B8864B", t0: "y1", t1: ["con", -0.05], size: 60, w: 680 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…CON TRES VELAS!", icono: "cake", color: "#EC4899", t0: "con", t1: ["hoy", -0.05], size: 60, w: 780 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "HOY: ¡NOS MUDAMOS!", icono: "truck", color: "#1D6BFF", t0: "hoy", t1: ["maletas", -0.05], size: 58, w: 880 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "MALETAS HECHAS…", icono: "suitcase-rolling", color: "#D97706", t0: "maletas", t1: ["y2", -0.05], size: 58, w: 800 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…¡Y EN MARCHA!", icono: "truck", color: "#16A34A", t0: "y2", t1: ["y3", -0.05], size: 58, w: 680 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "«¿Y ADÓNDE VAMOS?»", icono: "question", color: "#D62828", t0: "y3", t1: ["lejos1", -0.05], size: 58, w: 880 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "«¡LEJOS, MUY LEJOS!»", icono: "airplane-takeoff", color: "#B8864B", t0: "lejos1", t1: ["saltamos", -0.05], size: 58, w: 920 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "SALTAMOS…", icono: "arrow-fat-up", color: "#1D6BFF", t0: "saltamos", t1: ["y4", -0.05], size: 58, w: 540 },
    { tipo: "pildora", x: B[0], y: 630, texto: "…Y LLEGAMOS…", icono: "flag-checkered", color: "#16A34A", t0: "y4", t1: ["a1", -0.05], size: 56, w: 640 },
    { tipo: "pildora", x: B[0], y: 630, texto: "…¡A LA BALDA DE ARRIBA!", icono: "arrow-fat-up", color: "#1D6BFF", t0: "a1", t1: ["un", -0.05], size: 56, w: 940 },
    { tipo: "pildora", x: B[0], y: 630, texto: "UN METRO.", icono: "ruler", color: "#F59E0B", t0: "un", t1: ["menuda", -0.05], size: 56, w: 500 },
    { tipo: "pildora", x: B[0], y: 630, texto: "¡MENUDA MUDANZA!", icono: "truck", color: "#EC4899", t0: "menuda", t1: ["que", -0.3], size: 56, w: 800 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5905, y: 533, titulo: "¿Y EN EL CAP. 32?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡las vacaciones!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "y4"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["cumpleanos", "pop-2", -16, "el cumpleaños"],
    ["tres", "pop-2", -16, "las velas"],
    ["mudamos", "campanilla", -15, "¡nos mudamos!"],
    ["maletas", "pop-1", -15, "las maletas"],
    ["marcha", "whoosh-1", -18, "en marcha"],
    ["y3", "pop-3", -16, "¿adónde?"],
    ["lejos1", "whoosh-2", -17, "¡lejos!"],
    [["saltamos", J(0)], "boing", -18, "saltan"],
    [["saltamos", J(2)], "boing", -19, "saltan"],
    [["saltamos", J(3) + 0.55], "golpe-madera", -17, "aterrizan en la balda"],
    ["metro", "pop-3", -15, "un metro"],
    ["menuda", "campanilla", -15, "¡menuda mudanza!"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
