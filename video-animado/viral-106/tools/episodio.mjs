// Vídeo viral 106: «Tipos de gente del gym · Nº 22: el que viene solo a hacerse la foto». Narración de documental.
// El ejemplar (Rubén) coge la mancuerna más pesada, saca bíceps… y saca el móvil: flash, flash, flash. «¡Espera, una
// más! ¡Que he salido con los ojos cerrados!». Cuarenta minutos en el gimnasio y ni una sola serie. Y Marta, al lado,
// lleva todo ese rato esperando la mancuerna. Consejo: fotos rápidas y deja libre el material. Sin promesas de salud.
const X = 3300; // el ejemplar
const MX = 3980; // Marta, esperando la mancuerna
const CX = 3650;
const FLEXL = { aL: 92, eL: 118, aR: 8, eR: 6 }; // saca bíceps con la mancuerna en la izquierda
const SELFIE = { aL: 92, eL: 118, aR: 118, eR: 34 }; // y el móvil en alto con la derecha
const SELFIE2 = { aL: 92, eL: 118, aR: 104, eR: 46 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [CX, 1390, 0.9];
const E = [X, 1400, 1.15];
const S = [X + 20, 1330, 1.35]; // el selfi, de cerca
const CC = [3600, 1350, 0.9];
const M = [4050, 1400, 1.15]; // Marta
const FOTOS = [["saca", 0.5], "espera", "una", ["cerrados", 0.4]];

export default {
  numero: 106,
  sinMarcador: true,
  palabras: {
    veintidos: ["veintidós"], observen: ["Observen"], coge: ["Coge"], pesada: ["pesada"], saca: ["saca"], espera: ["Espera"], una: ["una"], ojos: ["ojos"],
    cerrados: ["cerrados"], cuarenta: ["Cuarenta"], ni: ["ni"], y: ["Y", 3], lado: ["lado"], lleva: ["lleva"], esperando: ["esperando"],
    consejo: ["Consejo"], haces: ["haces"], deja: ["deja"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintidos", "foto", "ejemplar", "mancuerna", "pesada", "movil", "espera", "una", "mas", "ojos", "cerrados", "cuarenta",
    "minutos", "serie", "lado", "esperando", "consejo", "fotos", "rapidas", "libre", "material", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["espera", -0.01], E),
    ...plano("espera", ["cuarenta", -0.01], S),
    ...plano("cuarenta", ["y", -0.01], CC),
    ...plano("y", ["consejo", -0.25], M),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0], CX, 1250, 0.95, "s"],
    [["conoces", 0.4], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["ni", 0.05, 2]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, X]],
      face: [[0, 1]],
      habla: [[["espera", -0.05], ["cerrados", 0.5]]],
      pose: [[0, "reposo"], [["coge", 0], "reposo"], [["pesada", 0], "reposo"], [["pesada", 0.25], FLEXL, "back"], [["saca", 0], FLEXL],
        [["saca", 0.3], SELFIE, "io"], [["una", -0.1], SELFIE], [["una", 0.1], SELFIE2, "io"], [["ojos", 0], SELFIE2], [["ojos", 0.2], SELFIE, "io"],
        [["consejo", 0], SELFIE], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "serio"], ["observen", "orgullo"], ["espera", "sonrisa"], ["ojos", "wow"], ["cuarenta", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["coge", 0.5, 0.5], ["pesada", 0.4, -0.1], ["saca", 0.7, -0.6], ["consejo", 0.4, 0.1]],
    },
    marta: {
      m: 0.1,
      x: [[0, MX]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["consejo", 0.2], "cruzados"], [["consejo", 0.5], "reposo", "io"]],
      gesto: [[0, "neutro"], ["saca", "ceja"], ["lado", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["saca", 0.9, -0.2], ["lado", 0.9, 0.1], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "ruben", mano: "L", t0: "coge", t1: ["consejo", 0.3] },
    { tipo: "prop", que: "movil", quien: "ruben", t0: "saca", t1: ["consejo", 0.3] },
    { tipo: "brillos", quien: "ruben", t0: ["pesada", 0.2], t1: ["saca", -0.05] },
    ...FOTOS.map((t0) => ({ tipo: "flash", quien: "ruben", t0 })),
    { tipo: "pildora", x: W0[0], y: 950, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintidos", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: W0[0], y: 950, texto: "Nº 22: EL DE LA FOTO", icono: "camera", color: "#D946EF", t0: "veintidos", t1: ["observen", -0.2], size: 52, w: 820 },
    { tipo: "pildora", x: X, y: 1050, texto: "COGE LA MÁS PESADA…", icono: "barbell", color: "#6B7280", t0: "coge", t1: ["saca", -0.05], size: 42, w: 720 },
    { tipo: "pildora", x: X, y: 1050, texto: "…Y SACA EL MÓVIL", icono: "device-mobile", color: "#D946EF", t0: "saca", t1: ["espera", -0.05], size: 42, w: 600 },
    { tipo: "pildora", x: S[0] + 60, y: 1030, texto: "FOTO Nº 47…", icono: "camera", color: "#D946EF", t0: "espera", t1: ["cuarenta", -0.05], size: 40, w: 460 },
    { tipo: "pildora", x: CC[0], y: 950, texto: "40 MINUTOS EN EL GYM", icono: "timer", color: "#6B7280", t0: "cuarenta", t1: ["y", -0.05], size: 54, w: 900 },
    { tipo: "pildora", x: CC[0] + 270, y: 1080, texto: "0 SERIES", icono: "x-circle", color: "#EF4444", t0: "ni", t1: ["lleva", -0.05], size: 54, w: 440 },
    { tipo: "bocadillo", quien: "marta", cola: "der", dx: -20, t0: "lleva", t1: ["consejo", -0.1], lineas: ["¿TE QUEDA MUCHO?"], size: 48 },
    { tipo: "icono", quien: "marta", dx: 170, dy: -40, icono: "hourglass-medium", color: "#F59E0B", size: 90, deco: true, t0: "esperando", t1: ["consejo", -0.1] },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "haces", icono: "camera", color: "#1D6BFF", texto: "FOTOS, RÁPIDAS", size: 52 },
      { t: "deja", icono: "barbell", color: "#22C55E", texto: "DEJA LIBRE EL MATERIAL", size: 50 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@una_foto_mas" },

  sfx: [
    ["veintidos", "pop-1", -13, "Nº 22"],
    ...["observen", "espera", "cuarenta", "y"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["coge", "pop-2", -15, "la mancuerna"],
    [["pesada", 0.2], "pop-3", -15, "saca bíceps"],
    ...FOTOS.map((w) => [w, "camara", -9, "foto"]),
    ["ni", "boing", -15, "0 series"],
    ["lleva", "pop-3", -15, "¿te queda mucho?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["haces", "pop-2", -14, "fila"],
    ["deja", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
