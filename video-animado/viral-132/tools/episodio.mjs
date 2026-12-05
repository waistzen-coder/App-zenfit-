// Vídeo viral 132: «El Armario · cap. 26: ¡la mudanza!» (lo pidió la llamada del cap. 25: «¿Y en el cap. 26?», con el
// ejemplo «¡la mudanza!»). Anteriormente: se fue la luz y el whey se escondió detrás de la creatina. Hoy se mudan a la
// balda de arriba (prop nuevo del motor común): el pre-entreno sube de un salto y se burla desde arriba («¡Venga, que
// no es para tanto!»); el whey lo intenta, salta… y no llega. La solución: la creatina lo empuja desde abajo y el
// pre-entreno tira desde arriba… y arriba. Al final, la creatina sube de un salto. Solo los botes. Sin promesas de salud.
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina (narra), el whey y el pre-entreno
const ENCIMERA = 1500, BALDA = 1120; // donde se apoyan los botes: abajo y en la balda
const G = [5970, 1100, 0.85]; // la cocina entera, con la balda
const P = [PR_X - 120, 1000, 1.2]; // el pre-entreno, en la balda
const E = [5980, 1160, 1.0]; // el whey intenta subir
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
// un salto de la encimera a la balda (o un intento): sube por encima y cae
const sube = (w, d, alto = BALDA) => [[[w, d], ENCIMERA], [[w, d + 0.22], alto - 60, "o"], [[w, d + 0.42], alto, "i"]];

export default {
  numero: 132,
  palabras: {
    anteriormente: ["Anteriormente"], luz: ["luz"], escondio: ["escondió"], hoy: ["Hoy"], mudanza: ["mudanza"], balda: ["balda"], arriba1: ["arriba", 1],
    el3: ["El", 3], salto: ["salto"], ya: ["ya"], arriba2: ["arriba", 2], venga: ["Venga"], tanto: ["tanto"], el4: ["El", 4], intenta: ["intenta"],
    salta: ["salta"], y2: ["y", 2], llega: ["llega"], la4: ["La", 4], empujamos: ["empujamos"], dos: ["dos"], y3: ["y", 3], arriba3: ["arriba", 3],
    pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "luz", "whey", "escondio", "mudanza", "balda", "arriba", "pre-entreno", "salto", "venga", "tanto", "intenta", "salta", "llega",
    "solucion", "empujamos", "dos", "veintisiete", "comenta"],

  cam: [
    ...plano(0, ["venga", -0.01], G, true),
    ...plano("venga", ["el4", -0.01], P),
    ...plano("el4", ["la4", -0.01], E),
    ...plano("la4", ["pasa", -0.3], G),
    [["pasa", 0.1], 5970, 780, 0.98, "io3"],
    [["fin", 0.5], 5970, 779, 0.99, "s"],
  ],
  sacudidas: [["arriba2", -0.4, 2], ["llega", 0.05, 2], ["arriba3", 0.1, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    // la balda de arriba: aparece con «la mudanza»
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1, t0: "mudanza" },
    {
      // el whey: se escondió (anteriormente)… y hoy no llega a la balda; lo suben entre los dos
      tipo: "botevivo", fondo: true, x: WH_X, y: ENCIMERA, s: 1, alto: 110, t0: -1, gafas: true, diseno: WHEY, habla: [],
      xk: [[0, WH_X], [["escondio", 0], WH_X], [["escondio", 0.4], CR_X + 70, "io"], [["hoy", -0.2], CR_X + 70], [["hoy", 0.25], WH_X, "io"]],
      yk: [[0, ENCIMERA], ...sube("salta", -0.05, 1330), [["salta", 0.55], ENCIMERA, "i"], [["y3", 0], ENCIMERA], [["arriba3", 0.25], BALDA - 60, "o"],
        [["arriba3", 0.45], BALDA, "i"]],
      emo: [[0, "alegre"], ["luz", "sorpresa"], ["hoy", "alegre"], ["mudanza", "feliz"], ["el3", "alegre"], ["venga", "enfadada"], ["intenta", "seria"],
        ["llega", "triste"], ["empujamos", "sorpresa"], ["arriba3", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["luz", "arriba"], ["escondio", "posa"], ["hoy", "jarras"], ["mudanza", "arriba"], ["el3", "jarras"], ["venga", "abiertos"],
        ["intenta", "arriba"], ["llega", "triste"], ["empujamos", "arriba"], ["arriba3", "arriba"], ["pasa", "saludo"]],
      temblor: [[0, 0], [["luz", 0], 0], [["luz", 0.05], 0.5], [["hoy", -0.2], 0.5], [["hoy", 0], 0]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["luz", 0, -0.5], ["el3", 0.6, -0.8], ["intenta", 0, -0.8], ["llega", 0, 0.4], ["empujamos", -0.6, 0.3], ["arriba3", 0, 0.2]],
    },
    {
      // la creatina: narra; empuja al whey desde abajo… y sube la última de un salto
      tipo: "botevivo", fondo: true, x: CR_X, y: ENCIMERA, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      xk: [[0, CR_X], [["empujamos", -0.1], CR_X], [["empujamos", 0.4], WH_X - 190, "io"], [["arriba3", 0.3], WH_X - 190], [["arriba3", 0.6], CR_X, "io"]],
      yk: [[0, ENCIMERA], ...sube("arriba3", 0.2)],
      emo: [[0, "alegre"], ["luz", "seria"], ["hoy", "feliz"], ["balda", "alegre"], ["el3", "alegre"], ["venga", "aburrida"], ["intenta", "alegre"],
        ["llega", "triste"], ["la4", "alegre"], ["empujamos", "seria"], ["arriba3", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["luz", "abiertos"], ["hoy", "arriba"], ["balda", "senala"], ["el3", "jarras"], ["venga", "jarras"], ["intenta", "abiertos"],
        ["llega", "abajo"], ["la4", "dedo"], ["empujamos", "arriba"], ["arriba3", "arriba"], ["pasa", "saludo"]],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["escondio", 1, 0], ["hoy", 0, 0.2], ["balda", 0.5, -0.8], ["el3", 1, -0.6], ["el4", 1, 0], ["la4", 0, 0.2], ["empujamos", 1, -0.4],
        ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: sube de un salto, se burla desde arriba y tira del whey
      tipo: "botevivo", fondo: true, x: PR_X, y: ENCIMERA, s: 0.7, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, habla: [[["venga", -0.05], ["tanto", 0.6]]],
      saltos: ["ya", "venga"],
      yk: [[0, ENCIMERA], ...sube("salto", -0.05)],
      emo: [[0, "alegre"], ["luz", "sorpresa"], ["hoy", "alegre"], ["salto", "feliz"], ["venga", "feliz"], ["llega", "sorpresa"], ["empujamos", "seria"],
        ["arriba3", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "jarras"], ["luz", "arriba"], ["hoy", "jarras"], ["salto", "arriba"], ["ya", "posa"], ["venga", "dedo"], ["tanto", "jarras"],
        ["llega", "abiertos"], ["empujamos", "abajo"], ["arriba3", "arriba"], ["pasa", "arriba"]],
      mira: [[0, 0, 0.2], ["el3", 0, 0.2], ["venga", -1, 0.6], ["intenta", -1, 0.8], ["empujamos", -1, 0.8], ["arriba3", -0.6, 0], ["pasa", 0, 0.2]],
    },
    // anteriormente: se fue la luz
    {
      tipo: "oscuro", x: 5200, w: 1800, color: "#03050A", t0: -1,
      nivel: [[0, 0], [["luz", 0], 0], [["luz", 0.05], 0.55, "step"], [["hoy", -0.25], 0.55], [["hoy", 0], 0, "io"]],
    },
    { tipo: "icono", x: 5990, y: 960, icono: "package", color: "#C08A5B", size: 110, deco: true, t0: "mudanza", t1: ["el3", -0.05] },
    { tipo: "icono", x: 5600, y: 990, icono: "arrow-fat-up", color: "#16A34A", size: 100, deco: true, t0: "balda", t1: ["el3", -0.05] },
    { tipo: "icono", x: 5800, y: 1100, icono: "smiley-sad", color: "#6B7280", size: 80, deco: true, t0: "llega", t1: ["la4", -0.05] },
    { tipo: "pildora", x: G[0], y: 645, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["luz", -0.05], size: 60, w: 720 },
    { tipo: "pildora", x: G[0], y: 645, texto: "SE FUE LA LUZ…", icono: "lightbulb", color: "#111827", t0: "luz", t1: ["escondio", -0.05], size: 60, w: 640 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…Y EL WHEY SE ESCONDIÓ", icono: "ghost", color: "#5B3A29", t0: "escondio", t1: ["hoy", -0.05], size: 58, w: 940 },
    { tipo: "pildora", x: G[0], y: 645, texto: "HOY: ¡LA MUDANZA!", icono: "package", color: "#C2410C", t0: "hoy", t1: ["balda", -0.05], size: 60, w: 780 },
    { tipo: "pildora", x: G[0], y: 645, texto: "A LA BALDA DE ARRIBA", icono: "arrow-fat-up", color: "#16A34A", t0: "balda", t1: ["el3", -0.05], size: 58, w: 900 },
    { tipo: "pildora", x: G[0], y: 645, texto: "PRE-ENTRENO: UN SALTO…", icono: "lightning", color: "#D62828", t0: "el3", t1: ["ya", -0.05], size: 56, w: 1060 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…¡YA ESTÁ ARRIBA!", icono: "check-circle", color: "#16A34A", t0: "ya", t1: ["venga", -0.25], size: 58, w: 780 },
    { tipo: "pildora", x: P[0], y: 700, texto: "«¡NO ES PARA TANTO!»", icono: "smiley-wink", color: "#D62828", t0: "venga", t1: ["el4", -0.25], size: 40, w: 720 },
    { tipo: "pildora", x: 5950, y: 780, texto: "EL WHEY LO INTENTA…", icono: "barbell", color: "#5B3A29", t0: "el4", t1: ["salta", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: 5900, y: 780, texto: "SALTA…", icono: "arrow-fat-up", color: "#8B5CF6", t0: "salta", t1: ["y2", -0.05], size: 48, w: 360 },
    { tipo: "pildora", x: 5900, y: 780, texto: "…¡Y NO LLEGA!", icono: "smiley-sad", color: "#EF4444", t0: "y2", t1: ["la4", -0.25], size: 48, w: 560 },
    { tipo: "pildora", x: G[0], y: 645, texto: "¿LA SOLUCIÓN?", icono: "lightbulb", color: "#6B7280", t0: "la4", t1: ["empujamos", -0.05], size: 60, w: 620 },
    { tipo: "pildora", x: G[0], y: 645, texto: "¡LO EMPUJAMOS ENTRE DOS!", icono: "users", color: "#1D6BFF", t0: "empujamos", t1: ["y3", -0.05], size: 56, w: 1060 },
    { tipo: "pildora", x: G[0], y: 645, texto: "…¡Y ARRIBA!", icono: "arrow-fat-up", color: "#16A34A", t0: "y3", t1: ["pasa", -0.3], size: 60, w: 560 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 505, titulo: "¿Y EN EL CAP. 27?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡llega un vecino!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["venga", "el4", "la4"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["luz", 0.03], "click-2", -11, "se fue la luz"],
    ["escondio", "whoosh-1", -17, "se escondió"],
    [["hoy", 0.02], "click-1", -12, "vuelve la luz"],
    ["mudanza", "pop-1", -14, "la balda"],
    ["balda", "pop-2", -15, "arriba"],
    [["salto", -0.05], "whoosh-2", -16, "el salto"],
    [["salto", 0.37], "golpe-madera", -15, "cae en la balda"],
    ["ya", "campanilla", -15, "¡ya está arriba!"],
    [["salta", -0.05], "whoosh-1", -16, "el intento"],
    [["salta", 0.5], "golpe-madera", -14, "cae"],
    ["llega", "boing", -14, "no llega"],
    ["empujamos", "crujido", -16, "empujan"],
    [["arriba3", 0.4], "golpe-madera", -14, "el whey en la balda"],
    [["arriba3", 0.6], "golpe-madera", -16, "la creatina en la balda"],
    [["arriba3", 0.7], "campanilla", -15, "¡arriba!"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
