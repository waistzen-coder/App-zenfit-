// Vídeo viral 78: «Tipos de gente del gym · Nº 16: el que se pone justo delante de tu espejo». Narración de documental.
// Laura hace elevaciones frontales mirándose la técnica en el espejo; de repente, el ejemplar (el del gym) se coloca
// justo en medio, de espaldas a ella, sacando bíceps. Con todo el gimnasio libre, elige ese metro cuadrado. El espejo
// y ella se miran; nadie dice nada. Consejo: deja un metro de espacio y no tapes el espejo de quien está entrenando.
const ESP = 3300;
const BAJA = { aL: -8, eL: 0, aR: 8, eR: 0 };
const SUBE = { aL: -88, eL: 0, aR: 88, eR: 0 };
const eleva = (desde, n, cada = 0.7) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? BAJA : SUBE, "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const W = [3400, 1390, 1.0];
const L = [3560, 1400, 1.15];
const M = [3520, 1400, 1.1];
const G = [3230, 1390, 0.8];
const E = [3500, 1330, 1.25];

export default {
  numero: 78,
  sinMarcador: true,
  palabras: {
    dieciseis: ["dieciséis"], espejo1: ["espejo", 1], aqui: ["Aquí"], elevaciones: ["elevaciones"], mirandose: ["mirándose"], repente: ["repente"],
    ejemplar: ["ejemplar"], coloca: ["coloca"], medio: ["medio"], con: ["Con"], libre: ["libre"], elige: ["elige"], metro1: ["metro", 1],
    espejo2: ["espejo", 2], miran: ["miran"], nadie: ["Nadie"], consejo: ["Consejo"], deja: ["deja"], tapes: ["tapes"], conoces: ["Conoces"],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "dieciseis", "espejo", "elevaciones", "tecnica", "repente", "ejemplar", "medio", "libre", "metro", "cuadrado", "miran", "nadie", "consejo", "espacio", "tapes", "etiquetalo"],

  cam: [
    ...plano(0, ["aqui", -0.01], W, true),
    ...plano("aqui", ["repente", -0.01], L),
    ...plano("repente", ["con", -0.01], M),
    ...plano("con", ["espejo2", -0.01], G),
    ...plano("espejo2", ["consejo", -0.25], E),
    [["consejo", 0.2], 3380, 1290, 0.95, "io3"],
    [["conoces", -0.45], 3380, 1290, 0.96, "s"],
    [["conoces", -0.05], 3380, 1150, 0.97, "io3"],
    [["fin", 0.5], 3380, 1149, 0.99, "s"],
  ],
  sacudidas: [["medio", 0.05, 4]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 3750]],
      face: [[0, -1]],
      pose: [[0, BAJA], ...eleva(5.4, 3), [["repente", -0.05], BAJA], [["coloca", 0], BAJA], [["coloca", 0.2], "cruzados", "io"], [["consejo", 0.2], "cruzados"],
        [["consejo", 0.5], "reposo", "io"], [["conoces", 0], "reposo"], [["conoces", 0.2], "senala", "back"]],
      gesto: [[0, "esfuerzo"], ["coloca", "wow"], ["medio", "serio"], ["miran", "ceja"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["coloca", 0.9, 0.1], ["miran", 0.9, -0.2], ["consejo", 0.9, 0]],
    },
    gym: {
      x: [[0, 2500], [["repente", 0], 2500], [["coloca", 0.3], 3460, "io"]],
      face: [[0, 1], [["coloca", 0.35], -1], ["consejo", 1]],
      trota: [[["repente", 0], ["coloca", 0.3]]],
      pose: [[0, "reposo"], [["coloca", 0.3], "reposo"], [["coloca", 0.5], "flex", "back"], [["consejo", 0], "flex"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["coloca", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["coloca", 0.9, -0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "espejo", x: ESP, y: 1640, t0: -1, fondo: true, habla: [[40, 41]],
      mira: [[0, 1], ["coloca", 1], [["coloca", 0.4], 0], ["medio", 0.6], ["miran", 1]],
      cejas: [[0, 0], ["coloca", 0], [["coloca", 0.3], 0.8, "io"], ["miran", -0.4]],
    },
    { tipo: "prop", que: "mancuerna", quien: "laura", t0: -1 },
    { tipo: "icono", quien: "laura", dx: -150, dy: -40, icono: "eyes", color: "#1D6BFF", size: 90, t0: "mirandose", t1: ["repente", -0.05] },
    { tipo: "brillos", quien: "gym", t0: ["coloca", 0.5], t1: "con" },
    { tipo: "pildora", x: 3400, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["dieciseis", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: 3400, y: 1000, texto: "Nº 16: TAPA-ESPEJOS", icono: "eye-slash", color: "#D946EF", t0: "dieciseis", t1: ["aqui", -0.05], size: 48, w: 780 },
    { tipo: "pildora", x: 3560, y: 1030, texto: "MIRA SU TÉCNICA", icono: "eyes", color: "#22C55E", t0: "mirandose", t1: ["repente", -0.02], size: 46, w: 640 },
    { tipo: "pildora", x: 3520, y: 1030, texto: "¡JUSTO EN MEDIO!", icono: "warning", color: "#EF4444", t0: "medio", t1: ["con", -0.02], size: 46, w: 640 },
    { tipo: "pildora", x: 3230, y: 960, texto: "GIMNASIO: LIBRE", icono: "check-circle", color: "#22C55E", t0: "libre", t1: ["elige", -0.05], size: 60, w: 780 },
    { tipo: "pildora", x: 3230, y: 960, texto: "ELIGE ESTE 1 M²", icono: "target", color: "#EF4444", t0: "elige", t1: ["espejo2", -0.02], size: 60, w: 760 },
    { tipo: "pildora", x: 3500, y: 985, texto: "SILENCIO…", icono: "speaker-slash", color: "#6B7280", t0: "miran", t1: ["consejo", -0.05], size: 42, w: 460 },
  ],
  tarjeta: {
    x: 2880, y: 770, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "deja", icono: "ruler", color: "#1D6BFF", texto: "DEJA 1 METRO DE ESPACIO", size: 50 },
      { t: "tapes", icono: "eye-slash", color: "#EF4444", texto: "NO TAPES SU ESPEJO", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: 3380, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_espejo" },

  sfx: [
    ["dieciseis", "pop-1", -13, "Nº 16"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["mirandose", "pop-2", -14, "mira su técnica"],
    ["repente", "whoosh-3", -18, "corte"],
    [["coloca", 0.3], "boing", -14, "se coloca"],
    ["medio", "pop-3", -13, "justo en medio"],
    ["con", "whoosh-3", -18, "corte"],
    ["libre", "pop-2", -14, "gimnasio libre"],
    ["elige", "click-2", -13, "1 m²"],
    ["espejo2", "whoosh-3", -18, "corte"],
    ["nadie", "pop-3", -16, "silencio"],
    ["consejo", "pop-1", -11, "consejo"],
    ["deja", "pop-2", -14, "fila"],
    ["tapes", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
