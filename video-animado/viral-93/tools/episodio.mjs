// Vídeo viral 93: «POV: eres el rodillo de espuma del gym» (todos te miran, nadie te usa). Laura y Rubén lo miran… y se van.
// Uno se acerca (¡por fin!) y lo aparta con el pie porque le estorbaba; se pone a hacer curl donde estaba. Marta se sienta
// encima a mirar el móvil. Y él, esperando su momento. Consejo: si no sabes usarlo, pide que te enseñen y empieza suave.
// Rodillo que habla (objeto «rodillo»): o.y = suelo; se mueve con xk / yk / rot. Sin promesas de salud.
const R = 3600; // el rodillo, en el suelo
const PATADA = -430; // lo aparta hacia la izquierda
const RF = R + PATADA; // donde acaba
const GX = 3770; // donde se pone a hacer curl
const SENT = RF + 46 + 105; // Marta sentada en la punta derecha (la cadera va hacia atrás al agacharse), para que se vea la cara
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (base, desde, n, cada = 0.36) => Array.from({ length: n }, (_, k) => [[base, desde + k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const M = [R, 1560, 1.3];
const W = [R, 1420, 0.95];
const G = [3650, 1440, 1.05];
const O = [3380, 1440, 1.0];
const Y = [RF + 20, 1560, 1.25];
const CX = 3400; // tarjeta y llamada

export default {
  numero: 93,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], rodillo: ["rodillo"], todos: ["Todos"], miran: ["miran"], nadie: ["nadie"], usa: ["usa"], uno: ["Uno"], acerca: ["acerca"],
    por: ["Por"], me3: ["Me", 3], aparta: ["aparta"], pie: ["pie"], estorbaba: ["estorbaba"], otra: ["Otra"], sienta: ["sienta"], encima: ["encima"],
    mirar: ["mirar"], movil: ["móvil"], y: ["Y"], esperando: ["esperando"], momento: ["momento"], consejo: ["Consejo"], sabes: ["sabes"],
    pide: ["pide"], empieza: ["empieza"], lo: ["Lo"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "rodillo", "espuma", "todos", "miran", "nadie", "usa", "acerca", "fin", "aparta", "pie", "estorbaba", "sienta", "encima", "movil",
    "esperando", "momento", "consejo", "usarlo", "pide", "ensenen", "suave", "usado", "comenta"],

  cam: [
    ...plano(0, ["todos", -0.01], M, true),
    ...plano("todos", ["uno", -0.01], W),
    ["uno", G[0], G[1], G[2], "step"],
    [["aparta", 0.05], G[0], G[1], G[2] * 1.02, "s"],
    [["aparta", 0.65], 3430, 1440, 1.07, "io"],
    [["otra", -0.01], 3430, 1440, 1.09, "s"],
    ...plano("otra", ["y", -0.01], O),
    ...plano("y", ["consejo", -0.25], Y),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["lo", -0.45], CX, 1250, 0.95, "s"],
    [["lo", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["aparta", 0.05, 3]],

  actores: {
    laura: {
      x: [[0, 3250], [["nadie", 0.15], 3250], [["usa", 0.6], 2780, "io"]],
      face: [[0, 1], [["nadie", 0.05], -1]],
      pose: [[0, "reposo"], ["miran", "cruzados", "back"], [["nadie", 0], "reposo", "io"]],
      gesto: [[0, "ceja"], ["nadie", "neutro"]],
      mira: [[0, 0.5, 0.7], ["nadie", 0.6, 0]],
      oculto: [[0, "todos"], ["uno", 99]],
    },
    ruben: {
      x: [[0, 3960], [["nadie", 0.25], 3960], [["usa", 0.7], 4420, "io"]],
      face: [[0, -1], [["nadie", 0.15], 1]],
      pose: [[0, "reposo"], ["miran", "dedo", "back"], [["nadie", 0.1], "reposo", "io"]],
      gesto: [[0, "wow"], ["nadie", "neutro"]],
      mira: [[0, 0.5, 0.7], ["nadie", 0.6, 0]],
      oculto: [[0, "todos"], ["uno", 99]],
    },
    gym: {
      x: [[0, 4320], ["uno", 4320], [["acerca", 0.45], 3870, "io"], [["aparta", 0], 3870], [["pie", 0], GX, "io"]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["acerca", 0.45], "reposo"], [["acerca", 0.7], "cruzados", "io"], [["aparta", -0.1], "reposo", "io"],
        [["pie", 0], ABAJO_C], ...curl("pie", 0.25, 34)],
      gesto: [[0, "neutro"], ["acerca", "serio"], ["aparta", "serio"], ["pie", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], [["acerca", 0.5], 0.5, 0.7], ["pie", 0.6, 0]],
      oculto: [[0, "uno"]],
    },
    marta: {
      x: [[0, 2700], ["otra", 2700], [["sienta", 0.2], SENT, "io"]],
      face: [[0, 1]],
      agacha: [[0, 0], [["sienta", 0.2], 0], [["sienta", 0.5], 1, "io"]],
      pose: [[0, "reposo"], [["sienta", 0.3], "reposo"], [["sienta", 0.5], { aL: 24, eL: 30, aR: 30, eR: 36 }, "io"], [["mirar", 0], "telefono", "io"]],
      gesto: [[0, "neutro"], ["sienta", "sonrisa"], ["mirar", "neutro"]],
      mira: [[0, 0.6, 0], ["mirar", 0.4, 0.6]],
      oculto: [[0, "otra"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "rodillo", x: R, y: 1800, s: 0.75, fondo: true, t0: -1, habla: [[0, "consejo"]],
      cejas: [[0, 0], ["miran", 0.6], ["nadie", -0.8], ["acerca", 0.6], ["por", 0.9], ["aparta", -0.9], ["otra", 0.5], ["sienta", -0.6], ["esperando", -0.9], ["consejo", 0]],
      mira: [[0, 0], ["todos", -1], ["miran", 1], ["nadie", 0], ["uno", 1], ["aparta", 1], ["otra", -1], ["sienta", 0.4], ["y", 0], ["consejo", 0.3]],
      xk: [[0, 0], [["aparta", 0], 0], [["aparta", 0.5], PATADA, "o"]],
      yk: [[0, 0], [["aparta", 0], 0], [["aparta", 0.12], -34, "o"], [["aparta", 0.26], 0, "i"], [["sienta", 0.4], 0], [["sienta", 0.55], 8, "o"], [["sienta", 0.7], 4, "io"]],
      rot: [[0, 0], [["aparta", 0], 0], [["aparta", 0.15], -9, "o"], [["aparta", 0.35], 5, "io"], [["aparta", 0.55], 0, "io"]],
      temblor: [[0, 0], [["por", 0], 0], [["por", 0.05], 0.6], [["aparta", -0.05], 0.6], [["aparta", 0], 0]],
    },
    { tipo: "prop", que: "mancuerna", quien: "gym", t0: "pie" },
    { tipo: "prop", que: "movil", quien: "marta", t0: "mirar" },
    { tipo: "brillos", quien: "gym", t0: "por", t1: ["aparta", -0.05] },
    { tipo: "pildora", x: R, y: 1250, texto: "POV: ERES EL RODILLO", icono: "eye", color: "#8B5CF6", t0: -1, t1: ["todos", -0.2], size: 44, w: 680 },
    { tipo: "pildora", x: W[0], y: 1000, texto: "TODOS ME MIRAN", icono: "eyes", color: "#8B5CF6", t0: "todos", t1: ["nadie", -0.05], size: 48, w: 620 },
    { tipo: "pildora", x: W[0], y: 1000, texto: "NADIE ME USA", icono: "prohibit", color: "#EF4444", t0: "nadie", t1: ["uno", -0.2], size: 48, w: 560 },
    { tipo: "pildora", x: G[0], y: 1010, texto: "¡POR FIN!", icono: "sparkle", color: "#F59E0B", t0: "por", t1: ["aparta", -0.05], size: 52, w: 440 },
    { tipo: "pildora", x: 3540, y: 1010, texto: "¡ME APARTA!", icono: "sneaker-move", color: "#6B7280", t0: "aparta", t1: ["estorbaba", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: 3430, y: 1010, texto: "LE ESTORBABA", icono: "x-circle", color: "#EF4444", t0: "estorbaba", t1: ["otra", -0.2], size: 50, w: 580 },
    { tipo: "pildora", x: O[0], y: 1000, texto: "¿DE ASIENTO?", icono: "chair", color: "#6B7280", t0: "sienta", t1: ["mirar", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: O[0], y: 1000, texto: "A MIRAR EL MÓVIL", icono: "device-mobile", color: "#1D6BFF", t0: "mirar", t1: ["y", -0.2], size: 48, w: 680 },
    { tipo: "pildora", x: Y[0], y: 1250, texto: "ESPERANDO…", icono: "hourglass-medium", color: "#6B7280", t0: "esperando", t1: ["consejo", -0.25], size: 46, w: 480 },
  ],
  tarjeta: {
    x: CX - 500, y: 710, w: 1000, t0: "consejo", hasta: "lo", cierra: ["lo", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "sabes", icono: "question", color: "#6B7280", texto: "¿NO SABES USARLO?", size: 52 },
      { t: "pide", icono: "chalkboard-teacher", color: "#1D6BFF", texto: "PIDE QUE TE ENSEÑEN", size: 50 },
      { t: "empieza", icono: "feather", color: "#22C55E", texto: "EMPIEZA SUAVE", size: 52 },
    ],
  },
  cta: { t: ["lo", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿LO HAS USADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo solo de asiento!" },

  sfx: [
    ["pov", "pop-1", -14, "pov"],
    ...["todos", "uno", "otra", "y"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["todos", 0.05], "pop-2", -15, "todos me miran"],
    ["nadie", "pop-3", -15, "nadie me usa"],
    ["por", "campanilla", -14, "¡por fin!"],
    [["aparta", 0.02], "golpe-madera", -12, "la patada"],
    ["estorbaba", "pop-3", -15, "le estorbaba"],
    [["sienta", 0.45], "boing", -15, "se sienta"],
    ["mirar", "click-2", -14, "el móvil"],
    ["esperando", "pop-3", -16, "esperando"],
    ["consejo", "pop-1", -11, "consejo"],
    ["sabes", "pop-2", -14, "fila"],
    ["pide", "pop-2", -14, "fila"],
    ["empieza", "pop-2", -14, "fila"],
    [["lo", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
