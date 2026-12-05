// Vídeo viral 121: «Tipos de gente del gym · Nº 25: el que pasa más tiempo con el móvil que entrenando». Narración de
// documental. El ejemplar se sube a la bici de spinning, da tres pedaladas y saca el móvil. Un vídeo, otro vídeo… y los
// pedales, quietos desde hace veinte minutos (un reloj de descanso que sube a 20:00 y telarañas en los pedales). Llega
// Laura: «¿Te queda mucho?». «¡Si acabo de empezar!». Consejo: el móvil, para después, y si no la usas, deja la bici
// libre (el ejemplar guarda el móvil y vuelve a pedalear). Sin promesas de salud.
const BX = 3300; // la bici del ejemplar (eje de los pedales)
const LX = BX + 420; // donde se para Laura, de cara a la izquierda
const CX = BX + 170;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [CX, 1390, 0.9]; // la bici y el ejemplar al lado
const E = [BX + 20, 1380, 1.1]; // se sube a la bici
const S = [BX + 100, 1340, 1.3]; // el móvil, de cerca
const D = [CX, 1380, 1.0]; // llega Laura
// manos al manillar (sentado) y con el móvil delante de la cara (la izquierda sigue en el manillar)
const SENTADO = { aL: -50, eL: -10, aR: 50, eR: 10 };
const MOVIL = { aL: -50, eL: -10, aR: 36, eR: 118 };
const ySentado = 1762;

export default {
  numero: 121,
  sinMarcador: true,
  palabras: {
    veinticinco: ["veinticinco"], observen: ["Observen"], sube: ["sube"], tres: ["tres"], y1: ["y", 1], saca: ["saca"], un: ["Un"], otro: ["otro"],
    y2: ["y", 2], pedales: ["pedales"], quietos: ["quietos"], veinte: ["veinte"], te: ["Te"], si: ["Si", 1], empezar: ["empezar"], consejo: ["Consejo"],
    movil3: ["móvil", 3], despues: ["después"], y3: ["y", 3], deja: ["deja"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veinticinco", "movil", "entrenando", "ejemplar", "bici", "tres", "pedaladas", "video", "pedales", "quietos", "veinte", "minutos",
    "mucho", "empezar", "consejo", "despues", "usas", "libre", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["un", -0.01], E),
    ...plano("un", ["te", -0.01], S),
    ...plano("te", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["si", 0.03, 2]],

  actores: {
    gym: {
      x: [[0, BX - 250], [["sube", 0], BX - 250], [["sube", 0.35], BX - 60, "io"]],
      y: [[0, 1800], [["sube", 0], 1800], [["sube", 0.35], ySentado, "io"]],
      sinPasos: [[["sube", 0], ["sube", 0.4]]],
      lean: [[0, 0], [["sube", 0], 0], [["sube", 0.35], 22, "io"], [["saca", -0.05], 22], [["saca", 0.25], 6, "io"], [["despues", 0], 6], [["despues", 0.3], 22, "io"]],
      bici: [BX, 1650, 55],
      pedal: [[["sube", 0.3], 99]],
      cadencia: [[0, 0], [["sube", 0.35], 0], [["sube", 0.5], 9], [["y1", -0.1], 9], [["y1", 0.2], 0], [["despues", 0], 0], [["despues", 0.3], 9]],
      face: [[0, 1]],
      habla: [[["si", -0.05], ["empezar", 0.5]]],
      pose: [[0, "cruzados"], [["observen", 0], "cruzados"], [["observen", 0.3], "reposo", "io"], [["sube", 0], "reposo"], [["sube", 0.35], SENTADO, "io"],
        [["saca", -0.05], SENTADO], [["saca", 0.2], MOVIL, "io"], [["despues", 0], MOVIL], [["despues", 0.25], SENTADO, "io"]],
      gesto: [[0, "orgullo"], ["sube", "sonrisa"], ["tres", "esfuerzo"], ["saca", "sonrisa"], ["un", "wow"], ["otro", "sonrisa"], ["si", "orgullo"],
        ["consejo", "ceja"], ["despues", "sonrisa"]],
      mira: [[0, 0.6, 0], ["saca", 0.5, 0.6], ["te", 0.9, 0], ["si", 0.8, 0.1], ["empezar", 0.5, 0.6], ["despues", 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4500], [["veinte", -0.3], 4500], [["te", -0.15], LX, "lin"]],
      face: [[0, -1]],
      habla: [[["te", -0.05], ["si", -0.25]]],
      pose: [[0, "reposo"], [["te", 0], "reposo"], [["te", 0.3], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["te", "ceja"], ["si", "wow"], ["empezar", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["te", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "bici", x: BX, y: 1800, quien: "gym", color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "prop", que: "movil", quien: "gym", t0: "saca", t1: "despues" },
    { tipo: "icono", x: BX + 150, y: 1180, icono: "play-circle", color: "#EF4444", size: 90, deco: true, t0: "un", t1: ["y2", -0.05] },
    { tipo: "icono", x: BX + 270, y: 1260, icono: "play-circle", color: "#8B5CF6", size: 80, deco: true, t0: "otro", t1: ["y2", -0.05] },
    { tipo: "reloj", x: BX + 260, y: 1200, t0: "y2", t1: ["te", -0.05], desde: 0, sube: true, hasta: 1200, velocidad: 600 },
    { tipo: "telarana", x: BX - 40, y: 1560, r: 90, t0: "quietos", t1: ["despues", 0] },
    { tipo: "telarana", x: BX + 150, y: 1560, r: 80, sx: -1, t0: "quietos", t1: ["despues", 0] },
    { tipo: "pildora", x: W0[0], y: 960, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veinticinco", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: W0[0], y: 960, texto: "Nº 25: SIEMPRE CON EL MÓVIL", icono: "device-mobile", color: "#EF4444", t0: "veinticinco", t1: ["observen", -0.25], size: 50, w: 960 },
    { tipo: "pildora", x: E[0], y: 1040, texto: "SE SUBE A LA BICI…", icono: "bicycle", color: "#1D6BFF", t0: "sube", t1: ["tres", -0.05], size: 44, w: 680 },
    { tipo: "pildora", x: E[0], y: 1040, texto: "3 PEDALADAS…", icono: "sneaker-move", color: "#16A34A", t0: "tres", t1: ["y1", -0.05], size: 44, w: 520 },
    { tipo: "pildora", x: E[0], y: 1040, texto: "…Y SACA EL MÓVIL", icono: "device-mobile", color: "#EF4444", t0: "y1", t1: ["un", -0.25], size: 44, w: 640 },
    { tipo: "pildora", x: S[0], y: 1060, texto: "UN VÍDEO…", icono: "play-circle", color: "#EF4444", t0: "un", t1: ["otro", -0.05], size: 38, w: 400 },
    { tipo: "pildora", x: S[0], y: 1060, texto: "OTRO VÍDEO…", icono: "play-circle", color: "#8B5CF6", t0: "otro", t1: ["y2", -0.05], size: 38, w: 460 },
    { tipo: "pildora", x: S[0], y: 1060, texto: "PEDALES QUIETOS…", icono: "pause", color: "#6B7280", t0: "y2", t1: ["veinte", -0.05], size: 38, w: 600 },
    { tipo: "pildora", x: S[0], y: 1060, texto: "…¡DESDE HACE 20 MIN!", icono: "timer", color: "#F59E0B", t0: "veinte", t1: ["te", -0.25], size: 38, w: 680 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¿TE QUEDA MUCHO?»", icono: "hourglass-medium", color: "#DB2777", t0: "te", t1: ["si", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¡SI ACABO DE EMPEZAR!»", icono: "smiley-meh", color: "#EF4444", t0: "si", t1: ["consejo", 0.1], size: 48, w: 860 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "movil3", icono: "device-mobile", color: "#EF4444", texto: "EL MÓVIL, PARA DESPUÉS", size: 52 },
      { t: "deja", icono: "bicycle", color: "#16A34A", texto: "DEJA LA BICI LIBRE", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_scroll" },

  sfx: [
    ["veinticinco", "pop-1", -13, "Nº 25"],
    ...["observen", "un", "te"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["sube", 0.2], "boing", -16, "se sube"],
    ["tres", "whoosh-1", -16, "pedaladas"],
    ["saca", "pop-2", -14, "saca el móvil"],
    ["un", "click-1", -12, "un vídeo"],
    ["otro", "click-1", -12, "otro vídeo"],
    ["y2", "click-2", -12, "reloj"],
    ["quietos", "pop-3", -15, "telarañas"],
    ["veinte", "campanilla", -15, "20 minutos"],
    ["si", "boing", -15, "¡si acabo de empezar!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["movil3", "pop-2", -14, "fila"],
    ["deja", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
