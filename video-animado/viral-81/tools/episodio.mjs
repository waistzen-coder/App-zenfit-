// Vídeo viral 81: «El Armario · capítulo 16: ¿amigas o rivales?» (lo pidió la llamada del cap. 15: «¡que se hagan
// amigas!»). Las dos creatinas, frente a frente: las dos son de tres gramos al día; la nueva no viene a quitarle el
// sitio, espera su turno («cuando tú te acabes, sigo yo»). Trato hecho: amigas. Así el flaco no se salta ni un día.
// Sin promesas de salud.
const G = [6000, 1170, 0.72];
const DUO = [5705, 1300, 1.2];
const CR = [5570, 1300, 1.4];
const CR2 = [5570, 1310, 1.6];
const NV = [5840, 1300, 1.4];
const WH = [6380, 1300, 1.3];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const VEGETAL = { cuerpo: "#4CAF50", borde: "#2E7D32", tapa: "#1B5E20", raya: "#2E7D32", texto: "VEGETAL", sub: "PROTEÍNA", subColor: "#B9F6CA" };
const CALLA = [[40, 41]];
const CRE_I = 2, NV_I = 3; // índices de las dos creatinas en «objetos»
const publico = [[0, "alegre"], ["hoy", "sorpresa"], ["pues", "alegre"], ["entonces", "seria"], ["amigas", "feliz"]];

export default {
  numero: 81,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], frente1: ["frente", 1], oye: ["Oye"], gramos: ["gramos"], tres1: ["Tres", 1], y: ["Y", 1],
    tambien: ["También"], pues: ["Pues"], iguales: ["iguales"], entonces: ["Entonces"], rival: ["rival"], quev: ["Qué", 1], sigo: ["sigo"],
    trato: ["Trato"], amigas: ["amigas"], asi: ["Así"], que: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "repuesto", "frente", "gramos", "tres", "dia", "iguales", "rival", "acabes", "sigo", "trato", "amigas", "flaco", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G, true),
    ...plano("hoy", ["oye", -0.01], DUO),
    ...plano("oye", ["tres1", -0.01], NV),
    ...plano("tres1", ["tambien", -0.01], CR),
    ...plano("tambien", ["pues", -0.01], NV),
    ...plano("pues", ["entonces", -0.01], WH),
    ...plano("entonces", ["quev", -0.01], CR2),
    ...plano("quev", ["trato", -0.01], NV),
    ...plano("trato", ["asi", -0.01], DUO),
    ...plano("asi", ["que", -0.3], G),
    [["que", 0.1], 5975, 1053, 0.97, "io3"],
    [["fin", 0.5], 5975, 1052, 0.99, "s"],
  ],
  sacudidas: [["frente1", 0.05, 3]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5360, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5570, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 7, 9, 10],
      emo: [[0, "alegre"], ["hoy", "seria"], ["tres1", "alegre"], ["tambien", "sorpresa"], ["entonces", "triste"], ["quev", "sorpresa"], ["trato", "feliz"], ["asi", "alegre"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["tres1", "dedo"], ["y", "abiertos"], ["entonces", "triste"], ["trato", "arriba"], ["asi", "abajo"], ["que", "saludo"]],
      saltos: ["amigas"],
      saluda: [[["que", 0.2], "fin"]],
      temblor: [[0, 0], [["entonces", 0], 0], [["entonces", 0.15], 0.3], [["quev", -0.01], 0.3], ["quev", 0]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["pues", 1, 0], ["asi", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5840, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [3, 5, 8], diseno: { sub: "REPUESTO", subColor: "#F59E0B" },
      emo: [[0, "alegre"], ["hoy", "seria"], ["tambien", "feliz"], ["entonces", "sorpresa"], ["quev", "feliz"], ["asi", "alegre"]],
      brazos: [[0, "abajo"], ["hoy", "jarras"], ["oye", "abajo"], ["tambien", "arriba"], ["pues", "abajo"], ["quev", "abiertos"], ["sigo", "dedo"], ["trato", "arriba"], ["asi", "abajo"], ["que", "saludo"]],
      saltos: ["tambien", "amigas"],
      mira: [[0, 0, 0.2], ["hoy", -1, 0], ["pues", 1, 0], ["entonces", -1, 0], ["asi", 0, 0.2]],
    },
    { tipo: "botevivo", x: 6070, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, -1, 0], ["que", 0, 0.2]] },
    {
      tipo: "botevivo", x: 6380, y: 1500, s: 1, alto: 110, t0: -1, lineas: [6], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["hoy", "sorpresa"], ["pues", "aburrida"], ["entonces", "seria"], ["amigas", "feliz"]],
      brazos: [[0, "abajo"], ["pues", "jarras"], ["entonces", "abajo"], ["que", "saludo"]],
      mira: [[0, -1, 0], ["pues", 0, 0.2], ["entonces", -1, 0], ["asi", 0, 0.2]],
    },
    { tipo: "botevivo", x: 6650, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, diseno: VEGETAL, emo: publico, mira: [[0, -1, 0]] },
    { tipo: "icono", x: 5705, y: 1190, icono: "lightning", color: "#F59E0B", size: 120, tiembla: true, deco: true, t0: "frente1", t1: ["oye", -0.05] },
    { tipo: "corazones", bote: CRE_I, dy: -300, t0: "amigas", t1: ["asi", -0.05] },
    { tipo: "corazones", bote: NV_I, dy: -300, t0: "amigas", t1: ["asi", -0.05] },
    { tipo: "pildora", x: 6000, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.2], size: 64, w: 800 },
    { tipo: "pildora", x: 5705, y: 1030, texto: "¿AMIGAS O RIVALES?", icono: "lightning", color: "#EF4444", t0: "frente1", t1: ["oye", -0.2], size: 46, w: 720 },
    { tipo: "pildora", x: 5840, y: 1050, texto: "¿CUÁNTOS GRAMOS?", icono: "scales", color: "#7C3AED", t0: "gramos", t1: ["tres1", -0.2], size: 40, w: 600 },
    { tipo: "pildora", x: 5570, y: 1050, texto: "3 G AL DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres1", t1: ["tambien", -0.2], size: 46, w: 440 },
    { tipo: "pildora", x: 5840, y: 1050, texto: "¡TAMBIÉN 3 G!", icono: "check-circle", color: "#16A34A", t0: "tambien", t1: ["pues", -0.2], size: 44, w: 540 },
    { tipo: "pildora", x: 6380, y: 1000, texto: "IGUALES", icono: "equals", color: "#6366F1", t0: "iguales", t1: ["entonces", -0.2], size: 46, w: 420 },
    { tipo: "pildora", x: 5570, y: 1090, texto: "¿NO ERES MI RIVAL?", icono: "question", color: "#6B7280", t0: "rival", t1: ["quev", -0.2], size: 36, w: 560 },
    { tipo: "pildora", x: 5840, y: 1050, texto: "¡QUÉ VA!", icono: "hand-waving", color: "#1D6BFF", t0: "quev", t1: ["sigo", -0.05], size: 46, w: 380 },
    { tipo: "pildora", x: 5840, y: 1050, texto: "LUEGO VOY YO", icono: "arrows-clockwise", color: "#16A34A", t0: "sigo", t1: ["trato", -0.2], size: 42, w: 540 },
    { tipo: "pildora", x: 5705, y: 1030, texto: "¡AMIGAS!", icono: "heart", color: "#E85D75", t0: "amigas", t1: ["asi", -0.2], size: 50, w: 420 },
    { tipo: "pildora", x: 6000, y: 800, texto: "CADA DÍA", icono: "calendar-check", color: "#16A34A", t0: "asi", t1: ["que", -0.35], size: 64, w: 560 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5975, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 17?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡fiesta en el armario!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "oye", "tres1", "tambien", "pues", "entonces", "quev", "trato", "asi"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["frente1", 0.05], "boing", -14, "frente a frente"],
    ["gramos", "pop-2", -14, "¿cuántos gramos?"],
    [["tres1", 0.05], "pop-1", -14, "3 g al día"],
    [["tambien", 0.05], "campanilla", -15, "¡también 3 g!"],
    ["iguales", "pop-3", -14, "iguales"],
    [["rival", 0.05], "pop-3", -15, "¿no eres mi rival?"],
    ["sigo", "pop-2", -14, "luego voy yo"],
    [["amigas", 0.05], "campanilla", -14, "¡amigas!"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
