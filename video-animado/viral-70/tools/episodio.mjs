// Vídeo viral 70: «El Armario · capítulo 14: se pierde el cacito» (lo pidió la llamada del cap. 13). El whey no
// encuentra su cacito y acusa a todos; la vegetal tiene el suyo; la creatina le pregunta si ha mirado en el fondo del
// bote… y estaba ahí, como siempre. Sin promesas de salud.
const G = [5930, 1170, 0.76];
const VEG = [6490, 1300, 1.5];
const WH = [6040, 1300, 1.4];
const WH2 = [6040, 1290, 1.3];
const CR = [5610, 1300, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const VEGETAL = { cuerpo: "#4CAF50", borde: "#2E7D32", tapa: "#1B5E20", raya: "#2E7D32", texto: "VEGETAL", sub: "PROTEÍNA", subColor: "#B9F6CA" };
const CALLA = [[40, 41]];
const WH_I = 4;
const VEG_I = 6;
const publico = [[0, "alegre"], ["hoy", "seria"], ["no", "sorpresa"], ["a1", "alegre"], ["estaba", "sorpresa"], ["clasico", "feliz"]];

export default {
  numero: 70,
  palabras: {
    anteriormente: ["Anteriormente"], paces: ["paces"], hoy: ["Hoy"], perdido: ["perdido"], mi: ["Mi"], cacito: ["cacito"], no: ["No", 1],
    quien: ["Quién"], a1: ["A", 1], yo: ["yo"], mio: ["mío"], y2: ["Y", 2], tu: ["tú"], whey2: ["Whey", 2], fondo: ["fondo"],
    estaba: ["Estaba"], clasico: ["Clásico"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "paces", "perdido", "cacito", "esta", "sido", "mio", "creatina", "fondo", "bote", "siempre", "clasico", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["mi", -0.01], CR),
    ...plano("mi", ["a1", -0.01], WH),
    ...plano("a1", ["y2", -0.01], VEG),
    ...plano("y2", ["whey2", -0.01], WH),
    ...plano("whey2", ["estaba", -0.01], CR),
    ...plano("estaba", ["clasico", -0.01], WH2),
    ...plano("clasico", ["que", -0.3], G),
    [["que", 0.1], 5940, 1150, 0.78, "io3"],
    [["fin", 0.5], 5940, 1149, 0.8, "s"],
  ],
  sacudidas: [["no", 0.05, 4]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5360, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5570, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 6, 8],
      saltos: ["clasico"],
      emo: [[0, "alegre"], ["hoy", "seria"], ["whey2", "alegre"], ["clasico", "feliz"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["whey2", "dedo"], ["fondo", "senala"], ["clasico", "abiertos"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["whey2", 1, 0], ["clasico", 0, 0.2]],
    },
    { tipo: "botevivo", x: 5800, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0], ["clasico", -1, 0]] },
    {
      tipo: "botevivo", x: 6040, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3, 5, 7], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["hoy", "seria"], ["mi", "sorpresa"], ["quien", "enfadada"], ["a1", "seria"], ["estaba", "aburrida"], ["clasico", "alegre"]],
      brazos: [[0, "abajo"], ["mi", "abiertos"], ["quien", "jarras"], ["y2", "izq"], ["whey2", "abajo"], ["estaba", "triste"], ["clasico", "abajo"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["mi", 0, 0.1], ["quien", 1, 0], ["y2", -1, 0], ["estaba", 0, 0.2], ["clasico", -1, 0]],
      temblor: [[0, 0], [["no", 0], 0], [["no", 0.15], 0.4], [["a1", -0.01], 0.4], ["a1", 0]],
    },
    { tipo: "botevivo", x: 6280, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: publico, mira: [[0, -1, 0], ["hoy", 1, 0], ["clasico", -1, 0]] },
    {
      tipo: "botevivo", x: 6490, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [4], diseno: VEGETAL,
      emo: [[0, "alegre"], ["hoy", "seria"], ["a1", "alegre"], ["mio", "feliz"], ["estaba", "sorpresa"], ["clasico", "feliz"]],
      brazos: [[0, "abajo"], ["a1", "abiertos"], ["yo", "dedo"], ["mio", "arriba"], ["y2", "abajo"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["mio", 0, 0.1], ["y2", -1, 0]],
    },
    { tipo: "corazones", bote: WH_I, dy: -330, t0: "paces", t1: "hoy" },
    { tipo: "corazones", bote: VEG_I, dy: -290, t0: "paces", t1: "hoy" },
    { tipo: "cacitos", bote: VEG_I, n: 1, color: "#8BC34A", dy: -145, t0: "mio", t1: ["y2", -0.01] },
    { tipo: "cacitos", bote: WH_I, n: 1, color: "#7A4A2E", dy: -160, t0: "estaba", t1: ["clasico", -0.01] },
    { tipo: "brillos", bote: WH_I, t0: "estaba", t1: ["clasico", -0.01] },
    { tipo: "pildora", x: 5930, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 64, w: 800 },
    { tipo: "pildora", x: 5610, y: 1060, texto: "SE HA PERDIDO…", icono: "magnifying-glass", color: "#6366F1", t0: "perdido", t1: ["mi", -0.05], size: 42, w: 600 },
    { tipo: "pildora", x: 6040, y: 1005, texto: "¿MI CACITO?", icono: "warning", color: "#EF4444", t0: "cacito", t1: ["a1", -0.05], size: 46, w: 530 },
    { tipo: "pildora", x: 6490, y: 1030, texto: "¡A MÍ NO!", icono: "hand-palm", color: "#16A34A", t0: "a1", t1: ["mio", -0.05], size: 48, w: 460 },
    { tipo: "pildora", x: 5610, y: 1060, texto: "¿EN EL FONDO?", icono: "magnifying-glass", color: "#1D6BFF", t0: "fondo", t1: ["estaba", -0.05], size: 44, w: 590 },
    { tipo: "pildora", x: 5930, y: 820, texto: "¡CLÁSICO!", icono: "trophy", color: "#D946EF", t0: "clasico", t1: ["que", -0.05], size: 64, w: 600 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5935, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 15?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que llegue un bote nuevo!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "mi", "a1", "y2", "whey2", "estaba", "clasico"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["paces", "pop-2", -15, "corazones"],
    ["perdido", "pop-3", -14, "se ha perdido"],
    ["cacito", "boing", -13, "¿mi cacito?"],
    ["a1", "pop-2", -14, "¡a mí no!"],
    ["mio", "pop-1", -12, "su cacito"],
    ["fondo", "pop-2", -14, "¿en el fondo?"],
    [["estaba", 0.05], "campanilla", -14, "el cacito"],
    [["clasico", 0.05], "pop-3", -13, "¡clásico!"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
