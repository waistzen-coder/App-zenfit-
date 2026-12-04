// Vídeo viral 65: «El Armario · capítulo 13: el whey y la vegetal hacen las paces» (sigue al cap. 12). El whey sigue
// sin hablarle a la vegetal; ella propone empezar de cero; él teme que le quite el sitio; ella: «tú, el chocolate; yo,
// los batidos de Laura». ¿Amigos? ¡Amigos! La creatina: por fin. Sin promesas de salud.
const G = [5930, 1170, 0.76];
const VEG = [6490, 1300, 1.5];
const WH = [6040, 1300, 1.5];
const DOS = [6270, 1280, 1.15];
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
const publico = [[0, "alegre"], ["hoy", "seria"], ["y1", "sorpresa"], ["no", "alegre"], ["amigos2", "feliz"]];

export default {
  numero: 65,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], sin: ["sin"], oye: ["Oye"], whey2: ["whey", 2], empezamos: ["empezamos"], y1: ["Y", 1],
    sitio: ["sitio"], no: ["No"], nada: ["nada"], tu: ["tú"], chocolate: ["chocolate"], yo: ["yo"], lau: ["Laura"], vale: ["Vale"],
    amigos1: ["amigos", 1], amigos2: ["Amigos", 2], por: ["Por"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "vegetal", "whey", "hablarle", "cero", "sitio", "nada", "chocolate", "laura", "amigos", "fin", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["oye", -0.01], DOS),
    ...plano("oye", ["y1", -0.01], VEG),
    ...plano("y1", ["no", -0.01], WH),
    ...plano("no", ["vale", -0.01], DOS),
    ...plano("vale", ["amigos2", -0.01], WH),
    ...plano("amigos2", ["por", -0.01], DOS),
    ...plano("por", ["que", -0.3], CR),
    [["que", 0.1], 5940, 1150, 0.78, "io3"],
    [["fin", 0.5], 5940, 1149, 0.8, "s"],
  ],
  sacudidas: [["sitio", 0.05, 4]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5360, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5570, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 8],
      saltos: ["por"],
      emo: [[0, "alegre"], ["hoy", "aburrida"], ["por", "feliz"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["por", "arriba"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["por", 0, 0.2]],
    },
    { tipo: "botevivo", x: 5800, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0], ["por", -1, 0]] },
    {
      tipo: "botevivo", x: 6040, y: 1500, s: 1, alto: 110, t0: -1, lineas: [4, 6], gafas: true, diseno: WHEY,
      saltos: ["amigos2"],
      emo: [[0, "seria"], ["whey2", "aburrida"], ["y1", "seria"], ["no", "sorpresa"], ["chocolate", "alegre"], ["vale", "alegre"], ["amigos2", "feliz"]],
      brazos: [[0, "jarras"], ["y1", "dedo"], ["no", "abajo"], ["chocolate", "posa"], ["vale", "abiertos"], ["amigos2", "arriba"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["whey2", 1, 0], ["empezamos", -1, 0.1], ["y1", 1, 0], ["por", -1, 0]],
      temblor: [[0, 0], [["y1", 0], 0], [["y1", 0.2], 0.3], [["no", -0.01], 0.3], ["no", 0]],
    },
    { tipo: "botevivo", x: 6280, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: publico, mira: [[0, -1, 0], ["hoy", 1, 0], ["vale", -1, 0], ["por", -1, 0]] },
    {
      tipo: "botevivo", x: 6490, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [3, 5, 7], diseno: VEGETAL,
      saltos: ["oye", "amigos2"],
      emo: [[0, "alegre"], ["hoy", "triste"], ["oye", "alegre"], ["y1", "sorpresa"], ["no", "alegre"], ["amigos2", "feliz"]],
      brazos: [[0, "abajo"], ["hoy", "triste"], ["oye", "saludo"], ["empezamos", "abiertos"], ["y1", "abajo"], ["no", "abiertos"], ["tu", "izq"], ["yo", "dedo"],
        ["vale", "abajo"], ["amigos2", "arriba"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["yo", 0, 0.1], ["vale", -1, 0], ["por", -1, 0]],
    },
    { tipo: "brillos", bote: VEG_I, t0: "amigos2", t1: ["por", 0] },
    { tipo: "brillos", bote: WH_I, t0: "amigos2", t1: ["por", 0] },
    { tipo: "corazones", bote: WH_I, dy: -330, t0: "amigos2", t1: "por" },
    { tipo: "corazones", bote: VEG_I, dy: -290, t0: "amigos2", t1: "por" },
    { tipo: "pildora", x: 5930, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 64, w: 800 },
    { tipo: "pildora", x: 6270, y: 1040, texto: "SIN HABLARSE", icono: "chat-circle-slash", color: "#6B7280", t0: "sin", t1: ["oye", -0.05], size: 44 },
    { tipo: "pildora", x: 6490, y: 1060, texto: "¿EMPEZAMOS DE CERO?", icono: "arrows-counter-clockwise", color: "#16A34A", t0: "empezamos", t1: ["y1", -0.05], size: 34 },
    { tipo: "pildora", x: 6040, y: 1000, texto: "¿Y MI SITIO?", icono: "warning", color: "#EF4444", t0: "sitio", t1: ["no", -0.05], size: 42 },
    { tipo: "pildora", x: 6170, y: 990, texto: "TÚ: EL CHOCOLATE", icono: "crown", color: "#F59E0B", t0: "tu", t1: ["yo", -0.05], size: 40 },
    { tipo: "pildora", x: 6380, y: 990, texto: "YO: LOS DE LAURA", icono: "heart", color: "#EC4899", t0: "yo", t1: ["vale", -0.05], size: 40 },
    { tipo: "pildora", x: 6040, y: 1000, texto: "¿AMIGOS?", icono: "handshake", color: "#1D6BFF", t0: "amigos1", t1: ["amigos2", -0.05], size: 46 },
    { tipo: "pildora", x: 5610, y: 1060, texto: "¡POR FIN!", icono: "confetti", color: "#D946EF", t0: "por", t1: ["que", -0.05], size: 44 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5935, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 14?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que se pierda el cacito!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "oye", "y1", "no", "vale", "amigos2", "por"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["sin", "pop-2", -15, "sin hablarse"],
    ["empezamos", "pop-2", -14, "¿de cero?"],
    ["sitio", "boing", -15, "¿mi sitio?"],
    ["tu", "pop-2", -14, "tú"],
    ["yo", "pop-2", -14, "yo"],
    ["amigos1", "pop-1", -14, "¿amigos?"],
    [["amigos2", 0.05], "campanilla", -14, "¡amigos!"],
    [["por", 0.1], "pop-3", -14, "por fin"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
