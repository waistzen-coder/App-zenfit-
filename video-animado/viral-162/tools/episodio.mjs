// Vídeo viral 162: «El Armario · cap. 32: ¡las vacaciones!» (lo pidió la llamada del cap. 31: «¿Y en el cap. 32?», con
// el ejemplo «¡las vacaciones!»). Anteriormente: la mudanza a la balda de arriba (los cuatro botes con sus maletas).
// Hoy: ¡nos vamos de vacaciones! Gafas de sol (les caen desde arriba), toalla… y saltan a la encimera. El pre-entreno:
// «¿Y dónde está la playa?». La crema de cacahuete: «¡Aquí mismo!» (un vaso de agua con arena). Agua, arena… y la
// lámpara de sol (luz cálida). ¡Las mejores vacaciones! Solo los botes. Sin promesas de salud.
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5490, wh: 5770, pr: 6050, ca: 6330 }; // en la balda, donde acabó el cap. 31
const ABAJO = { cr: 5470, wh: 5690, pr: 6150, ca: 6370 }; // en la encimera, a los lados de la «playa»
const VX = 5965, TX = 5885; // el vaso de arena y la toalla
const MS = 0.3; // las maletas
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const B = [5925, 1200, 0.85]; // la balda y la encimera
const M = [5925, 1280, 0.8]; // la encimera: la playa
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// el salto de cada uno a la encimera, en fila (0,12 s entre uno y otro): sube 120 y cae en la encimera
const ORDEN = ["cr", "wh", "pr", "ca"];
const J = (k) => 0.12 * k;
const xk = (id) => {
  const k = ORDEN.indexOf(id);
  return [[0, X[id]], [["playa1", J(k)], X[id]], [["playa1", J(k) + 0.55], ABAJO[id], "io"]];
};
const yk = (id) => {
  const k = ORDEN.indexOf(id);
  return [[0, BALDA], [["playa1", J(k)], BALDA], [["playa1", J(k) + 0.22], BALDA - 120, "o"], [["playa1", J(k) + 0.55], ENCIMERA, "i"]];
};
// las gafas de sol les caen desde arriba, una detrás de otra
const gafas = (id) => [[0, 0], [["gafas", J(ORDEN.indexOf(id))], 0], [["gafas", J(ORDEN.indexOf(id)) + 0.3], 1, "o"]];
const maleta = (id) => ({ tipo: "prop", que: "maleta", x: X[id] + 150, y: BALDA - 250 * MS, s: MS, t0: -1, t1: ["hoy", -0.01] });

export default {
  numero: 162,
  palabras: {
    anteriormente: ["Anteriormente"], mudanza: ["mudanza"], a1: ["a", 1], hoy: ["Hoy"], vamos: ["vamos"], vacaciones1: ["vacaciones", 1],
    gafas: ["Gafas"], toalla: ["toalla"], y1: ["y", 1], playa1: ["playa", 1], y2: ["Y", 2], donde: ["dónde"], playa2: ["playa", 2],
    aqui: ["Aquí"], agua: ["Agua"], arena: ["arena"], y3: ["y", 3], lampara: ["lámpara"], las: ["Las"], mejores: ["mejores"],
    que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "mudanza", "balda", "arriba", "vacaciones", "gafas", "sol", "toalla", "playa", "donde", "aqui", "mismo", "agua", "arena",
    "lampara", "mejores", "treinta", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["y2", -0.01], B),
    ...plano("y2", ["que", -0.25], M),
    [["que", 0.15], 5920, 1150, 0.97, "io3"],
    [["fin", 0.5], 5920, 1149, 0.98, "s"],
  ],
  sacudidas: [[["playa1", J(3) + 0.55], 0.04, 2], ["mejores", 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // la luz cálida de la «lámpara de sol»
    { tipo: "oscuro", x: 5200, w: 1800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["lampara", -0.01], 0], ["lampara", 0.16]] },
    // la playa: la toalla y el vaso de agua con arena
    { tipo: "prop", que: "toallaDoblada", fondo: true, x: TX, y: ENCIMERA, s: 1.0, t0: "toalla", t1: 99 },
    { tipo: "prop", que: "vasoArena", fondo: true, x: VX, y: ENCIMERA, s: 1.0, t0: "aqui", t1: 99 },
    {
      // el whey
      tipo: "botevivo", fondo: true, x: X.wh, y: BALDA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], gafas: gafas("wh"),
      xk: xk("wh"), yk: yk("wh"),
      emo: [[0, "feliz"], ["y2", "seria"], ["aqui", "sorpresa"], ["agua", "feliz"]],
      brazos: [[0, "posa"], ["vamos", "arriba"], ["gafas", "jarras"], ["y2", "abajo"], ["aqui", "abiertos"], ["mejores", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["hoy", -1, 0], ["y2", 1, 0], ["aqui", 1, 0.4], ["lampara", 0, -0.8], ["mejores", 0, 0.2]],
    },
    {
      // la crema de cacahuete: «¡Aquí mismo!»
      tipo: "botevivo", fondo: true, x: X.ca, y: BALDA, s: 0.7, alto: 100, t0: -1, diseno: CACA, lineas: [4], gafas: gafas("ca"),
      xk: xk("ca"), yk: yk("ca"),
      emo: [[0, "feliz"], ["y2", "alegre"], ["aqui", "feliz"], ["mejores", "feliz"]],
      brazos: [[0, "posa"], ["vamos", "arriba"], ["gafas", "jarras"], ["aqui", "senala"], ["agua", "jarras"], ["mejores", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["y2", -1, 0], ["aqui", -1, 0.4], ["lampara", 0, -0.8], ["mejores", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: X.cr, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 5, 6], gafas: gafas("cr"),
      xk: xk("cr"), yk: yk("cr"),
      saltos: [["vacaciones1", 0], ["mejores", 0]],
      emo: [[0, "alegre"], ["mudanza", "feliz"], ["hoy", "feliz"], ["y2", "alegre"], ["aqui", "sorpresa"], ["agua", "feliz"], ["que", "alegre"]],
      brazos: [[0, "jarras"], ["anteriormente", "senala"], ["hoy", "arriba"], ["gafas", "jarras"], ["toalla", "senala"], ["y2", "jarras"], ["aqui", "abiertos"],
        ["agua", "senala"], ["lampara", "arriba"], ["mejores", "arriba"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["toalla", 1, 0.5], ["y2", 1, 0.1], ["aqui", 1, 0.3], ["agua", 1, 0.3], ["lampara", 0, -0.8], ["mejores", 0, 0.1],
        ["que", 0, 0.2]],
    },
    {
      // el pre-entreno: «¿Y dónde está la playa?»
      tipo: "botevivo", fondo: true, x: X.pr, y: BALDA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [3], gafas: gafas("pr"),
      xk: xk("pr"), yk: yk("pr"),
      emo: [[0, "feliz"], ["y2", "sorpresa"], ["aqui", "sorpresa"], ["agua", "feliz"]],
      brazos: [[0, "posa"], ["vamos", "arriba"], ["gafas", "jarras"], ["y2", "abiertos"], ["aqui", "abajo"], ["agua", "jarras"], ["mejores", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["y2", -1, 0], ["donde", 1, 0], ["playa2", -1, 0.1], ["aqui", -1, 0.4], ["lampara", 0, -0.8], ["mejores", 0, 0.2]],
    },
    // las maletas del cap. 31: solo en «anteriormente»
    maleta("cr"), maleta("wh"), maleta("pr"), maleta("ca"),
    // ¿dónde? ¡aquí!; y el sol de la lámpara
    { tipo: "icono", x: 6050, y: 1190, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "y2", t1: ["aqui", -0.05] },
    { tipo: "icono", x: VX, y: 1230, icono: "map-pin-area", color: "#EF4444", size: 80, deco: true, t0: "aqui", t1: ["agua", -0.05] },
    { tipo: "icono", x: VX - 10, y: 1240, icono: "drop", color: "#1D6BFF", size: 70, deco: true, t0: "agua", t1: ["lampara", -0.05] },
    { tipo: "icono", x: 5925, y: 860, icono: "sun", color: "#F59E0B", size: 150, tiembla: true, deco: true, t0: "lampara", t1: ["que", -0.3] },
    { tipo: "brillos", x: 5925, y: 1250, t0: "mejores", t1: ["que", -0.3] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["mudanza", -0.05], size: 60, w: 770 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…LA MUDANZA…", icono: "truck", color: "#D97706", t0: "mudanza", t1: ["a1", -0.05], size: 60, w: 680 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…¡A LA BALDA DE ARRIBA!", icono: "arrow-fat-up", color: "#1D6BFF", t0: "a1", t1: ["hoy", -0.05], size: 56, w: 940 },
    { tipo: "pildora", x: B[0], y: 1720, texto: "HOY: ¡VACACIONES!", icono: "island", color: "#16A34A", t0: "hoy", t1: ["gafas", -0.05], size: 58, w: 840 },
    { tipo: "pildora", x: B[0], y: 1720, texto: "GAFAS DE SOL…", icono: "sunglasses", color: "#111317", t0: "gafas", t1: ["toalla", -0.05], size: 58, w: 700 },
    { tipo: "pildora", x: B[0], y: 1720, texto: "…TOALLA…", icono: "waves", color: "#1D6BFF", t0: "toalla", t1: ["y1", -0.05], size: 58, w: 480 },
    { tipo: "pildora", x: B[0], y: 1720, texto: "…¡Y A LA PLAYA!", icono: "umbrella-simple", color: "#F97316", t0: "y1", t1: ["y2", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "«¿Y DÓNDE ESTÁ LA PLAYA?»", icono: "question", color: "#D62828", t0: "y2", t1: ["aqui", -0.05], size: 58, w: 1060 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "«¡AQUÍ MISMO!»", icono: "map-pin-area", color: "#B8864B", t0: "aqui", t1: ["agua", -0.05], size: 58, w: 680 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "AGUA…", icono: "drop", color: "#1D6BFF", t0: "agua", t1: ["arena", -0.05], size: 58, w: 400 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…ARENA…", icono: "waves", color: "#D97706", t0: "arena", t1: ["y3", -0.05], size: 58, w: 460 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…Y LA LÁMPARA DE SOL", icono: "sun", color: "#F59E0B", t0: "y3", t1: ["las", -0.05], size: 58, w: 920 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "¡LAS MEJORES VACACIONES!", icono: "sparkle", color: "#EC4899", t0: "las", t1: ["que", -0.3], size: 58, w: 1040 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5920, y: 870, titulo: "¿Y EN EL CAP. 33?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡vuelve la rutina!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "y2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["mudanza", "pop-2", -16, "la mudanza"],
    ["vacaciones1", "campanilla", -15, "¡vacaciones!"],
    ["gafas", "pop-1", -15, "las gafas"],
    [["gafas", J(3)], "pop-2", -17, "las gafas"],
    ["toalla", "pop-2", -15, "la toalla"],
    [["playa1", J(0)], "boing", -18, "saltan"],
    [["playa1", J(2)], "boing", -19, "saltan"],
    [["playa1", J(3) + 0.55], "golpe-madera", -17, "aterrizan en la encimera"],
    ["aqui", "pop-1", -15, "el vaso de arena"],
    ["agua", "pop-2", -16, "agua"],
    ["arena", "pop-2", -16, "arena"],
    ["lampara", "campanilla", -16, "la lámpara de sol"],
    ["mejores", "pop-3", -15, "¡las mejores vacaciones!"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
