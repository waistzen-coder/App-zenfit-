// Vídeo viral 152: «El Armario · cap. 30: ¡el cumpleaños!» (lo pidió la llamada del cap. 29: «¿Y en el cap. 30?», con
// el ejemplo «¡el cumpleaños!»). Anteriormente: los celos… y cena para tres. Hoy es el cumpleaños de la creatina (que
// narra) y nadie se acuerda: todos miran a otro lado. Se apaga la luz… «¿Qué pasa?». En la oscuridad, el pre-entreno
// sube de un salto a la balda; vuelve la luz: «¡Sorpresa!» (una tarta de avena con tres velas, confeti y globos). La
// crema de cacahuete: «¡Felicidades, creatina!». «¡Os quiero, armario!». Solo los botes. Sin promesas de salud.
const CR_X = 5560; // en la balda: la creatina (narra)
const WH_X = 6010, PR_X = 6170, BOL_X = 6290, CA_X = 6500; // en la encimera, donde acabó el cap. 29
const TA_X = 5790, PR_ARRIBA = 6330; // en la balda, al «¡sorpresa!»: la tarta y el pre-entreno
const ENCIMERA = 1500, BALDA = 1120;
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const P = [5620, 1000, 1.1]; // la creatina, en la balda
const M = [6000, 1280, 0.8]; // nadie se acuerda; se apaga la luz
const S = [5950, 1100, 0.95]; // ¡sorpresa!
const W = [6000, 1280, 0.8]; // ¡felicidades!
const T = [5945, 1110, 1.05]; // la tarta
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
const OSCURO = [[0, 0], [["apaga", 0], 0], [["apaga", 0.3], 0.78, "o"], [["sorpresa", -0.01], 0.78], ["sorpresa", 0, "step"]];
const CONFETI = [[5420, 860, "#F59E0B"], [5700, 760, "#EC4899"], [6120, 800, "#1D6BFF"], [6480, 830, "#16A34A"]];

export default {
  numero: 152,
  palabras: {
    anteriormente: ["Anteriormente"], celos: ["celos"], y1: ["y", 1], cena: ["cena"], hoy: ["Hoy"], cumpleanos: ["cumpleaños"], y2: ["Y", 2],
    nadie1: ["nadie", 1], nadie2: ["nadie", 2], se: ["Se", 2], apaga: ["apaga"], luz: ["luz"], que1: ["qué", 1], sorpresa: ["Sorpresa"],
    felicidades: ["Felicidades"], y3: ["Y", 3], tarta: ["tarta"], avena: ["avena"], con: ["con"], tres2: ["tres", 2], os: ["Os"], quiero: ["quiero"],
    que2: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "celos", "cena", "tres", "cumpleanos", "nadie", "acuerda", "apaga", "luz", "pasa", "sorpresa", "felicidades", "creatina",
    "tarta", "avena", "velas", "quiero", "treinta", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["y2", -0.01], P),
    ...plano("y2", ["sorpresa", -0.01], M),
    ...plano("sorpresa", ["felicidades", -0.01], S),
    ...plano("felicidades", ["y3", -0.01], W),
    ...plano("y3", ["que2", -0.25], T),
    [["que2", 0.15], 5945, 1050, 0.98, "io3"],
    [["fin", 0.5], 5945, 1049, 0.99, "s"],
  ],
  sacudidas: [["sorpresa", 0.06, 3], ["os", 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1, t0: -1 },
    { tipo: "prop", que: "bolCereales", fondo: true, x: BOL_X, y: ENCIMERA, s: 0.9, t0: -1 },
    // la tarta: aparece en la balda con la luz
    { tipo: "prop", que: "tarta", fondo: true, x: TA_X, y: BALDA, s: 0.9, t0: "sorpresa", t1: 99 },
    {
      // el whey: las gafas de la cita
      tipo: "botevivo", fondo: true, x: WH_X, y: ENCIMERA, s: 1, alto: 110, t0: -1, diseno: WHEY, habla: [],
      gafas: [[0, 1]],
            emo: [[0, "feliz"], ["y2", "seria"], ["apaga", "seria"], ["sorpresa", "feliz"]],
      brazos: [[0, "posa"], ["y2", "abajo"], ["sorpresa", "arriba"], ["felicidades", "abiertos"], ["os", "arriba"], ["que2", "jarras"]],
      mira: [[0, -1, 0], ["y2", 1, -0.4], ["sorpresa", -1, -0.6], ["que2", 0, 0.2]],
    },
    {
      // la crema de cacahuete: «¡Felicidades, creatina!»
      tipo: "botevivo", fondo: true, x: CA_X, y: ENCIMERA, s: 0.8, alto: 100, t0: -1, diseno: CACA, lineas: [5],
            emo: [[0, "feliz"], ["y2", "seria"], ["sorpresa", "feliz"]],
      brazos: [[0, "posa"], ["y2", "abajo"], ["sorpresa", "arriba"], ["felicidades", "abiertos"], ["os", "arriba"], ["que2", "jarras"]],
      mira: [[0, -1, 0], ["y2", 1, -0.4], ["sorpresa", -1, -0.6], ["que2", 0, 0.2]],
    },
    {
      // la creatina: narra; es su cumpleaños
      tipo: "botevivo", fondo: true, x: CR_X, y: BALDA, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 6, 7],
      saltos: [["cumpleanos", 0], ["os", 0]],
      emo: [[0, "alegre"], ["celos", "seria"], ["cena", "feliz"], ["hoy", "feliz"], ["y2", "triste"], ["apaga", "sorpresa"], ["sorpresa", "sorpresa"],
        ["felicidades", "feliz"], ["os", "feliz"], ["que2", "alegre"]],
      brazos: [[0, "jarras"], ["anteriormente", "senala"], ["hoy", "arriba"], ["y2", "abajo"], ["apaga", "abiertos"], ["sorpresa", "arriba"],
        ["tarta", "senala"], ["os", "abiertos"], ["que2", "saludo"]],
      saluda: [[["que2", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["y2", 1, 0.6], ["apaga", 0, 0], ["sorpresa", 1, 0.2], ["felicidades", 1, 0.6], ["tarta", 1, 0.2], ["os", 0, 0.1],
        ["que2", 0, 0.2]],
    },
    {
      // el pre-entreno: en la oscuridad sube de un salto a la balda; «¡Sorpresa!»
      tipo: "botevivo", fondo: true, x: PR_X, y: ENCIMERA, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [4],
      xk: [[0, PR_X], [["luz", 0], PR_X], [["luz", 0.55], PR_ARRIBA, "io"]],
      yk: [[0, ENCIMERA], [["luz", 0], ENCIMERA], [["luz", 0.3], BALDA - 140, "o"], [["luz", 0.55], BALDA, "i"]],
      saltos: [["sorpresa", 0]],
      emo: [[0, "feliz"], ["celos", "enfadada"], ["cena", "feliz"], ["y2", "seria"], ["sorpresa", "feliz"]],
      brazos: [[0, "posa"], ["celos", "jarras"], ["cena", "arriba"], ["y2", "abajo"], ["sorpresa", "arriba"], ["felicidades", "abiertos"], ["os", "arriba"],
        ["que2", "jarras"]],
      mira: [[0, -1, 0], ["y2", 1, -0.4], ["sorpresa", -1, 0], ["que2", 0, 0.2]],
    },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#05070D", t0: -1, nivel: OSCURO },
    // anteriormente: los celos y la cena para tres
    { tipo: "icono", x: PR_X + 10, y: 1180, icono: "heart-break", color: "#D62828", size: 80, tiembla: true, deco: true, t0: "celos", t1: ["y1", -0.05] },
    { tipo: "icono", x: BOL_X, y: 1260, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "cena", t1: ["hoy", -0.05] },
    // su cumpleaños… y nadie se acuerda
    { tipo: "icono", x: CR_X + 200, y: 900, icono: "cake", color: "#EC4899", size: 90, deco: true, t0: "cumpleanos", t1: ["y2", -0.05] },
    { tipo: "icono", x: CR_X + 190, y: 900, icono: "smiley-sad", color: "#6B7280", size: 90, deco: true, t0: "nadie2", t1: ["se", -0.05] },
    { tipo: "icono", x: CR_X + 190, y: 900, icono: "question", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "que1", t1: ["sorpresa", -0.05] },
    // ¡sorpresa!: confeti y globos
    ...CONFETI.map(([x, y, c]) => ({ tipo: "icono", x, y, icono: "confetti", color: c, size: 90, deco: true, t0: "sorpresa", t1: ["y3", -0.05] })),
    { tipo: "icono", x: 5390, y: 1000, icono: "balloon", color: "#EC4899", size: 100, deco: true, t0: "sorpresa", t1: 99 },
    { tipo: "icono", x: 6100, y: 960, icono: "balloon", color: "#1D6BFF", size: 100, deco: true, t0: "sorpresa", t1: 99 },
    // ¡os quiero!
    { tipo: "icono", x: CR_X - 60, y: 830, icono: "heart", color: "#EC4899", size: 70, deco: true, t0: "os", t1: ["que2", -0.05] },
    { tipo: "icono", x: CR_X + 80, y: 800, icono: "heart", color: "#F472B6", size: 60, deco: true, t0: ["os", 0.05], t1: ["que2", -0.05] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["celos", -0.05], size: 60, w: 770 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…LOS CELOS…", icono: "heart-break", color: "#D62828", t0: "celos", t1: ["y1", -0.05], size: 60, w: 600 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…¡Y CENA PARA TRES!", icono: "users-three", color: "#EC4899", t0: "y1", t1: ["hoy", -0.05], size: 58, w: 840 },
    { tipo: "pildora", x: P[0], y: 640, texto: "HOY: ¡MI CUMPLEAÑOS!", icono: "cake", color: "#EC4899", t0: "hoy", t1: ["y2", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "Y NADIE SE ACUERDA…", icono: "smiley-sad", color: "#6B7280", t0: "y2", t1: ["nadie2", -0.05], size: 58, w: 900 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "…NADIE", icono: "smiley-sad", color: "#6B7280", t0: "nadie2", t1: ["se", -0.05], size: 58, w: 440 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "SE APAGA LA LUZ…", icono: "moon", color: "#1E293B", t0: "se", t1: ["que1", -0.05], size: 58, w: 820 },
    { tipo: "pildora", x: M[0], y: 1690, texto: "¿QUÉ PASA?", icono: "question", color: "#F59E0B", t0: "que1", t1: ["sorpresa", -0.05], size: 58, w: 550 },
    { tipo: "pildora", x: S[0], y: 700, texto: "«¡SORPRESA!»", icono: "confetti", color: "#D62828", t0: "sorpresa", t1: ["felicidades", -0.05], size: 60, w: 620 },
    { tipo: "pildora", x: W[0], y: 1700, texto: "«¡FELICIDADES, CREATINA!»", icono: "gift", color: "#B8864B", t0: "felicidades", t1: ["y3", -0.05], size: 58, w: 1100 },
    { tipo: "pildora", x: T[0], y: 735, texto: "UNA TARTA DE AVENA…", icono: "cake", color: "#B8864B", t0: "y3", t1: ["con", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: T[0], y: 735, texto: "…¡CON TRES VELAS!", icono: "cake", color: "#EC4899", t0: "con", t1: ["os", -0.05], size: 46, w: 700 },
    { tipo: "pildora", x: T[0], y: 735, texto: "«¡OS QUIERO, ARMARIO!»", icono: "heart", color: "#EC4899", t0: "os", t1: ["que2", -0.3], size: 46, w: 820 },
  ],
  cta: { t: ["que2", -0.05], siguenos: "comenta", x: 5945, y: 774, titulo: "¿Y EN EL CAP. 31?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la mudanza!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "y2", "felicidades", "y3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["celos", "pop-2", -16, "los celos"],
    ["cena", "pop-2", -16, "cena para tres"],
    ["cumpleanos", "campanilla", -15, "¡mi cumpleaños!"],
    ["nadie2", "pop-3", -16, "nadie"],
    [["apaga", 0.05], "click-2", -12, "se apaga la luz"],
    [["luz", 0.05], "whoosh-2", -19, "el pre-entreno salta en la oscuridad"],
    [["sorpresa", 0], "golpe-climax", -15, "¡sorpresa!"],
    [["sorpresa", 0.05], "choque-manos", -15, "confeti"],
    ["felicidades", "campanilla", -15, "¡felicidades!"],
    ["tres2", "pop-2", -15, "las velas"],
    ["os", "pop-1", -15, "¡os quiero!"],
    [["que2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
