// Vídeo viral 56: «Expectativa vs realidad: los táper del domingo». Narración. Expectativa: cocinas para toda la
// semana, cinco táper perfectos / realidad: el lunes ya estás harto del arroz. Expectativa: el miércoles sigues con el
// plan / realidad: el miércoles pides comida a domicilio. Consejo: cocina dos o tres platos distintos y congela la
// mitad. Sin declaraciones de salud.
const W = [6005, 1183, 1.2];
const W2 = [5900, 1200, 1.15];
const F = [6100, 1195, 1.4];
const F2 = [6130, 1160, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const TAPER = [5560, 5665, 5770, 5875, 5980];

export default {
  numero: 56,
  sinMarcador: true,
  palabras: {
    e1: ["Expectativa", 2], cocinas: ["cocinas"], semana: ["semana"], cinco: ["Cinco"], taper2: ["táper", 2], perfectos: ["perfectos"],
    r1: ["Realidad", 2], lunes: ["lunes"], harto: ["harto"], arroz: ["arroz"], e2: ["Expectativa", 3], plan: ["plan"], r2: ["Realidad", 3],
    pides: ["pides"], domicilio: ["domicilio"], consejo: ["Consejo"], dos: ["dos"], congela: ["congela"], te: ["Te"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "taper", "domingo", "semana", "cinco", "perfectos", "lunes", "harto", "arroz", "miercoles", "plan", "domicilio", "consejo", "platos", "congela", "mitad", "comenta"],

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
  sacudidas: [["harto", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["cocinas", 0], "reposo"], [["cocinas", 0.15], "explica", "back"], [["perfectos", 0], "explica"], [["perfectos", 0.15], "flex", "back"],
        [["r1", -0.02], "flex"], [["r1", 0], "reposo"], [["harto", 0], "reposo"], [["harto", 0.15], "suplica", "back"], [["e2", -0.02], "suplica"],
        [["e2", 0], "reposo"], [["plan", -0.1], "reposo"], [["plan", 0.15], "flexR", "back"], [["r2", -0.02], "flexR"], [["r2", 0], "reposo"],
        [["pides", 0], "reposo"], [["pides", 0.15], "telefono", "back"], [["consejo", 0], "telefono"], [["consejo", 0.3], "reposo", "io"],
        [["te", 0], "reposo"], [["te", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "cansado"], ["harto", "pena"], ["e2", "orgullo"], ["r2", "neutro"], ["pides", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["e1", -0.9, 0.4], ["r1", 0.4, 0.2], ["pides", -0.4, 0.8], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    ...TAPER.map((x) => ({ tipo: "icono", x, y: 1435, icono: "bowl-food", color: "#F4F5F7", size: 96, t0: "taper2", t1: ["r1", -0.02] })),
    { tipo: "brillos", quien: "flaco", t0: "perfectos", t1: "r1" },
    { tipo: "brillos", quien: "flaco", t0: "plan", t1: "r2" },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "bowl-food", color: "#F4F5F7", size: 120, tiembla: true, t0: "arroz", t1: ["e2", -0.02] },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "pides", t1: "consejo" },
    { tipo: "icono", quien: "flaco", dx: -10, dy: -250, icono: "moped", color: "#EF4444", size: 120, t0: "domicilio", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA VS REALIDAD", icono: "bowl-food", color: "#1D6BFF", t0: -1, t1: ["e1", -0.02], size: 40 },
    { tipo: "pildora", x: 5900, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e1", t1: ["cinco", -0.05], size: 52 },
    { tipo: "pildora", x: 5900, y: 880, texto: "5 TÁPER PERFECTOS", icono: "bowl-food", color: "#D946EF", t0: "cinco", t1: ["r1", -0.02], size: 48 },
    { tipo: "pildora", x: 6100, y: 880, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r1", t1: ["harto", -0.05], size: 52 },
    { tipo: "pildora", x: 6100, y: 880, texto: "HARTO DEL ARROZ", icono: "bowl-food", color: "#EF4444", t0: "harto", t1: ["e2", -0.02], size: 48 },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e2", t1: ["plan", -0.05], size: 52 },
    { tipo: "pildora", x: 6005, y: 860, texto: "MIÉRCOLES: EL PLAN", icono: "calendar-check", color: "#D946EF", t0: "plan", t1: ["r2", -0.02], size: 46 },
    { tipo: "pildora", x: 6130, y: 890, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r2", t1: ["domicilio", -0.05], size: 50 },
    { tipo: "pildora", x: 6130, y: 890, texto: "PEDIDO EN CAMINO", icono: "moped", color: "#EF4444", t0: "domicilio", t1: ["consejo", -0.05], size: 36 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "dos", icono: "fork-knife", color: "#F59E0B", texto: "2 O 3 PLATOS DISTINTOS", size: 52 },
      { t: "congela", icono: "snowflake", color: "#3BA4F6", texto: "CONGELA LA MITAD", size: 56 },
    ],
  },
  cta: { t: ["te", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el arroz del martes!" },

  sfx: [
    ["e1", "campanilla", -15, "expectativa"],
    ["taper2", "pop-2", -14, "los táper"],
    ["r1", "rebobinado", -15, "realidad"],
    ["harto", "boing", -13, "harto"],
    ["e2", "campanilla", -15, "expectativa"],
    ["plan", "pop-2", -14, "el plan"],
    ["r2", "rebobinado", -15, "realidad"],
    ["pides", "pop-3", -14, "el móvil"],
    ["domicilio", "click-2", -12, "pedido"],
    ["consejo", "pop-1", -11, "consejo"],
    ["dos", "pop-2", -14, "fila platos"],
    ["congela", "pop-2", -14, "fila congela"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
