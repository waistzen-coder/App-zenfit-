// Vídeo viral 51: «El Armario · capítulo 10: el pre-entreno quiere ser el favorito» (sigue al cap. 9). El
// pre-entreno tiene un plan: «¡mírame, flaco! Soy rojo, brillo y sé a sandía». Pero son las diez de la noche y el
// flaco quiere dormir, así que hoy elige a la creatina: tres gramos, como cada día. Pregunta: ¿equipo pre o creatina?
const G = [5940, 1170, 0.78];
const PRE_P = [5945, 1320, 1.7];
const NOCHE = [6400, 1200, 1.1];
const AS = [6130, 1190, 0.95];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const CALLA = [[40, 41]];
const CREA_I = 2, PRE_I = 3;
const publico = [[0, "alegre"], ["mirame", "aburrida"], ["dormir", "seria"], ["mi", "feliz"]];

export default {
  numero: 51,
  palabras: {
    anteriormente: ["Anteriormente"], hoy1: ["Hoy", 1], plan: ["plan"], favorito: ["favorito"], mirame: ["Mírame"], rojo: ["rojo"],
    brillo: ["brillo"], sandia: ["sandía"], pero: ["Pero"], diez: ["diez"], noche: ["noche"], dormir: ["dormir"], asi: ["Así"],
    elige: ["elige"], mi: ["mí"], tres: ["Tres"], y6: ["Y", 3], equipo1: ["Equipo", 1], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "shaker", "plan", "favorito", "rojo", "brillo", "sandia", "diez", "noche", "dormir", "elige", "tres", "gramos", "creatina", "comenta"],

  cam: [
    ...plano(0, ["hoy1", -0.01], G, true),
    ...plano("hoy1", ["pero", -0.01], PRE_P),
    ...plano("pero", ["asi", -0.01], NOCHE),
    [["asi", 0], ...AS, "step"],
    [["y6", -0.3], AS[0], AS[1] - 4, AS[2] * 1.03, "s"],
    [["y6", 0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["mirame", 0.05, 7], ["mi", 0.05, 8]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7000], [["pero", 0], 7000], [["pero", 0.8], 6540, "o"]],
      face: [[0, -1]],
      trota: [[["pero", 0], ["pero", 0.8]]],
      pose: [[0, "reposo"], [["elige", 0], "reposo"], [["elige", 0.2], "senala", "back"], [["y6", 0.3], "reposo", "io"]],
      gesto: [[0, "cansado"], ["dormir", "dormido"], ["elige", "sonrisa"]],
      mira: [[0, -0.9, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0], ["mi", 1, 0]] },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["mi"],
      emo: [[0, "alegre"], ["hoy1", "seria"], ["mirame", "aburrida"], ["pero", "seria"], ["mi", "feliz"], ["y6", "alegre"]],
      brazos: [[0, "abajo"], ["hoy1", "jarras"], ["pero", "dedo"], ["mi", "arriba"], ["y6", "saludo"]],
      saluda: [[["y6", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hoy1", 1, 0], ["mi", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3], diseno: PRE,
      saltos: ["mirame", "brillo"],
      emo: [[0, "alegre"], ["hoy1", "feliz"], ["pero", "sorpresa"], ["dormir", "triste"], ["mi", "enfadada"], ["y6", "triste"]],
      brazos: [[0, "abajo"], ["hoy1", "jarras"], ["mirame", "arriba"], ["rojo", "posa"], ["pero", "abajo"], ["mi", "jarras"]],
      mira: [[0, 0, 0.2], ["pero", 1, 0], ["mi", -1, 0]],
      temblor: [[0, 0.35]],
    },
    { tipo: "botevivo", x: 6195, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY, emo: publico, mira: [[0, -1, 0], ["pero", 1, 0], ["mi", -1, 0]] },
    { tipo: "botevivo", x: 6400, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: publico, mira: [[0, -1, 0], ["pero", 1, 0], ["mi", -1, 0]] },
    { tipo: "oscuro", x: 5200, color: "#05070B", t0: -1, nivel: [[0, 0], [["pero", -0.01], 0], ["pero", 0.4], [["y6", -0.3], 0.4], [["y6", 0.1], 0, "io"]] },
    { tipo: "brillos", bote: PRE_I, t0: "brillo", t1: ["pero", 0] },
    { tipo: "brillos", bote: CREA_I, t0: "mi", t1: ["y6", 0] },
    { tipo: "zzz", quien: "flaco", t0: "dormir", t1: ["asi", 0] },
    { tipo: "pildora", x: 5940, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy1", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5945, y: 1080, texto: "PLAN: FAVORITO", icono: "crown", color: "#F59E0B", t0: "plan", t1: ["mirame", -0.05], size: 34 },
    { tipo: "pildora", x: 6400, y: 940, texto: "22:00", icono: "moon", color: "#8B5CF6", t0: "diez", t1: ["asi", -0.05], size: 52 },
    { tipo: "pildora", x: 6130, y: 900, texto: "HOY TOCA: CREATINA", icono: "check-circle", color: "#16A34A", t0: "mi", t1: ["y6", -0.05], size: 44 },
  ],
  cta: { t: ["y6", -0.05], siguenos: "comenta", x: 6000, y: 800, titulo: "¿PRE O CREATINA?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡equipo creatina!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy1", "pero", "asi"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["plan", "pop-2", -14, "el plan"],
    ["mirame", "golpe-climax", -13, "¡mírame!", 1.0],
    ["brillo", "campanilla", -14, "brillo"],
    ["diez", "click-2", -12, "las diez"],
    ["dormir", "pop-3", -15, "dormir"],
    ["mi", "golpe-climax", -12, "¡a mí!", 1.0],
    ["mi", "campanilla", -14, "brillo creatina"],
    [["y6", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "VOTAR"],
  ],
};
