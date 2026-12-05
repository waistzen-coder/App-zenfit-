// Vídeo viral 137: «El Armario · cap. 27: ¡llega un vecino!» (lo pidió la llamada del cap. 26: «¿Y en el cap. 27?», con
// el ejemplo «¡llega un vecino!»). Anteriormente: se mudaron a la balda de arriba. Hoy llega un vecino: un tarro de
// crema de cacahuete, que entra por la encimera y sube a la balda de un salto. «¡Hola, vecinos! ¿Hay sitio para uno
// más?». El pre-entreno, celoso, no le deja pasar… pero el whey se enamora. Solo los botes. Sin promesas de salud.
const CR_X = 5560, WH_X = 5850, PR_X = 6130, CA_X = 6400; // la creatina (narra), el whey, el pre-entreno y el vecino
const ENCIMERA = 1500, BALDA = 1120; // donde se apoyan los botes: abajo y en la balda
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const V = [6380, 1000, 1.1]; // el vecino
const G2 = [6150, 1000, 1.0]; // el pre-entreno no le deja pasar
const W = [5880, 1000, 1.05]; // el whey se enamora
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// un salto de la encimera a la balda: sube por encima y cae
const sube = (w, d, alto = BALDA) => [[[w, d], ENCIMERA], [[w, d + 0.22], alto - 60, "o"], [[w, d + 0.42], alto, "i"]];

export default {
  numero: 137,
  palabras: {
    anteriormente: ["Anteriormente"], mudamos: ["mudamos"], hoy: ["Hoy"], llega: ["llega"], vecino: ["vecino"], es: ["Es"], la2: ["la", 2],
    cacahuete: ["cacahuete"], hola: ["Hola"], hay: ["Hay"], mas: ["más"], el2: ["El", 2], celoso: ["celoso"], no: ["no"], deja: ["deja"], pasar: ["pasar"],
    pero: ["Pero"], se: ["se"], enamora: ["enamora"], pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "mudamos", "balda", "arriba", "vecino", "crema", "cacahuete", "hola", "vecinos", "sitio", "uno", "mas", "pre-entreno", "celoso",
    "pasar", "whey", "enamora", "veintiocho", "comenta"],

  cam: [
    ...plano(0, ["es", -0.01], G, true),
    ...plano("es", ["el2", -0.01], V),
    ...plano("el2", ["pero", -0.01], G2),
    ...plano("pero", ["pasa", -0.3], W),
    [["pasa", 0.1], 5970, 780, 0.98, "io3"],
    [["fin", 0.5], 5970, 779, 0.99, "s"],
  ],
  sacudidas: [["no", 0.3, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1, t0: -1 },
    {
      // el whey: se enamora del vecino (tiembla de emoción)
      tipo: "botevivo", fondo: true, x: WH_X, y: BALDA, s: 1, alto: 110, t0: -1, gafas: true, diseno: WHEY, habla: [],
      temblor: [[0, 0], [["enamora", 0], 0], [["enamora", 0.05], 0.35], [["pasa", -0.4], 0.35], [["pasa", -0.3], 0]],
      emo: [[0, "alegre"], ["vecino", "sorpresa"], ["hola", "alegre"], ["celoso", "sorpresa"], ["pero", "alegre"], ["enamora", "feliz"], ["pasa", "feliz"]],
      brazos: [[0, "jarras"], ["vecino", "arriba"], ["hola", "saludo"], ["el2", "jarras"], ["pero", "abiertos"], ["enamora", "posa"], ["pasa", "saludo"]],
      saluda: [[["hola", 0.1], ["hay", 0.3]], [["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["llega", 1, 0.3], ["el2", 1, 0], ["pero", 1, 0], ["pasa", 0, 0.2]],
    },
    {
      // la creatina: narra
      tipo: "botevivo", fondo: true, x: CR_X, y: BALDA, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      emo: [[0, "alegre"], ["hoy", "feliz"], ["vecino", "alegre"], ["hola", "feliz"], ["celoso", "seria"], ["pero", "alegre"], ["enamora", "sorpresa"],
        ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["mudamos", "arriba"], ["hoy", "jarras"], ["vecino", "senala"], ["hola", "saludo"], ["el2", "jarras"], ["pero", "senala"],
        ["pasa", "saludo"]],
      saluda: [[["hola", 0.1], ["hay", 0.2]], [["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["vecino", 1, 0.3], ["el2", 1, 0], ["pero", 1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: celoso, no le deja pasar
      tipo: "botevivo", fondo: true, x: PR_X, y: BALDA, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, habla: [],
      xk: [[0, PR_X], [["no", 0.1], PR_X], [["no", 0.35], PR_X + 60, "io"], [["pero", -0.1], PR_X + 60]],
      temblor: [[0, 0], [["no", 0.3], 0], [["no", 0.35], 0.5], [["pasar", 0.4], 0.5], [["pasar", 0.5], 0]],
      emo: [[0, "alegre"], ["vecino", "sorpresa"], ["hola", "seria"], ["celoso", "enfadada"], ["pero", "sorpresa"], ["pasa", "aburrida"]],
      brazos: [[0, "jarras"], ["vecino", "arriba"], ["hola", "jarras"], ["el2", "jarras"], ["no", "abiertos"], ["pero", "jarras"], ["pasa", "jarras"]],
      mira: [[0, 0, 0.2], ["llega", 1, 0.3], ["el2", 1, 0], ["pero", -1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el vecino: entra por la encimera, sube a la balda de un salto… y el pre-entreno no le deja pasar
      tipo: "botevivo", fondo: true, x: CA_X, y: ENCIMERA, s: 0.8, alto: 100, t0: "llega", diseno: CACA, lineas: [4],
      xk: [[0, 7000], [["llega", 0], 7000], [["vecino", 0.4], CA_X, "o"], [["no", 0], CA_X], [["no", 0.3], CA_X - 50, "io"], [["deja", 0.3], CA_X + 20, "io"]],
      yk: [[0, ENCIMERA], ...sube("es", -0.15)],
      emo: [[0, "alegre"], ["es", "feliz"], ["hola", "feliz"], ["no", "sorpresa"], ["deja", "triste"], ["enamora", "sorpresa"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["es", "arriba"], ["hola", "saludo"], ["hay", "abiertos"], ["no", "abiertos"], ["deja", "triste"], ["enamora", "jarras"], ["pasa", "saludo"]],
      saluda: [[["hola", 0], ["hay", 0]], [["pasa", 0.3], "fin"]],
      mira: [[0, -1, 0.2], ["es", -0.4, 0.2], ["hola", -1, 0], ["no", -1, 0.2], ["enamora", -1, 0], ["pasa", 0, 0.2]],
    },
    { tipo: "icono", x: 5990, y: 960, icono: "package", color: "#C08A5B", size: 110, deco: true, t0: "mudamos", t1: ["hoy", -0.05] },
    { tipo: "icono", x: 6420, y: 1050, icono: "user-plus", color: "#16A34A", size: 100, deco: true, t0: "vecino", t1: ["es", -0.05] },
    { tipo: "icono", x: CA_X + 200, y: 860, icono: "hand-waving", color: "#F59E0B", size: 90, deco: true, t0: "hola", t1: ["hay", -0.05] },
    { tipo: "icono", x: PR_X + 30, y: 760, icono: "prohibit", color: "#EF4444", size: 96, deco: true, t0: "no", t1: ["pero", -0.05] },
    { tipo: "icono", x: WH_X + 170, y: 820, icono: "heart", color: "#EC4899", size: 80, deco: true, t0: "enamora", t1: ["pasa", -0.3] },
    { tipo: "icono", x: WH_X + 160, y: 960, icono: "heart", color: "#F472B6", size: 64, deco: true, t0: "enamora", t1: ["pasa", -0.3] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["mudamos", -0.05], size: 60, w: 720 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…NOS MUDAMOS A LA BALDA", icono: "package", color: "#C2410C", t0: "mudamos", t1: ["hoy", -0.05], size: 56, w: 1000 },
    { tipo: "pildora", x: G[0], y: 645, texto: "HOY: ¡LLEGA UN VECINO!", icono: "user-plus", color: "#16A34A", t0: "hoy", t1: ["es", -0.25], size: 58, w: 980 },
    { tipo: "pildora", x: V[0], y: 680, texto: "¡LA CREMA DE CACAHUETE!", icono: "jar", color: "#B8864B", t0: "la2", t1: ["hola", -0.05], size: 42, w: 800 },
    { tipo: "pildora", x: V[0], y: 680, texto: "«¡HOLA, VECINOS!»", icono: "hand-waving", color: "#F59E0B", t0: "hola", t1: ["hay", -0.05], size: 44, w: 640 },
    { tipo: "pildora", x: V[0], y: 680, texto: "«¿HAY SITIO PARA UNO MÁS?»", icono: "question", color: "#B8864B", t0: "hay", t1: ["el2", -0.25], size: 42, w: 820 },
    { tipo: "pildora", x: G2[0], y: 650, texto: "EL PRE-ENTRENO, CELOSO…", icono: "smiley-angry", color: "#D62828", t0: "el2", t1: ["no", -0.05], size: 46, w: 860 },
    { tipo: "pildora", x: G2[0], y: 650, texto: "…¡NO LE DEJA PASAR!", icono: "prohibit", color: "#EF4444", t0: "no", t1: ["pero", -0.25], size: 46, w: 760 },
    { tipo: "pildora", x: W[0], y: 635, texto: "PERO EL WHEY…", icono: "eyes", color: "#5B3A29", t0: "pero", t1: ["se", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: W[0], y: 635, texto: "…¡SE ENAMORA!", icono: "heart", color: "#EC4899", t0: "se", t1: ["pasa", -0.3], size: 46, w: 560 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 505, titulo: "¿Y EN EL CAP. 28?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡una cita!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["es", "el2", "pero"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["mudamos", "pop-2", -15, "la mudanza"],
    ["hoy", "pop-1", -14, "hoy"],
    ["llega", "whoosh-1", -16, "entra el vecino"],
    [["es", -0.15], "whoosh-2", -17, "el salto"],
    [["es", 0.27], "golpe-madera", -15, "cae en la balda"],
    ["la2", "campanilla", -15, "¡la crema de cacahuete!"],
    ["hola", "pop-3", -16, "¡hola!"],
    [["no", 0.3], "crujido", -15, "no le deja pasar"],
    ["deja", "boing", -15, "rebota"],
    ["enamora", "campanilla", -13, "se enamora"],
    [["enamora", 0.15], "pop-2", -17, "corazón"],
    [["enamora", 0.3], "pop-2", -18, "corazón"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
