// Vídeo viral 22: «El Armario · capítulo 5: el flaco se va de vacaciones». Resuelve la votación del capítulo 4:
// el Whey se cree el favorito, pero el flaco abre la maleta y elige a la creatina («lo importante es no saltarse
// ni un día, ni en vacaciones»). El omega 3 se cuela de polizón. Gancho: el pre-entreno se queda en casa solo.
const W = [6215, 1240, 1.45];
const P = [5945, 1320, 1.75];
const O = [5480, 1330, 1.8];
const K = [6640, 1420, 1.55];
const K2 = [6660, 1440, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const CALLA = [[40, 41]]; // los botes que no hablan en este capítulo
const MALETA = { x: 6650, y: 1404, s: 1.5 };
const PRE_I = 12; // índice del pre-entreno en «objetos» (para los rayos)

export default {
  numero: 22,
  palabras: {
    anteriormente: ["Anteriormente"], flaco: ["flaco"], vacaciones1: ["vacaciones", 1], me1: ["Me", 1], favorito: ["favorito"],
    abre: ["Abre"], maleta1: ["maleta", 1], elige: ["elige"], por: ["Por"], ella: ["ella"], porque: ["Porque"], importante: ["importante"],
    saltarse: ["saltarse"], dia: ["día"], vacaciones2: ["vacaciones", 2], lo2: ["Lo", 2], nadie: ["nadie"], omega: ["omega"],
    colado: ["colado"], yo: ["Yo"], voy: ["voy"], y8: ["Y", 2], pre: ["pre-entreno"], casa: ["casa"], vigilancia: ["vigilancia"],
    crees: ["crees"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "vacaciones", "favorito", "maleta", "elige", "ella", "importante", "dia", "nadie", "omega", "colado", "voy", "casa", "vigilancia", "comenta"],

  cam: [
    ...plano(0, ["me1", -0.01], [6420, 1250, 0.95], true),
    ...plano("me1", ["abre", -0.01], W),
    [["abre", 0], 6205, 1200, 0.82, "step"],
    [["por", -0.01], 6205, 1196, 0.85, "s"],
    ...plano("por", ["porque", -0.01], P),
    ...plano("porque", ["lo2", -0.01], K),
    ...plano("lo2", ["omega", -0.01], O),
    ...plano("omega", ["y8", -0.01], K2),
    ...plano("y8", ["casa", -0.01], P),
    [["casa", 0], 5985, 1170, 0.8, "step"],
    [["crees", -0.3], 5985, 1168, 0.82, "s"],
    [["crees", 0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["por", 0.05, 8], ["casa", 0.02, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6830], [["y8", -0.02], 6830], [["y8", 0], 7900]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["abre", -0.1], "reposo"], [["abre", 0.15], "manos", "back"], [["elige", -0.15], "manos"], [["elige", 0.05], "senala", "back"],
        [["elige", 0.9], "senala"], [["elige", 1.1], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["vacaciones1", "orgullo"], ["elige", "sonrisa"], ["colado", "wow"]],
      mira: [[0, -0.8, 0], ["abre", -0.5, 0.5], ["elige", -0.9, 0.1], [["elige", 0.8], -0.5, 0.5]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    { tipo: "prop", que: "maletaTapa", ...MALETA, t0: "abre", t1: "y8" },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, t1: ["lo2", -0.05], habla: CALLA, diseno: OMEGA,
      emo: [[0, "alegre"], ["elige", "sorpresa"], ["porque", "alegre"]],
      brazos: [[0, "abajo"]],
      mira: [[0, 0.5, 0.2], ["elige", 1, -0.2]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [2], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["me1", "feliz"], ["elige", "sorpresa"], [["elige", 0.8], "triste"], ["casa", "dormida"]],
      brazos: [[0, "abajo"], ["me1", "posa"], ["elige", "abiertos"], [["elige", 0.8], "triste"], ["casa", "abajo"]],
      mira: [[0, 1, 0], ["me1", 0, 0.2], ["elige", 1, -0.1], ["casa", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 6470, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI,
      emo: [[0, "alegre"], ["elige", "sorpresa"], ["porque", "seria"], ["casa", "dormida"]],
      brazos: [[0, "posa"], ["elige", "abiertos"], ["porque", "abajo"]],
      mira: [[0, 1, 0], ["me1", -1, 0], ["elige", 1, -0.1], ["casa", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, t1: "y8", lineas: [1, 3, 5, 6, 8],
      xk: [[0, 5700], [["elige", 0.1], 5700], [["elige", 0.8], 6590, "io"]],
      yk: [[0, 1500], [["elige", 0.1], 1500], [["elige", 0.45], 1120, "o"], [["elige", 0.8], 1650, "i"]],
      emo: [[0, "alegre"], ["me1", "aburrida"], ["abre", "alegre"], ["elige", "feliz"], ["porque", "seria"], ["colado", "sorpresa"], ["voy", "feliz"]],
      brazos: [[0, "abajo"], ["me1", "jarras"], ["abre", "abajo"], ["elige", "arriba"], ["porque", "dedo"], ["vacaciones2", "abajo"], ["colado", "abiertos"]],
      mira: [[0, 0, 0.2], ["me1", 1, 0], ["abre", 1, -0.1], ["porque", 0, 0.2], ["colado", 1, 0]],
    },
    {
      tipo: "botevivo", x: 6750, y: 1560, s: 0.55, alto: 70, t0: "colado", t1: "y8", lineas: [7], diseno: OMEGA,
      yk: [[0, 1740], [["colado", 0], 1740], [["colado", 0.3], 1560, "back"]],
      saltos: ["voy"],
      emo: [[0, "feliz"]],
      brazos: [[0, "arriba"]],
      saluda: [["yo", ["voy", 0.5]]],
      mira: [[0, -1, 0], ["yo", 0, 0.2]],
    },
    { tipo: "prop", que: "maletaCaja", ...MALETA, t0: "abre", t1: "y8" },
    { tipo: "prop", que: "maleta", ...MALETA, t0: -1, t1: "abre" },
    { tipo: "oscuro", x: 5200, color: "#05070B", t0: -1, nivel: [[0, 0], [["casa", -0.01], 0], [["casa", 0.35], 0.62, "o"]] },
    { tipo: "foco", x: 5945, y: 1500, ancho: 180, t0: "casa", t1: ["crees", -0.2] },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [4], diseno: PRE,
      saltos: ["vigilancia", ["vigilancia", 0.45]],
      emo: [[0, "feliz"], ["elige", "sorpresa"], ["por", "enfadada"], ["porque", "aburrida"], ["y8", "seria"], ["casa", "feliz"]],
      brazos: [[0, "abiertos"], ["por", "jarras"], ["y8", "abajo"], ["vigilancia", "arriba"]],
      mira: [[0, 0.3, 0.2], ["elige", 1, -0.2], ["por", 0, 0.2], ["y8", 1, 0], ["casa", 0, 0.2]],
      temblor: [[0, 0.35], ["por", 1], ["porque", 0.35]],
    },
    { tipo: "rayos", bote: PRE_I, t0: "por", t1: ["porque", -0.05] },
    { tipo: "rayos", bote: PRE_I, t0: "vigilancia", t1: ["crees", -0.1] },
    { tipo: "pildora", x: 6420, y: 760, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["vacaciones1", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 6420, y: 760, texto: "VACACIONES", icono: "sun", color: "#F59E0B", t0: "vacaciones1", t1: ["me1", -0.05], size: 52 },
    { tipo: "pildora", x: 6215, y: 905, texto: "¿EL FAVORITO?", icono: "crown", color: "#F2C230", t0: "favorito", t1: ["abre", -0.05], size: 42 },
    { tipo: "pildora", x: 6205, y: 605, texto: "¡ELEGIDA!", icono: "check-circle", color: "#22C55E", t0: "elige", t1: ["por", -0.05], size: 56 },
    { tipo: "pildora", x: 6640, y: 1100, texto: "TODOS LOS DÍAS", icono: "calendar-check", color: "#1D6BFF", t0: "saltarse", t1: ["vacaciones2", -0.05], size: 40 },
    { tipo: "pildora", x: 6640, y: 1100, texto: "NI EN VACACIONES", icono: "sun", color: "#F59E0B", t0: "vacaciones2", t1: ["lo2", -0.05], size: 42 },
    { tipo: "pildora", x: 5480, y: 1150, texto: "¿Y EL OMEGA 3?", icono: "binoculars", color: "#EF4444", t0: "nadie", t1: ["omega", -0.05], size: 40 },
  ],
  cta: { t: ["crees", -0.19], siguenos: "comenta", x: 6000, y: 800, titulo: "¿QUÉ VA A HACER?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡montar una fiesta!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["me1", "abre", "por", "porque", "lo2", "omega", "y8"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["vacaciones1", "pop-1", -12, "vacaciones"],
    ["favorito", "pop-2", -14, "¿el favorito?"],
    [["abre", 0.15], "click-2", -10, "abre la maleta"],
    ["elige", "whoosh-1", -12, "salta la creatina"],
    [["elige", 0.8], "golpe-madera", -11, "cae en la maleta"],
    ["por", "punch", -14, "¿por qué ella?"],
    ["saltarse", "pop-1", -13, "ni un día"],
    ["vacaciones2", "pop-3", -13, "ni en vacaciones"],
    ["nadie", "pop-2", -14, "¿y el omega?"],
    ["colado", "boing", -12, "polizón"],
    ["voy", "pop-1", -12, "me voy"],
    ["casa", "portazo", -9, "se van"],
    ["vigilancia", "golpe-climax", -14, "el pre se viene arriba"],
    [["crees", -0.5], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
