// Vídeo viral 61: «Expectativa vs realidad: madrugar para entrenar». Narración. Expectativa: suena la alarma a las
// seis y saltas de la cama con energía / realidad: la pospones cinco veces. Expectativa: desayunas tranquilo y a las
// seis y media ya estás entrenando / realidad: a las siete y media sigues buscando las zapatillas. Consejo: deja la
// ropa preparada la noche antes y acuéstate un poco antes. Sin declaraciones de salud.
const W = [6005, 1183, 1.2];
const W2 = [5900, 1200, 1.15];
const F = [6100, 1195, 1.4];
const F2 = [6130, 1160, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];

export default {
  numero: 61,
  sinMarcador: true,
  palabras: {
    e1: ["Expectativa", 2], suena: ["suena"], alarma: ["alarma"], saltas: ["saltas"], energia: ["energía"], r1: ["Realidad", 2], pospones: ["pospones"],
    cinco: ["cinco"], e2: ["Expectativa", 3], desayunas: ["desayunas"], seis2: ["seis", 2], entrenando: ["entrenando"], r2: ["Realidad", 3],
    siete: ["siete"], buscando: ["buscando"], zapatillas: ["zapatillas"], consejo: ["Consejo"], ropa: ["ropa"], acuestate: ["acuéstate"],
    te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "madrugar", "alarma", "seis", "energia", "pospones", "cinco", "desayunas", "entrenando", "siete", "zapatillas", "consejo", "ropa", "noche", "acuestate", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], W2),
    ...plano("r1", ["e2", -0.01], F),
    ...plano("e2", ["r2", -0.01], W),
    ...plano("r2", ["consejo", -0.25], F2),
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["te", -0.3], 5990, 1036, 0.93, "s"],
    [["te", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["cinco", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["saltas", -0.05], "reposo"], [["saltas", 0.15], "arriba", "back"], [["r1", -0.02], "arriba"], [["r1", 0], "telefono"],
        [["e2", -0.02], "telefono"], [["e2", 0], "reposo"], [["desayunas", -0.05], "reposo"], [["desayunas", 0.15], "batido", "back"],
        [["entrenando", -0.05], "batido"], [["entrenando", 0.15], "flex", "back"], [["r2", -0.02], "flex"], [["r2", 0], "reposo"],
        [["buscando", -0.05], "reposo"], [["buscando", 0.15], "manos", "back"], [["consejo", 0], "manos"], [["consejo", 0.3], "reposo", "io"],
        [["te", 0], "reposo"], [["te", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "dormido"], ["e2", "sonrisa"], ["entrenando", "orgullo"], ["r2", "cansado"], ["buscando", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["e1", 0.4, -0.4], ["r1", 0.4, 0.8], ["e2", 0.3, 0.1], ["r2", 0.4, 0.2], ["buscando", -0.9, 0.4], [["buscando", 0.5], 0.9, 0.4],
        [["buscando", 1.0], -0.9, 0.7], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 5200, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.4], [["e2", -0.01], 0.4], ["e2", 0]] },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "alarm", color: "#F59E0B", size: 120, tiembla: true, t0: "suena", t1: ["saltas", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "energia", t1: "r1" },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "r1", t1: "e2" },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "alarm", color: "#EF4444", size: 110, tiembla: true, t0: "pospones", t1: ["e2", -0.02] },
    { tipo: "zzz", quien: "flaco", dx: 110, dy: 150, t0: ["r1", 0.2], t1: ["e2", -0.02] },
    { tipo: "prop", que: "taza", quien: "flaco", t0: "desayunas", t1: "entrenando" },
    { tipo: "brillos", quien: "flaco", t0: "entrenando", t1: "r2" },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "sneaker-move", color: "#F4F5F7", size: 110, tiembla: true, t0: "zapatillas", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA VS REALIDAD", icono: "alarm", color: "#1D6BFF", t0: -1, t1: ["e1", -0.02], size: 40 },
    { tipo: "pildora", x: 5900, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e1", t1: ["alarma", -0.05], size: 52 },
    { tipo: "pildora", x: 5900, y: 880, texto: "6:00 · ¡ARRIBA!", icono: "sun-horizon", color: "#D946EF", t0: "alarma", t1: ["r1", -0.02], size: 48 },
    { tipo: "pildora", x: 6100, y: 880, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r1", t1: ["cinco", -0.05], size: 52 },
    { tipo: "pildora", x: 6100, y: 880, texto: "POSPONER ×5", icono: "alarm", color: "#EF4444", t0: "cinco", t1: ["e2", -0.02], size: 48 },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e2", t1: ["seis2", -0.05], size: 52 },
    { tipo: "pildora", x: 6005, y: 860, texto: "6:30 · ENTRENANDO", icono: "barbell", color: "#D946EF", t0: "seis2", t1: ["r2", -0.02], size: 44 },
    { tipo: "pildora", x: 6130, y: 890, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r2", t1: ["siete", -0.05], size: 50 },
    { tipo: "pildora", x: 6130, y: 890, texto: "7:30…", icono: "clock", color: "#EF4444", t0: "siete", t1: ["zapatillas", -0.05], size: 52 },
    { tipo: "pildora", x: 6130, y: 890, texto: "¿Y LAS ZAPATILLAS?", icono: "sneaker-move", color: "#EF4444", t0: "zapatillas", t1: ["consejo", -0.05], size: 36 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "ropa", icono: "t-shirt", color: "#1D6BFF", texto: "ROPA LISTA LA NOCHE ANTES", size: 48 },
      { t: "acuestate", icono: "moon-stars", color: "#6366F1", texto: "ACUÉSTATE UN POCO ANTES", size: 50 },
    ],
  },
  cta: { t: ["te", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡posponer es mi cardio!" },

  sfx: [
    ["e1", "campanilla", -15, "expectativa"],
    ["suena", "click-2", -12, "la alarma"],
    ["saltas", "pop-2", -14, "¡arriba!"],
    ["r1", "rebobinado", -15, "realidad"],
    ["pospones", "click-2", -13, "posponer"],
    ["cinco", "boing", -13, "cinco veces"],
    ["e2", "campanilla", -15, "expectativa"],
    ["desayunas", "pop-3", -15, "la taza"],
    ["entrenando", "pop-2", -14, "entrenando"],
    ["r2", "rebobinado", -15, "realidad"],
    ["siete", "click-2", -12, "7:30"],
    ["zapatillas", "boing", -14, "¿y las zapatillas?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["ropa", "pop-2", -14, "fila ropa"],
    ["acuestate", "pop-2", -14, "fila acuéstate"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
