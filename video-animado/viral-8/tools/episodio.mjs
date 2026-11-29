// Vídeo viral 8: «El Armario · capítulo 2: el pre-entreno a las 23:00».
// Resultado de la votación (creatina y proteína pueden ir juntas), la noche en vela del flaco y el aviso:
// casi todos los pre-entrenos llevan cafeína; por la noche, ojo con el sueño. El omega 3 sigue sin abrir.
const G = [5885, 1150, 0.97];
const C = [5700, 1260, 1.6];
const P = [5945, 1320, 1.75];
const O = [5480, 1330, 1.8];
const W = [6215, 1240, 1.45];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const tiemblo = (clave, n, cada = 0.2) => Array.from({ length: n }, (_, k) => [[clave, k * cada], k % 2 ? "abiertos" : "arriba"]);
const BOTE = { omega: 3, creatina: 4, pre: 5, whey: 6 };

export default {
  numero: 8,
  palabras: {
    anteriormente: ["Anteriormente"], whey: ["Whey"], votacion: ["votación"], y2: ["Y", 2], resultado: ["resultado"], dos: ["dos"],
    juntas: ["juntas"], te: ["Te", 1], dije: ["dije"], pero: ["Pero"], noche1: ["noche", 1], peor: ["peor"], once: ["Once"],
    toma: ["toma"], pre: ["pre-entreno", 1], si: ["Sííí"], tope: ["tope"], una: ["Una"], techo: ["techo"], alguien: ["Alguien"],
    no: ["No"], nadie: ["Nadie"], casi: ["Casi"], cafeina: ["cafeína"], sueno: ["sueño"], yo: ["yo"], abrir: ["abrir"],
    que: ["Qué"], comenta: ["Comenta"], fin: ["contamos", 1, "fin"],
  },
  clave: ["armario", "votacion", "dos", "juntas", "noche", "preentreno", "tope", "techo", "entrenar", "cafeina", "sueno", "abrir", "comenta"],

  cam: [
    ...plano(0, ["y2", -0.01], G, true),
    ...plano("y2", ["te", -0.01], [5958, 1240, 1.1]),
    ...plano("te", ["pero", -0.01], W),
    ...plano("pero", ["once", -0.01], G),
    ...plano("once", ["si", -0.01], [6200, 1220, 1.15]),
    ...plano("si", ["una", -0.01], P),
    ...plano("una", ["alguien", -0.01], [6480, 1250, 1.4]),
    ...plano("alguien", ["no", -0.01], P),
    ...plano("no", ["casi", -0.01], G),
    ...plano("casi", ["yo", -0.01], C),
    ...plano("yo", ["que", -0.45], O),
    [["que", -0.1], 5885, 1139, 0.88, "io3"],
    [["fin", 0.5], 5885, 1138, 0.9, "s"],
  ],
  sacudidas: [["si", 0.05, 10], ["tope", 0.05, 8]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6800], [["once", 0], 6800], [["once", 0.6], 6480, "o"]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["toma", -0.1], "reposo"], [["toma", 0.15], "batido", "back"], [["una", -0.1], "batido"], [["una", 0.2], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["toma", "orgullo"], ["una", "wow"], ["casi", "cansado"]],
      ojos: [[0, 1], [["una", 0], 1], [["una", 0.2], 1.3]],
      temblor: [[0, 0], [["una", 0], 0], [["una", 0.2], 0.35]],
      mira: [[0, 0.6, 0], ["una", 0.2, -0.9]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    { tipo: "oscuro", x: 5200, t0: -1, nivel: [[0, 0], [["noche1", 0], 0], [["noche1", 0.6], 0.45, "io"]] },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, lineas: [10],
      diseno: { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" },
      telas: [[0, 1]], polvo: [[0, 0.35]],
      emo: [[0, "triste"], ["no", "dormida"], ["yo", "triste"]],
      brazos: [[0, "triste"]],
      mira: [[0, 0, 0.4]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 7, 9, 11],
      saltos: ["dos"],
      emo: [[0, "alegre"], ["dos", "feliz"], ["te", "aburrida"], ["pero", "seria"], ["noche1", "sorpresa"], ["once", "seria"], ["no", "dormida"], ["casi", "seria"], ["que", "alegre"]],
      brazos: [[0, "abajo"], ["dos", "arriba"], ["te", "jarras"], ["pero", "abajo"], ["no", "triste"], ["casi", "dedo"], ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["te", 1, -0.1], ["pero", 0, 0.2], ["que", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [6, 8],
      diseno: { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" },
      saltos: ["si", ["si", 0.45], "tope", ["tope", 0.45], "alguien", "nadie"],
      emo: [[0, "alegre"], ["pre", "sorpresa"], ["si", "feliz"], ["nadie", "triste"]],
      brazos: [[0, "abiertos"], ["pre", "arriba"], ...tiemblo("si", 7), ["alguien", "abiertos"], ["nadie", "triste"]],
      mira: [[0, 0.3, 0.2], ["pre", 1, -0.4], ["si", 0, 0.2], ["no", -1, 0]],
      temblor: [[0, 0.3], [["si", 0], 0.3], [["si", 0.1], 1], [["alguien", 0], 1], [["alguien", 0.3], 0.6]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3], gafas: true,
      diseno: { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" },
      saltos: ["dije"],
      emo: [[0, "alegre"], ["te", "feliz"], ["no", "dormida"]],
      brazos: [[0, "abajo"], ["te", "posa"], ["pero", "abajo"], ["no", "triste"]],
      mira: [[0, -1, 0], ["te", 0, 0.2]],
    },
    { tipo: "pildora", x: 5885, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["y2", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5958, y: 1010, texto: "¡LAS DOS!", icono: "check-circle", color: "#22C55E", t0: "dos", t1: ["te", -0.05], size: 60, w: 440 },
    { tipo: "corazones", x: 5958, y: 1420, icono: "sparkle", color: "#F2C230", t0: "dos", t1: ["te", 0] },
    { tipo: "pildora", quien: "flaco", dx: -60, dy: -250, texto: "23:00", icono: "moon", color: "#6D5BD0", t0: "once", t1: ["si", -0.05], size: 56 },
    { tipo: "cacitos", quien: "flaco", t0: "pre", t1: ["si", 0], n: 1, color: "#E4572E", dy: -110 },
    { tipo: "icono", bote: BOTE.pre, dx: -150, dy: -250, icono: "lightning", color: "#F2C230", size: 90, t0: "si", t1: ["una", 0], tiembla: true },
    { tipo: "icono", bote: BOTE.pre, dx: 150, dy: -230, icono: "lightning", color: "#F2C230", size: 80, t0: "si", t1: ["una", 0], tiembla: true },
    { tipo: "pildora", quien: "flaco", dx: -60, dy: -250, texto: "1:00", icono: "moon", color: "#6D5BD0", t0: "una", t1: ["alguien", -0.05], size: 56 },
    { tipo: "zzz", bote: BOTE.creatina, dx: 40, dy: 0, t0: "no", t1: ["casi", -0.05] },
    { tipo: "zzz", bote: BOTE.whey, dx: 60, dy: 0, t0: "no", t1: ["casi", -0.05] },
    { tipo: "zzz", bote: BOTE.omega, dx: 20, dy: 40, t0: "no", t1: ["casi", -0.05] },
    { tipo: "pildora", x: 5700, y: 1110, texto: "LLEVA CAFEÍNA", icono: "coffee", color: "#8B5A2B", t0: "cafeina", t1: ["sueno", -0.05], size: 40 },
    { tipo: "pildora", x: 5700, y: 1110, texto: "OJO CON EL SUEÑO", icono: "moon", color: "#6D5BD0", t0: "sueno", t1: ["yo", -0.05], size: 38 },
    { tipo: "pildora", x: 5480, y: 1205, texto: "SIN ABRIR", icono: "prohibit", color: "#EF4444", t0: "abrir", t1: ["que", -0.05], size: 40 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 5885, y: 800, titulo: "¿QUÉ PASARÁ MAÑANA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que abran al omega!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y2", "te", "pero", "once", "si", "una", "alguien", "no", "casi", "yo"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["dos", "golpe-climax", -14, "¡las dos!", 1.4],
    [["dos", 0.05], "choque-manos", -13, "aplausos"],
    ["dije", "pop-1", -15, "te lo dije"],
    ["noche1", "click-1", -11, "se apaga la luz"],
    ["once", "pop-2", -14, "23:00"],
    ["pre", "pop-3", -13, "cacito de pre-entreno"],
    ["si", "boing", -13, "¡sííí!"],
    ["tope", "boing", -14, "¡a tope!"],
    ["una", "pop-2", -14, "1:00"],
    ["nadie", "pop-1", -16, "nadie"],
    ["cafeina", "pop-3", -14, "lleva cafeína"],
    ["sueno", "pop-2", -14, "ojo con el sueño"],
    ["abrir", "pop-3", -15, "sin abrir"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
