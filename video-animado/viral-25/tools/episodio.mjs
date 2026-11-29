// Vídeo viral 25: «El Armario · capítulo 6: el pre-entreno solo en casa» (resuelve el gancho del capítulo 5).
// Noche en la cocina: el pre-entreno monta una fiesta (luces de colores y notas), el Whey se despierta a las tres,
// el multi avisa de que es mala idea… y el flaco vuelve antes de las vacaciones: luz, la creatina sale de la maleta
// («¿qué ha pasado aquí?») y el pre-entreno se hace el dormido. Votación: ¿lo castigamos?
const P = [5945, 1320, 1.75];
const W = [6215, 1240, 1.45];
const M = [6470, 1300, 1.6];
const K = [6640, 1420, 1.55];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const MALETA = { x: 6650, y: 1404, s: 1.5 };
const PRE_I = 5; // índice del pre-entreno en «objetos»
// luces de discoteca: un color que se enciende y se apaga cada 0,3 s entre «fiesta» y «volvía»
const disco = (fase) => {
  const k = [[0, 0], [["fiesta", -0.01], 0]];
  for (let i = 0; i < 26; i++) k.push([["fiesta", fase + i * 0.3], i % 2 ? 0 : 0.26]);
  k.push([["volvia", -0.01], 0.2], [["volvia", 0.1], 0]);
  return k;
};

export default {
  numero: 25,
  palabras: {
    anteriormente: ["Anteriormente"], casa: ["casa"], por: ["Por"], fiesta: ["Fiesta"], son: ["Son"], tres: ["tres"],
    mas: ["Más"], musica: ["música"], tecnicamente: ["Técnicamente"], mala: ["mala"], lo: ["Lo"], nadie: ["nadie"],
    flaco: ["flaco"], volvia: ["volvía"], vacaciones: ["vacaciones"], q7: ["Qué", 3], pasado: ["pasado"],
    castigamos: ["Castigamos"], vota: ["Vota"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["armario", "casa", "fiesta", "tres", "musica", "mala", "nadie", "flaco", "vacaciones", "pasado", "castigamos", "comentarios"],

  cam: [
    ...plano(0, ["por", -0.01], [5985, 1170, 0.8], true),
    ...plano("por", ["son", -0.01], P),
    ...plano("son", ["mas", -0.01], W),
    ...plano("mas", ["tecnicamente", -0.01], P),
    ...plano("tecnicamente", ["lo", -0.01], M),
    [["lo", 0], 6205, 1200, 0.82, "step"],
    [["q7", -0.01], 6205, 1196, 0.85, "s"],
    ...plano("q7", ["castigamos", -0.01], K),
    [["castigamos", 0], 5985, 1170, 0.8, "step"],
    [["castigamos", 0.15], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["fiesta", 0.05, 8], ["mas", 0.05, 12], ["volvia", 0.02, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7600], [["flaco", -0.3], 7600], [["vacaciones", 0], 6830, "o"]],
      face: [[0, -1]],
      pose: [[0, "bolsa"]],
      gesto: [[0, "sonrisa"], ["volvia", "wow"]],
      mira: [[0, -0.8, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3], gafas: true, diseno: WHEY,
      emo: [[0, "dormida"], ["tres", "seria"], ["mas", "enfadada"], ["volvia", "sorpresa"], ["castigamos", "seria"]],
      brazos: [[0, "abajo"], ["tres", "jarras"], ["volvia", "abiertos"], ["castigamos", "izq"]],
      mira: [[0, 0, 0.2], ["tres", -1, 0], ["volvia", 1, -0.1], ["castigamos", -1, 0]],
    },
    {
      tipo: "botevivo", x: 6470, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [1, 5], diseno: MULTI,
      emo: [[0, "alegre"], ["fiesta", "sorpresa"], ["tecnicamente", "seria"], ["volvia", "sorpresa"], ["castigamos", "seria"]],
      brazos: [[0, "abajo"], ["tecnicamente", "dedo"], ["volvia", "abiertos"], ["castigamos", "izq"]],
      mira: [[0, 0, 0.2], ["fiesta", -1, 0], ["tecnicamente", 0, 0.2], ["volvia", 1, -0.1], ["castigamos", -1, 0]],
    },
    { tipo: "prop", que: "maletaTapa", ...MALETA, t0: "q7", t1: "castigamos" },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [2, 4], diseno: PRE,
      saltos: ["fiesta", ["fiesta", 0.5], ["fiesta", 1.0], ["mas", 0], ["mas", 0.45], ["tecnicamente", 0.2], ["tecnicamente", 0.8], ["lo", 0.3], ["nadie", 0.2], ["flaco", 0]],
      emo: [[0, "feliz"], ["volvia", "sorpresa"], ["castigamos", "dormida"]],
      brazos: [[0, "abiertos"], ["fiesta", "arriba"], ["volvia", "abajo"]],
      mira: [[0, 0, 0.2], ["volvia", 1, -0.1], ["castigamos", 0, 0.2]],
      temblor: [[0, 0.35], ["fiesta", 0.6], ["volvia", 0], ["castigamos", 0.5]],
    },
    {
      tipo: "botevivo", x: 6630, y: 1650, s: 0.8, alto: 100, t0: "q7", t1: "castigamos", lineas: [6, 7, 8],
      yk: [[0, 1820], [["q7", 0], 1820], [["q7", 0.3], 1650, "back"]],
      emo: [[0, "enfadada"], ["castigamos", "seria"]],
      brazos: [[0, "jarras"]],
      mira: [[0, -1, 0]],
    },
    { tipo: "prop", que: "maletaCaja", ...MALETA, t0: "q7", t1: "castigamos" },
    { tipo: "prop", que: "maleta", quien: "flaco", t0: -1, t1: "q7" },
    { tipo: "oscuro", x: 5200, color: "#05070B", t0: -1, nivel: [[0, 0.5], [["volvia", -0.01], 0.5], [["volvia", 0.12], 0]] },
    { tipo: "oscuro", x: 5200, color: "#D946EF", t0: -1, nivel: disco(0) },
    { tipo: "oscuro", x: 5200, color: "#22D3EE", t0: -1, nivel: disco(0.3) },
    { tipo: "corazones", bote: PRE_I, dy: -150, icono: "music-notes", color: "#F2C230", t0: "fiesta", t1: "volvia" },
    { tipo: "zzz", bote: PRE_I, dx: -50, dy: 40, t0: ["castigamos", 0.2] },
    { tipo: "pildora", x: 5985, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["por", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5945, y: 1040, texto: "¡FIESTA!", icono: "confetti", color: "#D946EF", t0: "fiesta", t1: ["son", -0.05], size: 50 },
    { tipo: "pildora", x: 6215, y: 905, texto: "03:00", icono: "moon", color: "#1D6BFF", t0: "tres", t1: ["mas", -0.05], size: 52 },
    { tipo: "pildora", x: 5945, y: 1040, texto: "VOLUMEN: MÁX", icono: "speaker-high", color: "#EF4444", t0: "musica", t1: ["tecnicamente", -0.05], size: 44 },
    { tipo: "pildora", x: 6470, y: 1065, texto: "MALA IDEA", icono: "warning", color: "#F59E0B", t0: "mala", t1: ["lo", -0.05], size: 46 },
  ],
  cta: { t: ["castigamos", -0.05], siguenos: "comentarios", x: 6000, y: 800, titulo: "¿CASTIGAMOS AL PRE?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡sí, sin fiestas!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["por", "son", "mas", "tecnicamente", "lo", "q7"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["fiesta", "golpe-climax", -12, "¡fiesta!", 1.2],
    ["fiesta", "pop-1", -12, "pastilla fiesta"],
    ["tres", "pop-2", -14, "03:00"],
    ["mas", "boing", -13, "¡más música!"],
    ["musica", "golpe-climax", -13, "volumen", 1.0],
    ["mala", "pop-3", -14, "mala idea"],
    ["flaco", "portazo", -9, "vuelve el flaco"],
    ["volvia", "click-2", -8, "luz"],
    [["q7", 0.05], "boing", -14, "sale la creatina"],
    [["castigamos", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "VOTAR"],
  ],
};
