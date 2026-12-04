// Vídeo viral 82: «POV: eres la esterilla del flaco» (lleva un año enrollada). La compró en enero con mucha ilusión;
// desde entonces, enrollada en un rincón, viendo cómo él hace scroll de vídeos de abdominales. Hoy la mira, la coge…
// y solo la cambia de sitio. Consejo: déjala a la vista y empieza con cinco minutos al día. Sin promesas de salud.
// Esterilla que habla (objeto «esterilla»): o.y = suelo; se mueve con xk / yk.
const EX = 5620; // la esterilla, en su rincón
const M = [EX, 1520, 1.3];
const F = [5760, 1420, 1.0];
const M2 = [EX, 1530, 1.4];
const W = [5800, 1420, 0.95];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
// coger la esterilla con las dos manos (mirando a la izquierda) y llevarla detrás (mirando a la derecha)
const COGE = { aL: -45, eL: -10, aR: 45, eR: 10 };
const LLEVA = { aL: 40, eL: 8, aR: 10, eR: 8 };
const MOVIL = [["un2", 0], ["mirado", 0]];

export default {
  numero: 82,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], compro: ["compró"], enero: ["enero"], ilusion: ["ilusión"], desde: ["Desde"], enrollada: ["enrollada"], rincon: ["rincón"],
    un2: ["Un", 2], ano: ["año"], scroll: ["scroll"], abdominales: ["abdominales"], hoy: ["Hoy"], mirado: ["mirado"], cogido: ["cogido"],
    por: ["Por"], solo: ["Solo"], cambiado: ["cambiado"], sitio: ["sitio"], consejo: ["Consejo"], deja: ["deja"], vista: ["vista"],
    cinco: ["cinco"], te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "esterilla", "enero", "ilusion", "enrollada", "rincon", "ano", "scroll", "abdominales", "mirado", "cogido", "fin", "sitio", "consejo", "vista", "cinco", "minutos", "comenta"],

  cam: [
    ...plano(0, ["compro", -0.01], M, true),
    ...plano("compro", ["desde", -0.01], F),
    ...plano("desde", ["un2", -0.01], M2),
    ...plano("un2", ["solo", -0.01], W),
    ["solo", 5800, 1420, 0.95, "step"],
    [["sitio", 0.2], 6100, 1420, 0.98, "io"],
    [["consejo", -0.2], 6100, 1418, 1.0, "s"],
    [["consejo", 0.2], 5900, 1290, 0.95, "io3"],
    [["te", -0.3], 5900, 1286, 0.95, "s"],
    [["te", 0.15], 6000, 1260, 0.97, "io3"],
    [["fin", 0.5], 6000, 1259, 0.99, "s"],
  ],
  sacudidas: [["sitio", 0.1, 3]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 5900], [["mirado", 0.15], 5900], [["cogido", -0.05], 5750, "io"], [["solo", 0.05], 5750], [["sitio", 0], 6350, "io"]],
      face: [[0, -1], [["solo", 0], 1], [["te", 0.1], -1]],
      pose: [[0, "reposo"], ["un2", "telefono"], [["mirado", 0], "telefono"], [["mirado", 0.25], "reposo"], [["cogido", -0.05], "reposo"], [["cogido", 0.1], COGE],
        [["solo", 0], COGE], [["solo", 0.15], LLEVA], [["sitio", 0.05], LLEVA], [["sitio", 0.3], "reposo"], [["te", 0], "reposo"], [["te", 0.2], "explica", "back"]],
      gesto: [[0, "sonrisa"], ["compro", "orgullo"], ["desde", "neutro"], ["un2", "sonrisa"], ["abdominales", "wow"], ["hoy", "ceja"], ["cogido", "esfuerzo"],
        ["solo", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["un2", 0.4, 0.6], ["hoy", 0.9, 0.2], ["solo", 0.9, 0], ["consejo", 0.9, 0]],
      oculto: [[0, "compro"], ["desde", "un2"]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "esterilla", x: EX, y: 1790, s: 0.8, fondo: true, t0: -1, habla: [[0, "consejo"]],
      cejas: [[0, 0], ["compro", 0.0], ["ilusion", -0.4], ["desde", -0.8], ["un2", -0.5], ["hoy", 0.6], ["cogido", 0.9], ["solo", -0.9], ["consejo", 0]],
      mira: [[0, 0], ["un2", 1], ["hoy", 1], ["solo", 1], ["consejo", 0.3]],
      xk: [[0, 0], [["solo", 0.05], 0], [["sitio", 0], 600, "io"]],
      yk: [[0, 0], [["cogido", 0], 0], [["cogido", 0.2], -60, "o"], [["sitio", 0], -60], [["sitio", 0.15], 0, "i"]],
      rot: [[0, 0], [["cogido", 0], 0], [["cogido", 0.2], -6], [["solo", 0.05], -6], [["solo", 0.3], 8], [["sitio", 0], 8], [["sitio", 0.15], 0]],
      temblor: [[0, 0], [["cogido", 0], 0], [["cogido", 0.05], 0.6], [["por", 0.6], 0.6], [["por", 0.8], 0]],
    },
    { tipo: "oscuro", x: 2000, w: 6000, color: "#F2C230", t0: -1, nivel: [[0, 0], [["compro", -0.01], 0], ["compro", 0.16], [["desde", -0.01], 0.16], ["desde", 0]] },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "un2", t1: ["mirado", 0.2] },
    { tipo: "brillos", quien: "flaco", t0: "compro", t1: ["desde", -0.05] },
    { tipo: "pildora", x: EX, y: 1200, texto: "POV: ERES LA ESTERILLA", icono: "eye", color: "#8B5CF6", t0: -1, t1: ["compro", -0.2], size: 36, w: 680 },
    { tipo: "pildora", x: 5760, y: 1030, texto: "ENERO", icono: "calendar-blank", color: "#D946EF", t0: "enero", t1: ["ilusion", -0.05], size: 52, w: 360 },
    { tipo: "pildora", x: 5760, y: 1030, texto: "¡QUÉ ILUSIÓN!", icono: "sparkle", color: "#D946EF", t0: "ilusion", t1: ["desde", -0.2], size: 52, w: 560 },
    { tipo: "pildora", x: EX, y: 1210, texto: "ENROLLADA", icono: "pause", color: "#6B7280", t0: "enrollada", t1: ["rincon", -0.05], size: 36, w: 440 },
    { tipo: "pildora", x: EX, y: 1210, texto: "EN UN RINCÓN", icono: "pause", color: "#6B7280", t0: "rincon", t1: ["un2", -0.2], size: 36, w: 520 },
    { tipo: "pildora", x: 5800, y: 1040, texto: "365 DÍAS", icono: "calendar-blank", color: "#EF4444", t0: "ano", t1: ["scroll", -0.05], size: 50, w: 440 },
    { tipo: "pildora", x: 5800, y: 1040, texto: "SCROLL…", icono: "device-mobile", color: "#1D6BFF", t0: "scroll", t1: ["abdominales", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: 5800, y: 1040, texto: "VÍDEOS DE ABDOMINALES", icono: "play-circle", color: "#1D6BFF", t0: "abdominales", t1: ["hoy", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: 5800, y: 1040, texto: "¡ME HA MIRADO!", icono: "eye", color: "#8B5CF6", t0: "mirado", t1: ["por", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: 5800, y: 1040, texto: "¡POR FIN!", icono: "sparkle", color: "#F59E0B", t0: "por", t1: ["solo", -0.05], size: 54, w: 440 },
    { tipo: "pildora", x: 6100, y: 1040, texto: "CAMBIO DE RINCÓN", icono: "arrows-left-right", color: "#6B7280", t0: "cambiado", t1: ["consejo", -0.2], size: 50, w: 700 },
  ],
  tarjeta: {
    x: 5400, y: 770, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "vista", icono: "eye", color: "#8B5CF6", texto: "DÉJALA A LA VISTA", size: 54 },
      { t: "cinco", icono: "timer", color: "#16A34A", texto: "5 MINUTOS AL DÍA", size: 54 },
    ],
  },
  cta: { t: ["te", -0.25], siguenos: "comenta", x: 6000, y: 872, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la mía sigue enrollada!" },

  sfx: [
    ["pov", "pop-1", -14, "pov"],
    ["compro", "campanilla", -15, "enero"],
    ["ilusion", "pop-2", -14, "¡qué ilusión!"],
    ["desde", "rebobinado", -15, "desde entonces"],
    ["rincon", "pop-3", -15, "en un rincón"],
    ["un2", "whoosh-3", -18, "corte"],
    ["ano", "pop-2", -14, "365 días"],
    ["scroll", "click-2", -13, "scroll"],
    ["abdominales", "pop-1", -14, "vídeos de abdominales"],
    ["mirado", "campanilla", -15, "¡me ha mirado!"],
    [["cogido", 0.05], "whoosh-3", -15, "la coge"],
    ["por", "campanilla", -14, "¡por fin!"],
    [["sitio", 0.1], "golpe-madera", -12, "la deja"],
    ["consejo", "pop-1", -11, "consejo"],
    ["vista", "pop-2", -14, "fila vista"],
    ["cinco", "pop-2", -14, "fila cinco minutos"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
