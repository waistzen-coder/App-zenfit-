// Vídeo viral 55: «El Armario · capítulo 11: el whey se pone celoso» (sigue al cap. 10). Tres días seguidos con la
// creatina y el whey está celoso («¿y yo qué?»). Pero el flaco vuelve del gimnasio y coge el whey: batido de
// chocolate. La creatina lo resume: aquí no hay favoritos, cada uno tiene su momento. Sin promesas de salud.
const G = [5940, 1170, 0.78];
const WH = [6195, 1300, 1.5];
const DOS = [6080, 1280, 1.2];
const ARM = [6250, 1190, 0.85];
const BAT = [6420, 1290, 1.3];
const CR = [5760, 1300, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const CALLA = [[40, 41]];
const WHEY_I = 4;
const publico = [[0, "alegre"], ["celoso", "sorpresa"], ["tres", "seria"], ["coge", "feliz"]];

export default {
  numero: 55,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], celoso: ["celoso"], tres: ["Tres"], y1: ["Y", 1], pero: ["Pero"], gimnasio: ["gimnasio"],
    coge: ["coge"], batido: ["Batido"], elegido: ["elegido"], aqui: ["Aquí"], favoritos: ["favoritos"], cada: ["cada"], momento: ["momento"],
    y3: ["Y", 3], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "creatina", "whey", "celoso", "tres", "dias", "gimnasio", "coge", "batido", "chocolate", "elegido", "favoritos", "momento", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["tres", -0.01], WH),
    ...plano("tres", ["pero", -0.01], DOS),
    ...plano("pero", ["batido", -0.01], ARM),
    ...plano("batido", ["aqui", -0.01], BAT),
    ...plano("aqui", ["y3", -0.3], CR),
    [["y3", 0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["elegido", 0.05, 7]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7000], [["pero", 0], 7000], [["pero", 0.9], 6790, "o"]],
      face: [[0, -1]],
      trota: [[["pero", 0], ["pero", 0.9]]],
      pose: [[0, "reposo"], [["gimnasio", 0], "reposo"], [["gimnasio", 0.15], "bolsa", "back"], [["coge", 0], "bolsa"], [["coge", 0.15], "senala", "back"],
        [["batido", 0], "senala"], [["batido", 0.15], "batido", "back"], [["aqui", 0.1], "batido"], [["aqui", 0.35], "reposo", "io"]],
      gesto: [[0, "cansado"], ["coge", "sonrisa"], ["batido", "orgullo"], ["aqui", "sonrisa"]],
      mira: [[0, -0.9, 0.2], ["coge", -0.9, 0.3], ["batido", -0.5, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 6, 7],
      saltos: ["aqui"],
      emo: [[0, "alegre"], ["hoy", "seria"], ["tres", "sorpresa"], ["pero", "seria"], ["coge", "feliz"], ["aqui", "alegre"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["pero", "abajo"], ["aqui", "dedo"], ["cada", "abiertos"], ["y3", "saludo"]],
      saluda: [[["y3", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["aqui", 0, 0.2]],
    },
    { tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0], ["pero", 1, 0], ["aqui", -1, 0]] },
    {
      tipo: "botevivo", x: 6195, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3, 5], gafas: true, diseno: WHEY,
      saltos: ["batido", "elegido"],
      emo: [[0, "alegre"], ["hoy", "enfadada"], ["tres", "triste"], ["pero", "sorpresa"], ["coge", "feliz"], ["aqui", "alegre"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["tres", "abiertos"], ["pero", "abajo"], ["batido", "arriba"], ["aqui", "abajo"], ["y3", "saludo"]],
      mira: [[0, -1, 0], ["pero", 1, 0], ["aqui", -1, 0]],
      temblor: [[0, 0], ["celoso", 0.3], [["pero", -0.01], 0.3], ["pero", 0]],
    },
    { tipo: "botevivo", x: 6450, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: publico, mira: [[0, -1, 0], ["pero", 1, 0], ["aqui", -1, 0]] },
    { tipo: "brillos", bote: WHEY_I, t0: "elegido", t1: ["aqui", 0] },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: "gimnasio", t1: ["coge", 0] },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "batido", t1: ["aqui", 0.3] },
    { tipo: "pildora", x: 5940, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 6195, y: 1000, texto: "CELOSO", icono: "heart-break", color: "#EF4444", t0: "celoso", t1: ["tres", -0.05], size: 36 },
    { tipo: "pildora", x: 6080, y: 1000, texto: "3 DÍAS: CREATINA", icono: "calendar-check", color: "#1D6BFF", t0: "tres", t1: ["pero", -0.05], size: 40 },
    { tipo: "pildora", x: 6330, y: 1030, texto: "¡ME HA ELEGIDO!", icono: "crown", color: "#F59E0B", t0: "elegido", t1: ["aqui", -0.05], size: 38 },
    { tipo: "pildora", x: 5760, y: 1060, texto: "CADA UNO, SU MOMENTO", icono: "clock", color: "#16A34A", t0: "cada", t1: ["y3", -0.05], size: 34 },
  ],
  cta: { t: ["y3", -0.05], siguenos: "comenta", x: 6000, y: 800, titulo: "¿CON QUIÉN TE QUEDAS?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡equipo whey!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "tres", "pero", "batido", "aqui"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["celoso", "boing", -14, "celoso"],
    ["gimnasio", "pop-3", -15, "la bolsa"],
    ["coge", "pop-2", -14, "lo coge"],
    ["elegido", "golpe-climax", -12, "¡me ha elegido!", 1.0],
    ["elegido", "campanilla", -14, "brillo whey"],
    ["cada", "pop-2", -14, "su momento"],
    [["y3", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "VOTAR"],
  ],
};
