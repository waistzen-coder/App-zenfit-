// Vídeo viral 86: «El Armario · cap. 17: fiesta de bienvenida» (lo pidió la llamada del cap. 16: «¡fiesta en el
// armario!»). El flaco se va al gym con su bolsa y el armario monta una fiesta de bienvenida para la creatina nueva.
// Guiño al cap. 7: el whey pregunta «¿esta vez sin castigo?» y el pre-entreno jura que se porta bien. Luces de fiesta
// (capas de color que se alternan al ritmo), bola de discoteca, el whey pincha, el pre-entreno baila y el omega 3, por
// fin, sale a la pista bajo un foco. «¡Cuidado, que vuelve!»: todos a su sitio y aquí no ha pasado nada; el flaco
// entra y mira raro. Sin promesas de salud.
const OM_X = 5380, CR_X = 5600, NV_X = 5850, PR_X = 6080, WH_X = 6380, FL_X = 6700, FUERA = 7220;
const PISTA = 5560, SUELO_P = 1790; // el omega baja de la encimera al suelo de la cocina
const G0 = [6040, 1170, 0.7];
const FL = [6300, 1250, 0.85];
const WH = [WH_X, 1300, 1.3];
const PR = [PR_X, 1300, 1.3];
const PA = [6000, 1200, 0.78];
const OM = [5600, 1560, 1.4];
const NV = [NV_X, 1300, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
// la fiesta va de «whey» − 0,1 s hasta «cuidado» (≈ 4,5 s); un golpe cada 0,36 s
const GOLPE = 0.36, N = 12;
const golpes = (base, desde, n, cada = GOLPE) => Array.from({ length: n }, (_, k) => [base, desde + k * cada]);
const baile = (a, b, base = "whey", desde = -0.1, n = N) => golpes(base, desde, n).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (amp, base = "whey", desde = -0.1, n = N) => [[0, 0], [[base, desde - 0.01], 0], ...golpes(base, desde, n).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]), [["cuidado", 0], 0, "o"]];
const luz = (fase, nivel) => [[0, 0], ...golpes("whey", -0.1, N).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]), [["cuidado", 0], 0, "step"]];
const CR_I = 5, NV_I = 6, PR_I = 7, WH_I = 8, OM_I = 9; // índices en «objetos»
const panico = { emo: "sorpresa", brazos: "arriba" };

export default {
  numero: 86,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], flaco: ["flaco"], gym: ["gym"], fiesta1: ["fiesta", 1], bienvenida: ["bienvenida"],
    fiesta2: ["Fiesta", 2], castigo: ["castigo"], eh: ["eh"], yo: ["Yo"], porto: ["porto"], bien: ["bien"], whey: ["whey"], pincha: ["pincha"],
    baila: ["baila"], omega: ["omega"], sale: ["sale"], pista: ["pista"], cuidado: ["Cuidado"], vuelve: ["vuelve"], todos: ["Todos"],
    sitio: ["sitio"], aqui: ["aquí"], nada: ["nada"], que2: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "creatinas", "amigas", "flaco", "gym", "fiesta", "bienvenida", "castigo", "bien", "whey", "pincha", "baila", "omega", "pista", "cuidado", "vuelve", "sitio", "nada", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G0, true),
    ...plano("hoy", ["fiesta2", -0.01], FL),
    ...plano("fiesta2", ["yo", -0.01], WH),
    ...plano("yo", ["whey", -0.11], PR),
    ...plano(["whey", -0.1], ["omega", -0.01], PA),
    ...plano("omega", ["cuidado", -0.01], OM),
    ...plano("cuidado", ["todos", -0.01], NV),
    ...plano("todos", ["que2", -0.3], G0),
    [["que2", 0.1], 5990, 1053, 0.98, "io3"],
    [["fin", 0.5], 5990, 1052, 0.99, "s"],
  ],
  sacudidas: [["cuidado", 0.05, 4]],
  musica: { curva: [[0, -27], [["whey", -0.12], -27], [["whey", 0], -21], [["cuidado", -0.05], -21], [["cuidado", 0.12], -36], [["todos", 0.2], -36], [["todos", 0.7], -27]] },

  actores: {
    flaco: {
      m: 0,
      x: [[0, FL_X], [["gym", 0.05], FL_X], [["bienvenida", 0.45], FUERA], [["aqui", -0.45], FUERA], [["nada", 0.1], FL_X]],
      face: [[0, -1], [["gym", 0], 1], [["aqui", -0.5], -1]],
      pose: [[0, "bolsa"]],
      gesto: [[0, "sonrisa"], ["aqui", "ceja"]],
      mira: [[0, 0.5, 0.1], ["aqui", 0.7, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0], [["whey", -0.12], 0], [["whey", -0.02], 0.5, "o"], [["todos", 0], 0.5], [["todos", 0.25], 0, "io"]] },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.2) },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.18) },
    { tipo: "foco", x: PISTA, y: 1800, ancho: 140, alto: 760, t0: ["sale", 0.3], t1: "cuidado" },
    {
      tipo: "botevivo", x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 5, 7, 8],
      emo: [[0, "alegre"], ["hoy", "feliz"], ["fiesta2", "alegre"], ["whey", "feliz"], ["cuidado", panico.emo], ["todos", "seria"], ["nada", "alegre"]],
      brazos: [[0, "abajo"], ["flaco", "senala"], ["fiesta1", "arriba"], ["fiesta2", "abajo"], ...baile("arriba", "jarras"), ["cuidado", panico.brazos], ["todos", "abajo"], ["que2", "saludo"]],
      saltos: ["fiesta1"],
      saluda: [[["que2", 0.2], "fin"]],
      rot: vaiven(6),
      temblor: [[0, 0], [["cuidado", 0], 0], [["cuidado", 0.1], 0.5], [["todos", -0.01], 0.5], ["todos", 0]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["fiesta2", 1, 0], ["whey", 0, 0.2], ["omega", -1, 0], ["cuidado", 1, 0], ["nada", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: NV_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [6], diseno: { sub: "REPUESTO", subColor: "#F59E0B" },
      emo: [[0, "alegre"], ["hoy", "sorpresa"], ["bienvenida", "feliz"], ["whey", "feliz"], ["cuidado", panico.emo], ["todos", "seria"], ["nada", "alegre"]],
      brazos: [[0, "abajo"], ["bienvenida", "arriba"], ["fiesta2", "abajo"], ...baile("izq", "abiertos"), ["cuidado", panico.brazos], ["todos", "abajo"], ["que2", "saludo"]],
      saltos: ["fiesta1", ["bienvenida", 0.1]],
      rot: vaiven(-6),
      temblor: [[0, 0], [["cuidado", 0], 0], [["cuidado", 0.1], 0.6], [["todos", -0.01], 0.6], ["todos", 0]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["whey", 0, 0.2], ["omega", -1, 0], ["cuidado", 1, 0], ["nada", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: PR_X, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [4], diseno: PRE,
      emo: [[0, "alegre"], ["fiesta2", "sorpresa"], ["castigo", "triste"], ["yo", "feliz"], ["whey", "feliz"], ["cuidado", panico.emo], ["todos", "seria"], ["nada", "alegre"]],
      brazos: [[0, "abajo"], ["castigo", "triste"], ["yo", "dedo"], ...baile("arriba", "abiertos"), ["cuidado", panico.brazos], ["todos", "abajo"]],
      saltos: ["fiesta1", ...[0, 0.6, 1.2, 1.8, 2.4].map((o) => ["baila", o])],
      rot: vaiven(8),
      temblor: [[0, 0], [["cuidado", 0], 0], [["cuidado", 0.1], 0.7], [["todos", -0.01], 0.7], ["todos", 0]],
      mira: [[0, 1, 0], ["fiesta2", 1, 0], ["yo", 0, 0.2], ["whey", 0, 0.2], ["omega", -1, 0], ["cuidado", 1, 0], ["nada", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["hoy", "sorpresa"], ["fiesta2", "seria"], ["eh", "alegre"], ["whey", "feliz"], ["cuidado", panico.emo], ["todos", "seria"], ["nada", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta2", "jarras"], ["castigo", "izq"], ["yo", "jarras"], ...baile("dedo", "senala"), ["cuidado", panico.brazos], ["todos", "abajo"], ["que2", "saludo"]],
      rot: vaiven(4),
      temblor: [[0, 0], [["cuidado", 0], 0], [["cuidado", 0.1], 0.4], [["todos", -0.01], 0.4], ["todos", 0]],
      mira: [[0, 1, 0], ["fiesta2", -1, 0], ["yo", -1, 0.2], ["whey", 0, 0.2], ["omega", -1, 0], ["cuidado", 1, 0], ["nada", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: OM_X, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA,
      emo: [[0, "alegre"], ["hoy", "sorpresa"], ["fiesta1", "feliz"], ["whey", "alegre"], ["omega", "sorpresa"], ["sale", "feliz"], ["cuidado", panico.emo], ["todos", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta1", "arriba"], ["fiesta2", "abajo"], ["sale", "arriba"], ...baile("posa", "arriba", "sale", 0.5, 3), ["cuidado", panico.brazos], ["todos", "abajo"]],
      xk: [[0, OM_X], [["sale", 0], OM_X], [["sale", 0.45], PISTA, "io"], [["cuidado", 0.2], PISTA], [["cuidado", 0.75], OM_X, "io"]],
      yk: [[0, 1500], [["sale", 0], 1500], [["sale", 0.2], 1420, "o"], [["sale", 0.45], SUELO_P, "i"], [["cuidado", 0.2], SUELO_P], [["cuidado", 0.5], 1420, "o"], [["cuidado", 0.75], 1500, "i"]],
      saltos: [["pista", 0.05]],
      rot: vaiven(9, "sale", 0.5, 3),
      temblor: [[0, 0], [["cuidado", 0], 0], [["cuidado", 0.1], 0.5], [["todos", -0.01], 0.5], ["todos", 0]],
      mira: [[0, 1, 0], ["whey", 1, -0.2], ["sale", 0, 0.2], ["cuidado", 1, 0], ["nada", 0, 0.2]],
    },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: -1 },
    { tipo: "icono", x: 6000, y: 800, icono: "disco-ball", color: "#E5E7EB", size: 250, late: true, deco: true, t0: ["whey", -0.05], t1: ["omega", -0.1] },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: ["whey", -0.05], t1: "cuidado" },
    { tipo: "brillos", bote: OM_I, t0: "pista", t1: "cuidado" },
    { tipo: "pildora", x: 6040, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.2], size: 66, w: 830 },
    { tipo: "pildora", x: 6300, y: 920, texto: "EL FLACO SE VA AL GYM", icono: "barbell", color: "#1D6BFF", t0: "flaco", t1: ["fiesta1", -0.05], size: 56, w: 860 },
    { tipo: "pildora", x: 6300, y: 920, texto: "FIESTA DE BIENVENIDA", icono: "confetti", color: "#D946EF", t0: "fiesta1", t1: ["fiesta2", -0.2], size: 56, w: 860 },
    { tipo: "pildora", x: WH_X, y: 1010, texto: "¿FIESTA?", icono: "question", color: "#6B7280", t0: "fiesta2", t1: ["castigo", -0.05], size: 38, w: 330 },
    { tipo: "pildora", x: WH_X, y: 1010, texto: "¿SIN CASTIGO?", icono: "gavel", color: "#EF4444", t0: "castigo", t1: ["yo", -0.2], size: 38, w: 470 },
    { tipo: "pildora", x: PR_X, y: 1000, texto: "¡ME PORTO BIEN!", icono: "hand-heart", color: "#E85D75", t0: "porto", t1: ["whey", -0.25], size: 36, w: 480 },
    { tipo: "pildora", x: WH_X, y: 950, texto: "DJ WHEY", icono: "headphones", color: "#7C3AED", t0: "whey", t1: ["omega", -0.2], size: 60, w: 420 },
    { tipo: "pildora", x: 6020, y: 1075, texto: "¡A BAILAR!", icono: "music-notes", color: "#EC4899", t0: "baila", t1: ["omega", -0.2], size: 60, w: 380 },
    { tipo: "pildora", x: 5450, y: 1650, texto: "EL OMEGA 3", icono: "sparkle", color: "#F59E0B", t0: "omega", t1: ["sale", -0.05], size: 34, w: 380 },
    { tipo: "pildora", x: 5600, y: 1870, texto: "¡SALE A LA PISTA!", icono: "sneaker-move", color: "#F59E0B", t0: "sale", t1: ["cuidado", -0.15], size: 34, w: 480 },
    { tipo: "pildora", x: NV_X, y: 1060, texto: "¡CUIDADO!", icono: "warning", color: "#EF4444", t0: "cuidado", t1: ["todos", -0.3], size: 36, w: 380 },
    { tipo: "pildora", x: 6040, y: 800, texto: "TODOS A SU SITIO", icono: "footprints", color: "#1D6BFF", t0: "todos", t1: ["aqui", -0.1], size: 66, w: 820 },
    { tipo: "pildora", x: 6040, y: 800, texto: "AQUÍ NO HA PASADO NADA", icono: "eye-slash", color: "#6B7280", t0: "aqui", t1: ["que2", -0.35], size: 66, w: 1060 },
  ],
  cta: { t: ["que2", -0.05], siguenos: "comenta", x: 5990, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 18?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que el flaco los pille!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "fiesta2", "yo", "omega", "todos"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["flaco", "pop-2", -15, "el flaco se va"],
    [["bienvenida", 0.5], "portazo", -15, "se cierra la puerta"],
    ["fiesta1", "pop-1", -13, "fiesta de bienvenida"],
    ["castigo", "pop-3", -14, "¿sin castigo?"],
    ["porto", "campanilla", -16, "me porto bien"],
    [["whey", -0.1], "golpe-climax", -14, "luces de fiesta", 1.0],
    [["pincha", 0.05], "rebobinado", -18, "scratch del DJ", 0.5],
    ["baila", "pop-2", -15, "¡a bailar!"],
    [["sale", 0.05], "boing", -15, "sale a la pista"],
    [["pista", 0.05], "campanilla", -16, "a la pista"],
    ["cuidado", "punch", -13, "¡cuidado!"],
    [["todos", 0.05], "whoosh-1", -15, "todos a su sitio"],
    [["aqui", -0.5], "portazo", -16, "vuelve el flaco"],
    ["nada", "pop-2", -16, "no ha pasado nada"],
    [["que2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
