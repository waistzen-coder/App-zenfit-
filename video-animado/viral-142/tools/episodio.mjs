// Vídeo viral 142: «El Armario · cap. 28: ¡una cita!» (lo pidió la llamada del cap. 27: «¿Y en el cap. 28?», con el
// ejemplo «¡una cita!»). Anteriormente: el whey se enamoró de la crema de cacahuete. Hoy, una cita: el whey se pone
// guapo (se pone las gafas), se lanza y le pregunta: «¿Quieres cenar conmigo… en el bol de cereales?». «¡Sí, quiero!».
// Bajan de la balda a la encimera, junto al bol… pero el pre-entreno lo ha visto todo. Solo los botes. Sin promesas de
// salud. Novedad del motor común: el bote vivo acepta gafas con claves (0→1) y se las pone en ese momento.
const CR_X = 5560, PR_X = 5810, WH_X = 6110, CA_X = 6420; // la creatina (narra), el pre-entreno, el whey y la crema
const WH_ABAJO = 6050, BOL_X = 6290, CA_ABAJO = 6500; // en la encimera: el whey, el bol y la crema
const ENCIMERA = 1500, BALDA = 1120;
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const C = [6420, 990, 1.1]; // la crema de cacahuete
const H = [6265, 1000, 1.0]; // los dos
const W = [6110, 980, 1.1]; // el whey se pone guapo
const D = [6265, 1000, 1.05]; // la pregunta
const P = [6100, 1150, 0.82]; // el pre-entreno lo ve todo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// de la balda a la encimera: un saltito hacia arriba y cae
const baja = (w, d) => [[[w, d], BALDA], [[w, d + 0.18], BALDA - 90, "o"], [[w, d + 0.42], ENCIMERA, "i"]];

export default {
  numero: 142,
  palabras: {
    anteriormente: ["Anteriormente"], el2: ["el", 2], enamoro: ["enamoró"], la1: ["la", 1], cacahuete: ["cacahuete"], hoy: ["Hoy"], cita: ["cita"],
    el3: ["El", 3], pone: ["pone"], guapo: ["guapo"], y1: ["y", 1], lanza: ["lanza"], quieres: ["Quieres"], conmigo: ["conmigo"], en2: ["en", 2],
    bol: ["bol"], si: ["Sí"], quiero: ["quiero"], pero: ["Pero"], lo: ["lo"], visto: ["visto"], todo: ["todo"], que: ["Qué"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "whey", "enamoro", "crema", "cacahuete", "cita", "guapo", "lanza", "cenar", "conmigo", "bol", "cereales", "si", "quiero",
    "pre-entreno", "visto", "todo", "veintinueve", "comenta"],

  cam: [
    ...plano(0, ["la1", -0.01], G, true),
    ...plano("la1", ["hoy", -0.01], C),
    ...plano("hoy", ["el3", -0.01], H),
    ...plano("el3", ["quieres", -0.01], W),
    ...plano("quieres", ["pero", -0.01], D),
    ...plano("pero", ["que", -0.25], P),
    [["que", 0.15], 6265, 1050, 0.98, "io3"],
    [["fin", 0.5], 6265, 1049, 0.99, "s"],
  ],
  sacudidas: [["si", 0.05, 2], ["visto", 0.05, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1, t0: -1 },
    // el bol de cereales: el sitio de la cita
    { tipo: "prop", que: "bolCereales", fondo: true, x: BOL_X, y: ENCIMERA, s: 0.9, t0: -1 },
    {
      // el whey: se pone las gafas, se lanza y la invita a cenar
      tipo: "botevivo", fondo: true, x: WH_X, y: BALDA, s: 1, alto: 110, t0: -1, diseno: WHEY, lineas: [4],
      gafas: [[0, 0], [["pone", 0], 0], [["pone", 0.3], 1, "o"]],
      saltos: [["lanza", 0]],
      xk: [[0, WH_X], [["lanza", 0], WH_X], [["lanza", 0.4], WH_X + 30, "io"], [["quiero", 0.2], WH_X + 30], [["quiero", 0.62], WH_ABAJO, "io"]],
      yk: [[0, BALDA], ...baja("quiero", 0.2)],
      rot: [[0, 0], [["quieres", 0], 0], [["quieres", 0.2], 6, "io"], [["si", 0], 6], [["si", 0.2], 0, "io"]],
      temblor: [[0, 0], [["enamoro", 0], 0], [["enamoro", 0.05], 0.35], [["la1", 0], 0.35], [["la1", 0.1], 0], [["cita", 0], 0], [["cita", 0.05], 0.3],
        [["el3", 0], 0]],
      emo: [[0, "alegre"], ["enamoro", "feliz"], ["hoy", "sorpresa"], ["cita", "feliz"], ["pone", "seria"], ["guapo", "alegre"], ["quieres", "feliz"],
        ["si", "sorpresa"], [["si", 0.3], "feliz"]],
      brazos: [[0, "jarras"], ["enamoro", "posa"], ["hoy", "arriba"], ["el3", "jarras"], ["pone", "arriba"], ["guapo", "posa"], ["lanza", "abiertos"],
        ["quieres", "senala"], ["bol", "abiertos"], ["si", "arriba"], ["pero", "jarras"]],
      mira: [[0, 1, 0.1], ["pone", 0, 0.2], ["guapo", 0, 0.2], ["lanza", 1, 0], ["bol", 0.5, 1], ["si", 1, 0], ["pero", 1, 0], ["que", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: CR_X, y: BALDA, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 6, 7],
      emo: [[0, "alegre"], ["enamoro", "feliz"], ["hoy", "feliz"], ["pone", "alegre"], ["si", "feliz"], ["pero", "sorpresa"], ["que", "alegre"]],
      brazos: [[0, "jarras"], ["anteriormente", "senala"], ["hoy", "arriba"], ["el3", "senala"], ["quieres", "jarras"], ["si", "arriba"], ["pero", "senala"],
        ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["pero", 1, 0.5], ["que", 0, 0.2]],
    },
    {
      // el pre-entreno: lo ve todo
      tipo: "botevivo", fondo: true, x: PR_X, y: BALDA, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, habla: [],
      temblor: [[0, 0], [["visto", 0], 0], [["visto", 0.05], 0.5], [["que", -0.2], 0.5], [["que", 0], 0]],
      emo: [[0, "aburrida"], ["cita", "sorpresa"], ["el3", "aburrida"], ["si", "sorpresa"], ["pero", "seria"], ["visto", "enfadada"], ["que", "enfadada"]],
      brazos: [[0, "jarras"], ["cita", "abiertos"], ["el3", "jarras"], ["si", "abiertos"], ["pero", "jarras"], ["visto", "abiertos"]],
      mira: [[0, 1, 0.1], ["pero", 1, 0.7], ["que", 0, 0.2]],
    },
    {
      // la crema de cacahuete: «¡Sí, quiero!»
      tipo: "botevivo", fondo: true, x: CA_X, y: BALDA, s: 0.8, alto: 100, t0: -1, diseno: CACA, lineas: [5],
      saltos: [["si", 0]],
      xk: [[0, CA_X], [["quiero", 0.28], CA_X], [["quiero", 0.7], CA_ABAJO, "io"]],
      yk: [[0, BALDA], ...baja("quiero", 0.28)],
      emo: [[0, "alegre"], ["cacahuete", "feliz"], ["hoy", "sorpresa"], ["cita", "feliz"], ["quieres", "sorpresa"], ["si", "feliz"]],
      brazos: [[0, "jarras"], ["cacahuete", "saludo"], ["hoy", "abajo"], ["quieres", "abajo"], ["si", "arriba"], ["quiero", "posa"], ["pero", "jarras"]],
      saluda: [[["cacahuete", 0], ["hoy", -0.1]]],
      mira: [[0, -1, 0.1], ["cacahuete", 0, 0.2], ["hoy", -1, 0], ["si", -1, 0], ["pero", -1, 0], ["que", 0, 0.2]],
    },
    { tipo: "icono", x: WH_X + 175, y: 820, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "enamoro", t1: ["la1", -0.05] },
    { tipo: "icono", x: WH_X + 165, y: 960, icono: "heart", color: "#F472B6", size: 60, deco: true, t0: "enamoro", t1: ["la1", -0.05] },
    { tipo: "icono", x: WH_X + 195, y: 735, icono: "sparkle", color: "#F59E0B", size: 64, deco: true, t0: "guapo", t1: ["quieres", -0.05] },
    { tipo: "icono", x: BOL_X - 30, y: 1290, icono: "arrow-fat-down", color: "#16A34A", size: 80, deco: true, t0: "bol", t1: ["si", -0.05] },
    { tipo: "icono", x: 6610, y: 880, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "si", t1: ["pero", -0.05] },
    { tipo: "icono", x: 6640, y: 1010, icono: "heart", color: "#F472B6", size: 60, deco: true, t0: "si", t1: ["pero", -0.05] },
    { tipo: "icono", x: BOL_X, y: 1270, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "pero", t1: ["que", -0.05] },
    { tipo: "icono", x: PR_X + 250, y: 880, icono: "eye", color: "#D62828", size: 90, tiembla: true, deco: true, t0: "visto", t1: ["que", -0.05] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["el2", -0.05], size: 60, w: 770 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…EL WHEY SE ENAMORÓ…", icono: "heart", color: "#EC4899", t0: "el2", t1: ["la1", -0.05], size: 56, w: 880 },
    { tipo: "pildora", x: C[0], y: 640, texto: "¡DE LA CREMA DE CACAHUETE!", icono: "jar", color: "#B8864B", t0: "la1", t1: ["hoy", -0.05], size: 42, w: 836 },
    { tipo: "pildora", x: H[0], y: 615, texto: "HOY: ¡UNA CITA!", icono: "heart", color: "#EC4899", t0: "hoy", t1: ["el3", -0.05], size: 58, w: 680 },
    { tipo: "pildora", x: W[0], y: 630, texto: "EL WHEY SE PONE GUAPO…", icono: "sparkle", color: "#5B3A29", t0: "el3", t1: ["y1", -0.05], size: 44, w: 800 },
    { tipo: "pildora", x: W[0], y: 630, texto: "…¡Y SE LANZA!", icono: "arrow-fat-right", color: "#EC4899", t0: "y1", t1: ["quieres", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: D[0], y: 633, texto: "«¿QUIERES CENAR CONMIGO…»", icono: "fork-knife", color: "#5B3A29", t0: "quieres", t1: ["en2", -0.05], size: 44, w: 870 },
    { tipo: "pildora", x: D[0], y: 633, texto: "«…EN EL BOL DE CEREALES?»", icono: "bowl-food", color: "#16A34A", t0: "en2", t1: ["si", -0.05], size: 44, w: 840 },
    { tipo: "pildora", x: D[0], y: 633, texto: "«¡SÍ, QUIERO!»", icono: "heart", color: "#EC4899", t0: "si", t1: ["pero", -0.05], size: 56, w: 600 },
    { tipo: "pildora", x: P[0], y: 680, texto: "PERO EL PRE-ENTRENO…", icono: "eyes", color: "#D62828", t0: "pero", t1: ["lo", -0.05], size: 57, w: 860 },
    { tipo: "pildora", x: P[0], y: 680, texto: "…¡LO HA VISTO TODO!", icono: "eye", color: "#D62828", t0: "lo", t1: ["que", -0.3], size: 57, w: 830 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 6265, y: 774, titulo: "¿Y EN EL CAP. 29?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡los celos!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["la1", "hoy", "el3", "quieres", "pero"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["enamoro", "campanilla", -14, "se enamoró"],
    [["enamoro", 0.15], "pop-2", -18, "corazón"],
    ["cita", "pop-1", -14, "¡una cita!"],
    [["pone", 0.25], "click-2", -12, "las gafas"],
    ["guapo", "campanilla", -16, "guapo"],
    ["lanza", "whoosh-2", -17, "se lanza"],
    [["lanza", 0.42], "golpe-madera", -18, "cae"],
    ["bol", "pop-3", -15, "el bol"],
    ["si", "campanilla", -13, "¡sí!"],
    [["si", 0.15], "pop-2", -17, "corazón"],
    [["quiero", 0.2], "whoosh-1", -17, "bajan"],
    [["quiero", 0.62], "golpe-madera", -15, "llegan a la encimera"],
    ["visto", "boing", -15, "lo ha visto todo"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
