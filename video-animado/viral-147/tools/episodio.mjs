// Vídeo viral 147: «El Armario · cap. 29: ¡los celos!» (lo pidió la llamada del cap. 28: «¿Y en el cap. 29?», con el
// ejemplo «¡los celos!»). Anteriormente: la primera cita (el whey y la crema de cacahuete, en la encimera junto al bol)…
// y el pre-entreno lo vio todo. Hoy, los celos: el pre-entreno se pone rojo (todo se tiñe de rojo), salta a la encimera y
// se mete en medio: «¡El whey era mi compañero de balda!». La crema: «¡Pues ven a cenar con nosotros!». Y al final, cena
// para tres en el bol de cereales. Solo los botes. Sin promesas de salud.
const CR_X = 5560, PR_X = 5810; // en la balda: la creatina (narra) y el pre-entreno
const WH_X = 6050, BOL_X = 6290, CA_X = 6500; // en la encimera: el whey, el bol y la crema (donde acabó el cap. 28)
const PR_ABAJO = 6170, WH_EMPUJADO = 5950; // el pre-entreno se mete en medio y aparta al whey
const ENCIMERA = 1500, BALDA = 1120;
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const H = [6275, 1360, 1.05]; // la pareja, en la encimera
const P = [5810, 980, 1.1]; // el pre-entreno, en la balda
const M = [6000, 1250, 0.85]; // salta a la encimera
const D = [6230, 1360, 1.05]; // la discusión
const F = [6230, 1330, 0.95]; // cena para tres
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// todo se tiñe de rojo: un poco al «rojo», más al «todavía más rojo»
const ROJO = [[0, 0], [["rojo1", 0], 0], [["rojo1", 0.25], 0.12, "o"], [["rojo2", 0], 0.12], [["rojo2", 0.25], 0.26, "o"], [["salta", -0.01], 0.26],
  ["salta", 0, "step"]];

export default {
  numero: 147,
  palabras: {
    anteriormente: ["Anteriormente"], la1: ["la", 1], cita: ["cita"], y1: ["y", 1], vio: ["vio"], hoy: ["Hoy"], celos: ["celos"], el3: ["El", 3],
    rojo1: ["rojo", 1], todavia: ["todavía"], rojo2: ["rojo", 2], salta: ["Salta"], y2: ["y", 2], mete: ["mete"], medio: ["medio"], el4: ["El", 4],
    whey: ["whey"], balda: ["balda"], pues: ["Pues"], cenar: ["cenar"], nosotros: ["nosotros"], y3: ["Y", 3], final: ["final"], cena: ["cena"],
    tres: ["tres"], bol: ["bol"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "cita", "pre-entreno", "vio", "todo", "celos", "rojo", "todavia", "salta", "encimera", "medio", "whey", "companero", "balda",
    "cenar", "nosotros", "final", "cena", "tres", "bol", "cereales", "treinta", "comenta"],

  cam: [
    ...plano(0, ["la1", -0.01], G, true),
    ...plano("la1", ["y1", -0.01], H),
    ...plano("y1", ["salta", -0.01], P),
    ...plano("salta", ["el4", -0.01], M),
    ...plano("el4", ["y3", -0.01], D),
    ...plano("y3", ["que", -0.25], F),
    [["que", 0.15], 6265, 1050, 0.98, "io3"],
    [["fin", 0.5], 6265, 1049, 0.99, "s"],
  ],
  sacudidas: [["celos", 0.05, 2], ["rojo2", 0.05, 3], [["salta", 0.6], 0.05, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1, t0: -1 },
    // el bol de cereales: el sitio de la cita (y de la cena para tres)
    { tipo: "prop", que: "bolCereales", fondo: true, x: BOL_X, y: ENCIMERA, s: 0.9, t0: -1 },
    {
      // el whey: con las gafas de la cita; el pre-entreno lo aparta
      tipo: "botevivo", fondo: true, x: WH_X, y: ENCIMERA, s: 1, alto: 110, t0: -1, diseno: WHEY, habla: [],
      gafas: [[0, 1]],
      xk: [[0, WH_X], [["mete", 0], WH_X], [["mete", 0.3], WH_EMPUJADO, "o"], [["y3", 0], WH_EMPUJADO], [["y3", 0.5], WH_X - 40, "io"]],
      rot: [[0, 0], [["mete", 0], 0], [["mete", 0.15], -10, "o"], [["mete", 0.45], 0, "io"]],
      emo: [[0, "feliz"], ["celos", "sorpresa"], ["mete", "sorpresa"], ["el4", "triste"], ["pues", "alegre"], ["y3", "feliz"]],
      brazos: [[0, "posa"], ["celos", "abiertos"], ["mete", "abiertos"], ["el4", "abajo"], ["pues", "jarras"], ["y3", "arriba"], ["que", "jarras"]],
      mira: [[0, 1, 0], ["mete", 1, 0], ["el4", 1, 0], ["y3", 1, 0.3], ["que", 0, 0.2]],
    },
    {
      // la crema de cacahuete: lo invita a cenar
      tipo: "botevivo", fondo: true, x: CA_X, y: ENCIMERA, s: 0.8, alto: 100, t0: -1, diseno: CACA, lineas: [5],
      saltos: [["pues", 0]],
      emo: [[0, "feliz"], ["celos", "sorpresa"], ["el4", "triste"], ["pues", "feliz"], ["y3", "feliz"]],
      brazos: [[0, "posa"], ["celos", "abiertos"], ["el4", "abajo"], ["pues", "abiertos"], ["cenar", "senala"], ["y3", "arriba"], ["que", "jarras"]],
      mira: [[0, -1, 0], ["el4", -1, 0], ["pues", -1, 0], ["y3", -1, 0.3], ["que", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: CR_X, y: BALDA, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 6, 7],
      emo: [[0, "alegre"], ["cita", "feliz"], ["y1", "sorpresa"], ["hoy", "seria"], ["salta", "sorpresa"], ["y3", "feliz"], ["que", "alegre"]],
      brazos: [[0, "jarras"], ["anteriormente", "senala"], ["hoy", "jarras"], ["salta", "abiertos"], ["y3", "arriba"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["y1", 1, 0], ["salta", 1, 0.5], ["que", 0, 0.2]],
    },
    {
      // el pre-entreno: celoso, salta a la encimera y se mete en medio
      tipo: "botevivo", fondo: true, x: PR_X, y: BALDA, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [4],
      xk: [[0, PR_X], [["salta", 0.1], PR_X], [["salta", 0.7], PR_ABAJO, "io"]],
      yk: [[0, BALDA], [["salta", 0.1], BALDA], [["salta", 0.35], BALDA - 120, "o"], [["salta", 0.7], ENCIMERA, "i"]],
      temblor: [[0, 0], [["vio", 0], 0], [["vio", 0.05], 0.4], [["hoy", 0], 0.4], [["celos", 0], 0.4], [["rojo1", 0], 0.6], [["rojo2", 0], 1],
        [["salta", 0], 1], [["salta", 0.05], 0], [["el4", 0], 0], [["el4", 0.05], 0.5], [["pues", 0], 0.5], [["pues", 0.1], 0]],
      emo: [[0, "seria"], ["vio", "enfadada"], ["hoy", "enfadada"], ["el4", "enfadada"], ["pues", "sorpresa"], ["y3", "feliz"]],
      brazos: [[0, "jarras"], ["vio", "abiertos"], ["celos", "jarras"], ["rojo2", "arriba"], ["salta", "arriba"], ["mete", "abiertos"], ["el4", "senala"],
        ["pues", "abajo"], ["y3", "arriba"], ["que", "jarras"]],
      mira: [[0, 1, 0.6], ["hoy", 0, 0.2], ["salta", 1, 0.3], ["el4", -1, 0], ["pues", 1, 0], ["y3", 1, 0.3], ["que", 0, 0.2]],
    },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#FF1F1F", t0: -1, nivel: ROJO },
    // anteriormente: la cita
    { tipo: "icono", x: BOL_X, y: 1260, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "cita", t1: ["y1", -0.05] },
    { tipo: "icono", x: PR_X + 230, y: 880, icono: "eye", color: "#D62828", size: 90, tiembla: true, deco: true, t0: "vio", t1: ["hoy", -0.05] },
    // los celos
    { tipo: "icono", x: PR_X + 230, y: 880, icono: "heart-break", color: "#D62828", size: 90, tiembla: true, deco: true, t0: "celos", t1: ["el3", -0.05] },
    { tipo: "icono", x: PR_X + 230, y: 880, icono: "fire", color: "#F97316", size: 100, tiembla: true, deco: true, t0: "rojo2", t1: ["salta", -0.05] },
    // cena para tres
    { tipo: "icono", x: 5990, y: 1060, icono: "heart", color: "#EC4899", size: 70, deco: true, t0: "tres", t1: ["que", -0.05] },
    { tipo: "icono", x: 6230, y: 1040, icono: "heart", color: "#F472B6", size: 70, deco: true, t0: "tres", t1: ["que", -0.05] },
    { tipo: "icono", x: 6470, y: 1060, icono: "heart", color: "#EC4899", size: 70, deco: true, t0: "tres", t1: ["que", -0.05] },
    { tipo: "icono", x: BOL_X + 80, y: 1300, icono: "arrow-fat-down", color: "#16A34A", size: 80, deco: true, t0: "bol", t1: ["que", -0.05] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["la1", -0.05], size: 60, w: 770 },
    { tipo: "pildora", x: H[0], y: 1010, texto: "…LA PRIMERA CITA…", icono: "heart", color: "#EC4899", t0: "la1", t1: ["y1", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: P[0], y: 630, texto: "…¡Y EL PRE-ENTRENO LO VIO!", icono: "eye", color: "#D62828", t0: "y1", t1: ["hoy", -0.05], size: 44, w: 860 },
    { tipo: "pildora", x: P[0], y: 630, texto: "HOY: ¡LOS CELOS!", icono: "heart-break", color: "#D62828", t0: "hoy", t1: ["el3", -0.05], size: 52, w: 680 },
    { tipo: "pildora", x: P[0], y: 630, texto: "SE PONE ROJO…", icono: "fire", color: "#D62828", t0: "el3", t1: ["todavia", -0.05], size: 52, w: 580 },
    { tipo: "pildora", x: P[0], y: 630, texto: "…¡TODAVÍA MÁS ROJO!", icono: "fire", color: "#F97316", t0: "todavia", t1: ["salta", -0.25], size: 50, w: 760 },
    { tipo: "pildora", x: M[0], y: 1680, texto: "SALTA A LA ENCIMERA…", icono: "arrow-fat-down", color: "#D62828", t0: "salta", t1: ["y2", -0.05], size: 56, w: 920 },
    { tipo: "pildora", x: M[0], y: 1680, texto: "…¡Y SE METE EN MEDIO!", icono: "arrows-left-right", color: "#D62828", t0: "y2", t1: ["el4", -0.25], size: 56, w: 940 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¡EL WHEY ERA MI…»", icono: "smiley-angry", color: "#D62828", t0: "el4", t1: ["balda", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«…COMPAÑERO DE BALDA!»", icono: "users", color: "#D62828", t0: "balda", t1: ["pues", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¡VEN A CENAR CON NOSOTROS!»", icono: "fork-knife", color: "#B8864B", t0: "pues", t1: ["y3", -0.25], size: 44, w: 870 },
    { tipo: "pildora", x: F[0], y: 940, texto: "Y AL FINAL…", icono: "heart", color: "#EC4899", t0: "y3", t1: ["cena", -0.05], size: 52, w: 500 },
    { tipo: "pildora", x: F[0], y: 940, texto: "¡CENA PARA TRES!", icono: "users-three", color: "#EC4899", t0: "cena", t1: ["bol", -0.05], size: 52, w: 660 },
    { tipo: "pildora", x: F[0], y: 940, texto: "…EN EL BOL DE CEREALES", icono: "bowl-food", color: "#16A34A", t0: "bol", t1: ["que", -0.3], size: 50, w: 860 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 6265, y: 774, titulo: "¿Y EN EL CAP. 30?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el cumpleaños!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["la1", "y1", "salta", "el4", "y3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["cita", "pop-2", -16, "la cita"],
    ["vio", "boing", -15, "lo vio todo"],
    ["celos", "pop-1", -13, "¡los celos!"],
    ["rojo1", "whoosh-1", -17, "rojo"],
    ["rojo2", "golpe-climax", -16, "más rojo"],
    [["salta", 0.1], "whoosh-2", -17, "salta"],
    [["salta", 0.7], "golpe-madera", -14, "cae en la encimera"],
    ["mete", "punch", -16, "se mete en medio"],
    ["pues", "campanilla", -15, "¡ven a cenar!"],
    ["tres", "pop-2", -15, "corazones"],
    ["bol", "pop-3", -15, "el bol"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
