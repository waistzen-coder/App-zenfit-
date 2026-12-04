// Vídeo viral 60: «El Armario · capítulo 12: llega la proteína vegetal» (sigue al cap. 11). Llega un bote nuevo:
// la proteína vegetal, de guisante y arroz. El whey desconfía («¿y tú qué haces aquí?»); ella viene para Laura, que no
// toma lácteos. El whey acepta… pero el batido de chocolate sigue siendo suyo. La creatina: aquí cabe todo el mundo.
// Sin promesas de salud.
const G = [5930, 1170, 0.76];
const NUEVO = [6400, 1290, 1.2];
const VEG = [6490, 1300, 1.5];
const WH = [6040, 1300, 1.5];
const DOS = [6340, 1270, 1.1];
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
const VEG_I = 6;
const publico = [[0, "alegre"], ["nuevo", "sorpresa"], ["hola", "alegre"], ["v2", "seria"], ["vengo", "alegre"], ["cabe", "feliz"]];

export default {
  numero: 60,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], nuevo: ["nuevo"], hola: ["Hola"], v1: ["vegetal", 1], guisante: ["guisante"], v2: ["Vegetal", 2],
    vengo: ["Vengo"], lau: ["Laura"], lacteos: ["lácteos"], vale: ["Vale"], batido: ["batido"], mio: ["mío"], aqui2: ["Aquí", 2], cabe: ["cabe"],
    quien: ["Quién"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "whey", "celoso", "nuevo", "proteina", "vegetal", "guisante", "arroz", "laura", "lacteos", "batido", "chocolate", "mio", "cabe", "mundo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["hola", -0.01], NUEVO),
    ...plano("hola", ["v2", -0.01], VEG),
    ...plano("v2", ["vengo", -0.01], WH),
    ...plano("vengo", ["vale", -0.01], DOS),
    ...plano("vale", ["aqui2", -0.01], WH),
    ...plano("aqui2", ["quien", -0.3], CR),
    [["quien", 0.1], 5940, 1150, 0.78, "io3"],
    [["fin", 0.5], 5940, 1149, 0.8, "s"],
  ],
  sacudidas: [["nuevo", 0.12, 5], ["v2", 0.05, 5]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 7100], [["lau", -0.5], 7100], [["lau", 0.3], 6740, "io"]],
      face: [[0, -1]],
      trota: [[["lau", -0.5], ["lau", 0.3]]],
      pose: [[0, "reposo"], [["lau", 0.2], "reposo"], [["lau", 0.35], "alto", "back"], [["lacteos", 0.3], "alto"], [["lacteos", 0.5], "reposo", "io"]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5360, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5570, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 7],
      saltos: ["aqui2"],
      emo: [[0, "alegre"], ["hoy", "sorpresa"], ["hola", "alegre"], ["aqui2", "feliz"]],
      brazos: [[0, "abajo"], ["aqui2", "abiertos"], ["quien", "saludo"]],
      saluda: [[["quien", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["aqui2", 0, 0.2]],
    },
    { tipo: "botevivo", x: 5800, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0], ["aqui2", -1, 0]] },
    {
      tipo: "botevivo", x: 6040, y: 1500, s: 1, alto: 110, t0: -1, lineas: [4, 6], gafas: true, diseno: WHEY,
      saltos: ["batido"],
      emo: [[0, "alegre"], ["nuevo", "sorpresa"], ["v2", "enfadada"], ["vengo", "seria"], ["lau", "sorpresa"], ["vale", "seria"], ["batido", "alegre"], ["cabe", "feliz"]],
      brazos: [[0, "abajo"], ["v2", "jarras"], ["vengo", "abajo"], ["vale", "abiertos"], ["batido", "dedo"], ["mio", "posa"], ["aqui2", "abajo"], ["quien", "saludo"]],
      mira: [[0, -1, 0], ["nuevo", 1, 0], ["aqui2", -1, 0]],
      temblor: [[0, 0], [["v2", 0], 0], [["v2", 0.2], 0.3], [["vengo", -0.01], 0.3], ["vengo", 0]],
    },
    { tipo: "botevivo", x: 6280, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: publico, mira: [[0, -1, 0], ["nuevo", 1, 0], ["aqui2", -1, 0]] },
    {
      tipo: "botevivo", x: 6490, y: 1500, s: 0.8, alto: 100, t0: ["nuevo", -0.3], lineas: [3, 5], diseno: VEGETAL,
      yk: [[0, 1100], [["nuevo", -0.3], 1100], [["nuevo", 0.1], 1500, "i"]],
      saltos: [["nuevo", 0.35], "hola"],
      emo: [[0, "alegre"], ["hola", "feliz"], ["v2", "sorpresa"], ["vengo", "alegre"], ["cabe", "feliz"]],
      brazos: [[0, "abajo"], ["hola", "saludo"], ["guisante", "abiertos"], ["v2", "abajo"], ["vengo", "senala"], ["vale", "abajo"], ["cabe", "arriba"], ["quien", "saludo"]],
      mira: [[0, -1, 0], ["lau", 1, 0.1], ["vale", -1, 0]],
    },
    { tipo: "brillos", bote: VEG_I, t0: "hola", t1: ["v2", 0] },
    { tipo: "pildora", x: 5930, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 6400, y: 1040, texto: "¡ALGUIEN NUEVO!", icono: "sparkle", color: "#D946EF", t0: "nuevo", t1: ["hola", -0.05], size: 44 },
    { tipo: "pildora", x: 6490, y: 1060, texto: "PROTEÍNA VEGETAL", icono: "leaf", color: "#16A34A", t0: "v1", t1: ["guisante", -0.05], size: 38 },
    { tipo: "pildora", x: 6490, y: 1060, texto: "GUISANTE + ARROZ", icono: "leaf", color: "#16A34A", t0: "guisante", t1: ["v2", -0.05], size: 38 },
    { tipo: "pildora", x: 6420, y: 1040, texto: "PARA LAURA", icono: "heart", color: "#EC4899", t0: "lau", t1: ["vale", -0.05], size: 44 },
    { tipo: "pildora", x: 6040, y: 1060, texto: "EL CHOCOLATE ES MÍO", icono: "crown", color: "#F59E0B", t0: "batido", t1: ["aqui2", -0.05], size: 34 },
    { tipo: "pildora", x: 5610, y: 1060, texto: "CABE TODO EL MUNDO", icono: "users-three", color: "#16A34A", t0: "cabe", t1: ["quien", -0.05], size: 34 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comenta", x: 5935, y: 800, titulo: "¿QUIÉN DEBERÍA LLEGAR?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡los electrolitos!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "hola", "v2", "vengo", "vale", "aqui2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["nuevo", -0.3], "whoosh-1", -17, "cae"],
    [["nuevo", 0.1], "pop-3", -13, "aterriza"],
    ["v1", "campanilla", -15, "vegetal"],
    ["guisante", "pop-2", -14, "guisante"],
    ["lau", "pop-1", -13, "Laura"],
    ["batido", "pop-2", -14, "el batido"],
    ["cabe", "campanilla", -14, "cabe todo el mundo"],
    [["quien", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
