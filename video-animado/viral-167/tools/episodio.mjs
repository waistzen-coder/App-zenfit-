// Vídeo viral 167: «El Armario · cap. 33: ¡vuelve la rutina!» (lo pidió la llamada del cap. 32: «¿Y en el cap. 33?»,
// con el ejemplo «¡vuelve la rutina!»). Anteriormente: las vacaciones en la playa de la encimera (gafas de sol, toalla,
// el vaso de arena y la luz cálida). Hoy: ¡vuelve la rutina! Fuera gafas de sol (se les suben) y de vuelta a la balda
// (saltan, al revés que en el cap. 32). El pre-entreno: «¿Y ahora qué hacemos?». La crema de cacahuete: «¡Lo de
// siempre!». La creatina: cada día, a su hora: el desayuno, el entreno y tres gramos. ¡Bienvenida, rutina! Solo los
// botes. Sin promesas de salud (solo la cantidad de la declaración autorizada).
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5490, wh: 5770, pr: 6050, ca: 6330 }; // en la balda, como antes de las vacaciones
const ABAJO = { cr: 5470, wh: 5690, pr: 6150, ca: 6370 }; // en la encimera, en la «playa» del cap. 32
const VX = 5965, TX = 5885; // el vaso de arena y la toalla
const M = [5925, 1280, 0.8]; // la encimera: la playa
const M2 = [5925, 1290, 0.84]; // hoy: fuera gafas
const B = [5925, 1060, 0.83]; // la balda (y la encimera, abajo)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// el salto de vuelta a la balda, en fila (0,12 s entre uno y otro): sube por encima de la balda y cae en ella
const ORDEN = ["cr", "wh", "pr", "ca"];
const J = (k) => 0.12 * ORDEN.indexOf(k);
const xk = (id) => [[0, ABAJO[id]], [["vuelta", J(id)], ABAJO[id]], [["vuelta", J(id) + 0.55], X[id], "io"]];
const yk = (id) => [[0, ENCIMERA], [["vuelta", J(id)], ENCIMERA], [["vuelta", J(id) + 0.32], BALDA - 120, "o"], [["vuelta", J(id) + 0.55], BALDA, "i"]];
// fuera gafas: se les suben, una detrás de otra
const gafas = (id) => [[0, 1], [["fuera", J(id)], 1], [["fuera", J(id) + 0.3], 0, "i"]];

export default {
  numero: 167,
  palabras: {
    anteriormente: ["Anteriormente"], vacaciones: ["vacaciones"], playa: ["playa"], encimera: ["encimera"], hoy: ["Hoy"], vuelve: ["vuelve"], fuera: ["Fuera"],
    y1: ["y", 1], vuelta: ["vuelta"], y2: ["Y", 2], ahora: ["ahora"], lo: ["Lo"], siempre: ["siempre"], cada: ["Cada"], desayuno: ["desayuno"],
    entreno: ["entreno"], y3: ["y", 3], tres: ["tres"], bienvenida: ["Bienvenida"], que: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "vacaciones", "playa", "encimera", "hoy", "vuelve", "rutina", "gafas", "sol", "vuelta", "balda", "ahora", "hacemos", "siempre",
    "cada", "dia", "hora", "desayuno", "entreno", "tres", "gramos", "bienvenida", "treinta", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], M, true),
    ...plano("hoy", ["y1", -0.01], M2),
    ...plano("y1", ["que", -0.25], B),
    [["que", 0.15], 5905, 810, 0.97, "io3"],
    [["fin", 0.5], 5905, 809, 0.98, "s"],
  ],
  sacudidas: [[["vuelta", J("ca") + 0.55], 0.04, 2], ["bienvenida", 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // la luz cálida de la «lámpara de sol»: solo en «anteriormente»
    { tipo: "oscuro", x: 5200, w: 1800, color: "#F2C230", t0: -1, nivel: [[0, 0.16], [["hoy", 0], 0.16], [["hoy", 0.4], 0]] },
    // la playa del cap. 32: la toalla y el vaso de agua con arena
    { tipo: "prop", que: "toallaDoblada", fondo: true, x: TX, y: ENCIMERA, s: 1.0, t0: -1, t1: ["cada", -0.02] },
    { tipo: "prop", que: "vasoArena", fondo: true, x: VX, y: ENCIMERA, s: 1.0, t0: -1, t1: ["cada", -0.02] },
    {
      // el whey
      tipo: "botevivo", fondo: true, x: ABAJO.wh, y: ENCIMERA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], gafas: gafas("wh"),
      xk: xk("wh"), yk: yk("wh"),
      emo: [[0, "feliz"], ["hoy", "triste"], ["vuelve", "sorpresa"], ["y2", "seria"], ["lo", "alegre"], ["bienvenida", "feliz"]],
      brazos: [[0, "posa"], ["hoy", "triste"], ["fuera", "abajo"], ["vuelta", "arriba"], ["y2", "jarras"], ["bienvenida", "arriba"], ["que", "jarras"]],
      mira: [[0, 0, 0.2], ["y2", 1, 0], ["lo", 1, 0], ["cada", -1, 0], ["desayuno", 0.3, 1], ["bienvenida", 0, 0.2]],
    },
    {
      // la crema de cacahuete: «¡Lo de siempre!»
      tipo: "botevivo", fondo: true, x: ABAJO.ca, y: ENCIMERA, s: 0.7, alto: 100, t0: -1, diseno: CACA, lineas: [4], gafas: gafas("ca"),
      xk: xk("ca"), yk: yk("ca"),
      emo: [[0, "feliz"], ["hoy", "triste"], ["vuelve", "sorpresa"], ["y2", "alegre"], ["lo", "feliz"], ["bienvenida", "feliz"]],
      brazos: [[0, "posa"], ["hoy", "triste"], ["fuera", "abajo"], ["vuelta", "arriba"], ["y2", "jarras"], ["lo", "abiertos"], ["cada", "jarras"],
        ["bienvenida", "arriba"], ["que", "jarras"]],
      mira: [[0, 0, 0.2], ["y2", -1, 0], ["lo", -1, 0.1], ["cada", -1, 0], ["desayuno", -0.4, 1], ["bienvenida", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: ABAJO.cr, y: ENCIMERA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 5, 6], gafas: gafas("cr"),
      xk: xk("cr"), yk: yk("cr"),
      saltos: [["vuelve", 0], ["bienvenida", 0]],
      emo: [[0, "feliz"], ["hoy", "seria"], ["vuelve", "feliz"], ["y2", "alegre"], ["cada", "alegre"], ["tres", "feliz"], ["bienvenida", "feliz"], ["que", "alegre"]],
      brazos: [[0, "posa"], ["anteriormente", "senala"], ["playa", "posa"], ["hoy", "jarras"], ["vuelve", "arriba"], ["fuera", "abajo"], ["vuelta", "arriba"],
        ["y2", "jarras"], ["cada", "dedo"], ["desayuno", "senala"], ["bienvenida", "arriba"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["y2", 1, 0.1], ["cada", 0, 0.1], ["desayuno", 1, 1], ["bienvenida", 0, 0.1], ["que", 0, 0.2]],
    },
    {
      // el pre-entreno: «¿Y ahora qué hacemos?»
      tipo: "botevivo", fondo: true, x: ABAJO.pr, y: ENCIMERA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [3], gafas: gafas("pr"),
      xk: xk("pr"), yk: yk("pr"),
      emo: [[0, "feliz"], ["hoy", "triste"], ["vuelve", "sorpresa"], ["y2", "sorpresa"], ["lo", "alegre"], ["bienvenida", "feliz"]],
      brazos: [[0, "posa"], ["hoy", "triste"], ["fuera", "abajo"], ["vuelta", "arriba"], ["y2", "abiertos"], ["lo", "abajo"], ["cada", "jarras"],
        ["bienvenida", "arriba"], ["que", "jarras"]],
      mira: [[0, 0, 0.2], ["y2", 1, 0], ["lo", 1, 0.1], ["cada", -1, 0], ["desayuno", -0.3, 1], ["bienvenida", 0, 0.2]],
    },
    // la rutina, en la encimera: el desayuno, el entreno y los tres gramos
    { tipo: "prop", que: "taza", x: 5620, y: ENCIMERA, s: 1.1, t0: "desayuno", t1: 99 },
    { tipo: "prop", que: "bolCereales", x: 5770, y: ENCIMERA, s: 1.0, t0: "desayuno", t1: 99 },
    { tipo: "prop", que: "mancuerna", x: 6020, y: ENCIMERA - 24, s: 1.0, t0: "entreno", t1: 99 },
    { tipo: "prop", que: "vaso", x: 6230, y: ENCIMERA, s: 1.0, t0: "tres", t1: 99 },
    { tipo: "icono", x: 6050, y: 960, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "y2", t1: ["lo", -0.05] },
    { tipo: "icono", x: 6330, y: 960, icono: "repeat", color: "#16A34A", size: 70, deco: true, t0: "lo", t1: ["cada", -0.05] },
    { tipo: "brillos", x: 5925, y: 1000, t0: "bienvenida", t1: ["que", -0.3] },
    { tipo: "pildora", x: M[0], y: 1690, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["vacaciones", -0.05], size: 58, w: 760 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…LAS VACACIONES…", icono: "island", color: "#16A34A", t0: "vacaciones", t1: ["playa", -0.05], size: 58, w: 800 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…EN LA PLAYA…", icono: "umbrella-simple", color: "#F97316", t0: "playa", t1: ["encimera", -0.05], size: 58, w: 680 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…DE LA ENCIMERA", icono: "cooking-pot", color: "#B8864B", t0: "encimera", t1: ["hoy", -0.05], size: 58, w: 800 },
    { tipo: "pildora", x: M2[0], y: 1690, texto: "HOY: ¡VUELVE LA RUTINA!", icono: "repeat", color: "#1D6BFF", t0: "hoy", t1: ["fuera", -0.05], size: 56, w: 1020 },
    { tipo: "pildora", x: M2[0], y: 1690, texto: "FUERA GAFAS DE SOL…", icono: "sunglasses", color: "#111317", t0: "fuera", t1: ["y1", -0.05], size: 56, w: 900 },
    { tipo: "pildora", x: B[0], y: 630, texto: "…¡Y DE VUELTA A LA BALDA!", icono: "arrow-fat-up", color: "#1D6BFF", t0: "y1", t1: ["y2", -0.05], size: 56, w: 1060 },
    { tipo: "pildora", x: B[0], y: 630, texto: "«¿Y AHORA QUÉ HACEMOS?»", icono: "question", color: "#D62828", t0: "y2", t1: ["lo", -0.05], size: 56, w: 1040 },
    { tipo: "pildora", x: B[0], y: 630, texto: "«¡LO DE SIEMPRE!»", icono: "repeat", color: "#B8864B", t0: "lo", t1: ["cada", -0.05], size: 56, w: 760 },
    { tipo: "pildora", x: B[0], y: 630, texto: "CADA DÍA, A SU HORA:", icono: "clock", color: "#1D6BFF", t0: "cada", t1: ["desayuno", -0.05], size: 56, w: 900 },
    { tipo: "pildora", x: B[0], y: 630, texto: "EL DESAYUNO…", icono: "coffee", color: "#B8864B", t0: "desayuno", t1: ["entreno", -0.05], size: 56, w: 640 },
    { tipo: "pildora", x: B[0], y: 630, texto: "…EL ENTRENO…", icono: "barbell", color: "#DB2777", t0: "entreno", t1: ["y3", -0.05], size: 56, w: 640 },
    { tipo: "pildora", x: B[0], y: 630, texto: "…Y 3 GRAMOS", icono: "scales", color: "#16A34A", t0: "y3", t1: ["bienvenida", -0.05], size: 56, w: 600 },
    { tipo: "pildora", x: B[0], y: 630, texto: "¡BIENVENIDA, RUTINA!", icono: "calendar-check", color: "#EC4899", t0: "bienvenida", t1: ["que", -0.3], size: 56, w: 920 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5905, y: 533, titulo: "¿Y EN EL CAP. 34?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡llega un bote nuevo!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "y1"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["playa", "pop-2", -16, "la playa"],
    ["vuelve", "campanilla", -15, "¡vuelve la rutina!"],
    ["fuera", "pop-1", -15, "fuera gafas"],
    [["fuera", J("ca")], "pop-2", -17, "fuera gafas"],
    [["vuelta", J("cr")], "boing", -18, "saltan"],
    [["vuelta", J("pr")], "boing", -19, "saltan"],
    [["vuelta", J("ca") + 0.55], "golpe-madera", -17, "aterrizan en la balda"],
    ["ahora", "pop-3", -16, "¿y ahora?"],
    ["lo", "pop-1", -15, "¡lo de siempre!"],
    ["desayuno", "pop-2", -15, "el desayuno"],
    ["entreno", "pop-2", -15, "el entreno"],
    ["tres", "pop-2", -15, "el vaso"],
    ["bienvenida", "campanilla", -16, "¡bienvenida, rutina!"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
