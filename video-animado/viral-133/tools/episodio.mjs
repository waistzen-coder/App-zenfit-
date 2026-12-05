// Vídeo viral 133: «POV: eres el disco de 20 kg (nadie te devuelve a tu sitio)». Narra el disco (objeto nuevo del motor
// común: «discovivo», un disco de pesas de frente con cara). Rubén lo usa para su sentadilla, deja la barra en el
// soporte… y el disco se queda tirado en el suelo. Su sitio está en el árbol de discos (también nuevo), a dos metros:
// «¡Que estoy aquí abajo!». Pasa el flaco, lo mira… y se va. Consejo: al acabar, recoge los discos, cada uno a su
// sitio (y el disco rueda hasta su gancho). Sin promesas de salud.
const RX = 3450; // Rubén, delante del soporte de sentadilla
const DX = 3820; // donde se queda tirado el disco
const TX = 4550; // el árbol de discos
const S = 0.71; // escala del disco que habla (radio 130 × 0.71 ≈ 92, como los discos de la barra)
const R = 130 * S;
const PEG = [TX + 150, 1640]; // su gancho, vacío
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const C = [DX, 1560, 1.25]; // el disco en el suelo, de cerca
const W = [3560, 1400, 0.95]; // la sentadilla de Rubén
const G = [4260, 1450, 0.85]; // el disco y su sitio, a dos metros
const W2 = [DX + 200, 1400, 1.0]; // pasa uno
const CX = 4260;
// fotogramas del disco tirado: cae del extremo de la barra, rueda un poco… y luego, al consejo, rueda hasta su gancho
const caeX = 3440 + 264 - DX, caeY = 1262 + R - 1800;
const vueltas = (dist) => (dist / R) * (180 / Math.PI);

export default {
  numero: 133,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], alguien: ["Alguien"], usa: ["usa"], para: ["para"], sentadilla: ["sentadilla"], y1: ["y", 1], deja: ["deja"], suelo: ["suelo"],
    mi: ["Mi"], soporte: ["soporte"], a1: ["A", 1], que1: ["Que", 1], abajo: ["abajo"], pasa: ["Pasa"], uno1: ["uno", 1], mira: ["mira"], y2: ["y", 2],
    va: ["va"], consejo: ["Consejo"], recoge: ["recoge"], cada: ["cada"], sitio2: ["sitio", 2], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "disco", "veinte", "kilos", "usa", "sentadilla", "deja", "tirado", "suelo", "sitio", "soporte", "dos", "metros", "abajo", "pasa",
    "mira", "va", "consejo", "acabar", "recoge", "discos", "recoges", "comenta"],

  cam: [
    ...plano(0, ["alguien", -0.01], C, true),
    ...plano("alguien", ["mi", -0.01], W),
    ...plano("mi", ["que1", -0.01], G),
    ...plano("que1", ["pasa", -0.01], C),
    ...plano("pasa", ["consejo", -0.25], W2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", -0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["deja", 0.3, 3], ["abajo", 0.05, 2]],

  actores: {
    ruben: {
      oculto: [[-1, ["alguien", -0.02]]],
      x: [[0, RX], [["suelo", 0], RX], [["suelo", 1.1], 2650, "lin"]],
      face: [[0, 1], [["suelo", 0], -1]],
      agacha: [[0, 0], [["usa", 0], 0], [["usa", 0.4], 0.6, "io"], [["sentadilla", 0.3], 0], [["sentadilla", 0.35], 0, "io"]],
      pose: [[0, "cargar"], [["y1", 0], "cargar"], [["y1", 0.25], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["y1", "orgullo"], ["suelo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["suelo", 0.6, 0]],
    },
    flaco: {
      m: 0,
      x: [[0, 5150], [["pasa", -0.4], 5150], [["uno1", 0.35], DX + 260, "lin"], [["y2", 0], DX + 260], [["va", 0.9], 3100, "lin"]],
      face: [[0, -1]],
      pose: [[0, "reposo"]],
      gesto: [[0, "neutro"], ["mira", "ceja"], ["y2", "neutro"]],
      mira: [[0, 0.6, 0], ["mira", 0.5, 0.9], ["y2", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 3400, t0: -1 },
    { tipo: "arbolDiscos", x: TX, t0: -1, pegs: [[-150, 1380, "10 KG", 80, "#16A34A", "#14532D"], [150, 1380, "15 KG", 86, "#F59E0B", "#92400E"],
      [-150, 1640, "25 KG", 100, "#DC2626", "#7F1D1D"], [150, 1640, null, R]] },
    // la sentadilla: la barra al hombro con un disco por lado; luego, en el soporte (sin el disco que se cae)
    { tipo: "barra", quien: "ruben", t0: -1, t1: ["y1", 0], discos: 2, flex: 0.1 },
    { tipo: "barraRack", fondo: true, x: 3440, y: 1262, t0: ["y1", -0.05], quita: [-10, -10, 999, -10, -10, -10] },
    // el disco en el suelo (gancho del vídeo)
    { tipo: "discovivo", x: DX, y: 1800, s: S, t0: -1, t1: ["alguien", 0], cejas: [[0, 0]], mira: [[0, 0]] },
    {
      // el disco que se cae de la barra… y se queda tirado
      tipo: "discovivo", x: DX, y: 1800, s: S, t0: ["deja", 0],
      xk: [[0, caeX], [["deja", 0], caeX], [["deja", 0.3], caeX + 30, "lin"], [["deja", 0.75], 0, "o"], [["recoge", 0], 0], [["cada", 0], PEG[0] - DX, "io"]],
      yk: [[0, caeY], [["deja", 0], caeY], [["deja", 0.3], 0, "i"], [["cada", 0.2], 0], [["sitio2", -0.1], -150, "o"], [["sitio2", 0.15], PEG[1] + R - 1800, "i"]],
      rot: [[0, 0], [["deja", 0.3], 0], [["deja", 0.75], vueltas(-caeX - 30), "o"], [["recoge", 0], vueltas(-caeX - 30)],
        [["cada", 0], vueltas(-caeX - 30) + vueltas(PEG[0] - DX), "io"]],
      temblor: [[0, 0], [["que1", 0], 0], [["que1", 0.05], 0.6], [["pasa", -0.1], 0.6], ["pasa", 0]],
      cejas: [[0, 0], ["mi", -0.6], ["que1", 1], ["pasa", -0.3], ["va", -1], ["recoge", 0], ["sitio2", 0]],
      mira: [[0, 0], ["mi", 1], ["que1", 0], ["pasa", 1], ["mira", 0.6], ["va", -1], ["consejo", 0]],
    },
    { tipo: "icono", x: DX - 190, y: 1520, icono: "smiley-angry", color: "#EF4444", size: 96, deco: true, t0: "abajo", t1: ["pasa", -0.05] },
    { tipo: "icono", x: (DX + PEG[0]) / 2, y: 1560, icono: "arrows-left-right", color: "#F59E0B", size: 110, deco: true, t0: "a1", t1: ["que1", -0.05] },
    { tipo: "icono", x: PEG[0], y: 1240, icono: "map-pin", color: "#EF4444", size: 96, deco: true, t0: "mi", t1: ["que1", -0.05] },
    { tipo: "icono", x: DX + 10, y: 1440, icono: "eye", color: "#8B5CF6", size: 80, deco: true, t0: "mira", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: C[0], y: 1270, texto: "POV: EL DISCO DE 20 KG", icono: "eye", color: "#2563EB", t0: -1, t1: ["alguien", -0.25], size: 40, w: 700 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "ME USA: ¡SENTADILLA!", icono: "barbell", color: "#6B7280", t0: "usa", t1: ["y1", -0.05], size: 52, w: 820 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "…Y ME DEJA EN EL SUELO", icono: "arrow-fat-down", color: "#EF4444", t0: "y1", t1: ["mi", -0.25], size: 48, w: 860 },
    { tipo: "pildora", x: G[0], y: 1010, texto: "MI SITIO: EL SOPORTE", icono: "map-pin", color: "#2563EB", t0: "mi", t1: ["a1", -0.05], size: 56, w: 900 },
    { tipo: "pildora", x: G[0], y: 1010, texto: "¡A DOS METROS!", icono: "arrows-left-right", color: "#F59E0B", t0: "a1", t1: ["que1", -0.25], size: 56, w: 680 },
    { tipo: "pildora", x: C[0], y: 1270, texto: "¡QUE ESTOY AQUÍ ABAJO!", icono: "warning", color: "#EF4444", t0: "que1", t1: ["pasa", -0.25], size: 40, w: 700 },
    { tipo: "pildora", x: W2[0], y: 1020, texto: "PASA UNO…", icono: "person-simple-walk", color: "#1D6BFF", t0: "pasa", t1: ["mira", -0.05], size: 50, w: 460 },
    { tipo: "pildora", x: W2[0], y: 1020, texto: "ME MIRA…", icono: "eye", color: "#8B5CF6", t0: "mira", t1: ["y2", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: W2[0], y: 1020, texto: "…¡Y SE VA!", icono: "arrow-fat-left", color: "#EF4444", t0: "y2", t1: ["consejo", 0.1], size: 50, w: 460 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "recoge", icono: "hand-grabbing", color: "#1D6BFF", texto: "RECOGE LOS DISCOS", size: 54 },
      { t: "cada", icono: "check-circle", color: "#16A34A", texto: "CADA UNO A SU SITIO", size: 54 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿TÚ LOS RECOGES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡siempre!" },

  sfx: [
    ["pov", "pop-1", -14, "POV"],
    ...["alguien", "mi", "que1", "pasa"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["usa", 0.4], "crujido", -17, "la sentadilla"],
    [["y1", 0.05], "disco-metal", -14, "la barra al soporte"],
    [["deja", 0.3], "disco-metal", -11, "el disco cae"],
    [["deja", 0.4], "whoosh-1", -18, "rueda"],
    ["a1", "pop-2", -15, "dos metros"],
    ["abajo", "punch", -16, "¡aquí abajo!"],
    ["mira", "pop-3", -16, "me mira"],
    ["va", "whoosh-2", -17, "se va"],
    ["consejo", "pop-1", -11, "consejo"],
    ["recoge", "pop-2", -14, "fila"],
    [["recoge", 0.1], "whoosh-1", -17, "rueda a su sitio"],
    ["cada", "pop-2", -14, "fila"],
    [["sitio2", 0.15], "disco-metal", -13, "en su gancho"],
    [["sitio2", 0.25], "campanilla", -15, "¡en su sitio!"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
