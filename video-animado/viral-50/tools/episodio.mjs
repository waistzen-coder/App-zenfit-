// Vídeo viral 50: «Expectativa vs realidad: entrenar en casa». Narración. Expectativa: rutina completa sin
// distracciones / realidad: el sofá te llama. Expectativa: 45 minutos de entreno / realidad: 5 minutos y a mirar el
// móvil. Consejo: pon una alarma y deja el móvil en otra habitación. Sin declaraciones de salud.
const W = [6005, 1183, 1.2];
const F = [6100, 1195, 1.4];
const F2 = [6130, 1160, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const curls = (clave, desde, n, cada = 0.4) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "reposo" : "flexR", k % 2 ? "io" : "back"]);
const SOFA = 5800;

export default {
  numero: 50,
  sinMarcador: true,
  palabras: {
    casa: ["casa"], e1: ["Expectativa", 1], rutina: ["Rutina"], distracciones: ["distracciones"], r1: ["Realidad", 1], sofa: ["sofá"],
    llama: ["llama"], e2: ["Expectativa", 2], cuarenta: ["cuarenta"], r2: ["Realidad", 2], cinco2: ["cinco", 2], mirar: ["mirar"],
    consejo: ["Consejo"], alarma: ["alarma"], movil2: ["móvil", 2], habitacion: ["habitación"], te: ["Te", 2], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["entrenar", "casa", "expectativa", "rutina", "realidad", "sofa", "llama", "minutos", "entreno", "movil", "consejo", "alarma", "habitacion", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], F),
    ...plano("r1", ["e2", -0.01], W),
    ...plano("e2", ["r2", -0.01], F),
    ...plano("r2", ["consejo", -0.25], F2),
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["te", -0.3], 5990, 1036, 0.93, "s"],
    [["te", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["sofa", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150], [["llama", 0], 6150], [["llama", 0.6], 6030, "io"], [["e2", -0.02], 6030], ["e2", 6150]],
      face: [[0, -1]],
      trota: [[["llama", 0], ["llama", 0.6]]],
      pose: [[0, "reposo"], [["rutina", -0.25], "reposo"], ...curls("rutina", 0, 3), [["r1", 0], "reposo"], [["sofa", 0], "reposo"], [["sofa", 0.2], "suplica", "back"],
        [["e2", 0], "reposo"], [["cuarenta", -0.25], "reposo"], ...curls("cuarenta", 0, 3), [["r2", 0], "reposo"], [["mirar", 0], "reposo"], [["mirar", 0.2], "telefono", "back"],
        [["consejo", 0.3], "reposo", "io"], [["te", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["rutina", "esfuerzo"], ["r1", "neutro"], ["llama", "dormido"], ["e2", "orgullo"], ["cuarenta", "esfuerzo"],
        ["r2", "cansado"], ["mirar", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["sofa", -0.9, 0.2], ["e2", 0.4, 0.2], ["mirar", -0.4, 0.8], ["consejo", 0.3, 0.1]],
      lean: [[0, 0], [["sofa", 0], 0], [["sofa", 0.3], 12, "io"], [["e2", -0.02], 12], ["e2", 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "flaco", t0: "e1", t1: "r1" },
    { tipo: "prop", que: "mancuerna", quien: "flaco", t0: "e2", t1: "r2" },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "mirar", t1: "consejo" },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: "r1" },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: "r2" },
    { tipo: "icono", x: SOFA, y: 1420, icono: "couch", color: "#8B5CF6", size: 280, tiembla: true, t0: "sofa", t1: ["e2", -0.02] },
    { tipo: "corazones", quien: "flaco", t0: "llama", t1: ["e2", -0.02] },
    { tipo: "reloj", quien: "flaco", dx: -105, dy: -170, t0: "cinco2", t1: ["consejo", -0.05], desde: 0, sube: true, hasta: 300, velocidad: 600 },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA VS REALIDAD", icono: "barbell", color: "#1D6BFF", t0: -1, t1: ["e1", -0.02], size: 40 },
    { tipo: "pildora", x: 6100, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e1", t1: ["r1", -0.02], size: 52 },
    { tipo: "pildora", x: 6005, y: 860, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r1", t1: ["e2", -0.02], size: 52 },
    { tipo: "pildora", x: 6100, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e2", t1: ["cuarenta", -0.05], size: 52 },
    { tipo: "pildora", x: 6100, y: 880, texto: "OBJETIVO: 45 MIN", icono: "timer", color: "#D946EF", t0: "cuarenta", t1: ["r2", -0.02], size: 48 },
    { tipo: "pildora", x: 6130, y: 890, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r2", t1: ["consejo", -0.05], size: 50 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "alarma", icono: "alarm", color: "#F59E0B", texto: "PON UNA ALARMA", size: 56 },
      { t: "movil2", icono: "device-mobile", color: "#EF4444", texto: "MÓVIL EN OTRA HABITACIÓN", size: 48 },
    ],
  },
  cta: { t: ["te", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡lo del sofá, cada día!" },

  sfx: [
    ["e1", "campanilla", -15, "expectativa"],
    ["r1", "rebobinado", -15, "realidad"],
    ["sofa", "boing", -13, "el sofá"],
    ["llama", "whoosh-1", -17, "va al sofá"],
    ["e2", "campanilla", -15, "expectativa"],
    ["cuarenta", "pop-2", -14, "45 min"],
    ["r2", "rebobinado", -15, "realidad"],
    ["cinco2", "click-2", -12, "reloj"],
    ["mirar", "pop-3", -14, "el móvil"],
    ["consejo", "pop-1", -11, "consejo"],
    ["alarma", "pop-2", -14, "fila alarma"],
    ["movil2", "pop-2", -14, "fila móvil"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
