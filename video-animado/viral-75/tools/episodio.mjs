// Vídeo viral 75: «El Armario · capítulo 15: llega un bote nuevo» (lo pidió la llamada del cap. 14). Llega un paquete;
// el whey se pregunta quién será; sale… otra creatina. La creatina se asusta («¿me vais a cambiar?») y la nueva la
// tranquiliza: es de repuesto, para cuando se acabe. «…¿Cuando me acabe?». Sin promesas de salud.
const G = [5970, 1170, 0.74];
const PAQ = [6190, 1280, 1.15];
const CR = [5610, 1300, 1.4];
const CR2 = [5600, 1310, 1.6];
const WH = [6040, 1300, 1.4];
const WH2 = [6040, 1290, 1.3];
const NV = [6310, 1300, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const VEGETAL = { cuerpo: "#4CAF50", borde: "#2E7D32", tapa: "#1B5E20", raya: "#2E7D32", texto: "VEGETAL", sub: "PROTEÍNA", subColor: "#B9F6CA" };
const CALLA = [[40, 41]];
const NV_I = 5;
const publico = [[0, "alegre"], ["paquete", "sorpresa"], ["hola", "alegre"], ["otra", "sorpresa"], ["cuando2", "seria"], ["interesante", "feliz"]];

export default {
  numero: 75,
  palabras: {
    anteriormente: ["Anteriormente"], cacito: ["cacito"], hoy: ["Hoy"], paquete: ["paquete"], un2: ["Un", 2], bote: ["bote"], quien: ["Quién"],
    hola: ["Hola"], todos: ["todos"], soy1: ["Soy", 1], otra: ["Otra"], cambiar: ["cambiar"], tranquila: ["Tranquila"], repuesto: ["repuesto"],
    acabes: ["acabes"], cuando2: ["Cuando", 2], esto: ["Esto"], interesante: ["interesante"], que: ["Qué"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "cacito", "paquete", "nuevo", "sera", "hola", "creatina", "cambiar", "tranquila", "repuesto", "acabes", "acabe", "interesante", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["un2", -0.01], PAQ),
    ...plano("un2", ["hola", -0.01], WH),
    ...plano("hola", ["otra", -0.01], NV),
    ...plano("otra", ["tranquila", -0.01], CR),
    ...plano("tranquila", ["cuando2", -0.01], NV),
    ...plano("cuando2", ["esto", -0.01], CR2),
    ...plano("esto", ["que", -0.3], WH2),
    [["que", -0.3], ...G, "step"],
    [["que", 0.1], 5980, 1150, 0.76, "io3"],
    [["fin", 0.5], 5980, 1149, 0.78, "s"],
  ],
  sacudidas: [["otra", 0.05, 4]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5360, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5570, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 5, 7],
      emo: [[0, "alegre"], ["paquete", "sorpresa"], ["un2", "alegre"], ["otra", "sorpresa"], ["cambiar", "triste"], ["tranquila", "alegre"], ["cuando2", "triste"], ["interesante", "sorpresa"], ["que", "alegre"]],
      brazos: [[0, "abajo"], ["paquete", "senala"], ["un2", "abajo"], ["otra", "abiertos"], ["cambiar", "triste"], ["tranquila", "abajo"], ["cuando2", "triste"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      temblor: [[0, 0], [["otra", 0], 0], [["otra", 0.15], 0.4], [["tranquila", -0.01], 0.4], ["tranquila", 0], [["cuando2", 0], 0], [["cuando2", 0.15], 0.3], [["esto", -0.01], 0.3], ["esto", 0]],
      mira: [[0, 0, 0.2], ["paquete", 1, 0], ["otra", 1, 0], ["cuando2", 0, 0.3], ["que", 0, 0.2]],
    },
    { tipo: "botevivo", x: 5800, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0], ["que", -1, 0]] },
    {
      tipo: "botevivo", x: 6040, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3, 8], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["paquete", "sorpresa"], ["quien", "seria"], ["hola", "alegre"], ["otra", "sorpresa"], ["cuando2", "seria"], ["interesante", "feliz"]],
      brazos: [[0, "abajo"], ["bote", "abiertos"], ["hola", "abajo"], ["interesante", "jarras"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["paquete", 1, 0], ["otra", -1, 0], ["tranquila", 1, 0], ["cuando2", -1, 0], ["interesante", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 6310, y: 1500, s: 0.8, alto: 100, t0: ["hola", -0.05], lineas: [4, 6],
      saltos: ["hola"],
      emo: [[0, "feliz"], ["soy1", "alegre"], ["tranquila", "feliz"], ["cuando2", "sorpresa"], ["interesante", "alegre"]],
      brazos: [[0, "saludo"], ["soy1", "abajo"], ["tranquila", "abiertos"], ["repuesto", "dedo"], ["acabes", "abajo"], ["que", "saludo"]],
      saluda: [["hola", ["todos", 0.3]]],
      mira: [[0, 0, 0.2], ["tranquila", -1, 0], ["que", 0, 0.2]],
    },
    { tipo: "botevivo", x: 6580, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, diseno: VEGETAL, emo: publico, mira: [[0, -1, 0]] },
    { tipo: "icono", x: 6310, y: 1395, icono: "package", color: "#C99A1A", size: 230, tiembla: true, deco: true, t0: "paquete", t1: ["hola", -0.05] },
    { tipo: "brillos", bote: NV_I, t0: "hola", t1: ["otra", -0.01] },
    { tipo: "pildora", x: 5970, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 64, w: 800 },
    { tipo: "pildora", x: 6190, y: 990, texto: "¡UN PAQUETE!", icono: "package", color: "#C99A1A", t0: "paquete", t1: ["un2", -0.05], size: 46, w: 520 },
    { tipo: "pildora", x: 6040, y: 1005, texto: "¿QUIÉN SERÁ?", icono: "question", color: "#6366F1", t0: "quien", t1: ["hola", -0.05], size: 46, w: 530 },
    { tipo: "pildora", x: 6310, y: 1040, texto: "¡HOLA!", icono: "hand-waving", color: "#1D6BFF", t0: "hola", t1: ["otra", -0.05], size: 52, w: 380 },
    { tipo: "pildora", x: 5610, y: 1060, texto: "¿OTRA CREATINA?", icono: "warning", color: "#EF4444", t0: "otra", t1: ["tranquila", -0.05], size: 42, w: 600 },
    { tipo: "pildora", x: 6310, y: 1040, texto: "DE REPUESTO", icono: "arrows-clockwise", color: "#16A34A", t0: "repuesto", t1: ["cuando2", -0.05], size: 46, w: 520 },
    { tipo: "pildora", x: 5600, y: 1090, texto: "¿CUANDO ME ACABE?", icono: "hourglass", color: "#6B7280", t0: "cuando2", t1: ["esto", -0.05], size: 38, w: 560 },
    { tipo: "pildora", x: 6040, y: 1020, texto: "INTERESANTE…", icono: "eyes", color: "#D946EF", t0: "interesante", t1: ["que", -0.35], size: 46, w: 560 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5975, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 16?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que se hagan amigas!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "un2", "hola", "otra", "tranquila", "cuando2", "esto"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["paquete", "golpe-madera", -13, "el paquete"],
    ["quien", "pop-2", -14, "¿quién será?"],
    [["hola", 0.05], "campanilla", -14, "¡hola!"],
    [["otra", 0.05], "boing", -13, "¿otra creatina?"],
    ["repuesto", "pop-2", -14, "de repuesto"],
    [["cuando2", 0.05], "pop-3", -15, "¿cuando me acabe?"],
    ["interesante", "pop-1", -13, "interesante"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
