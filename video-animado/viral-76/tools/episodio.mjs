// Vídeo viral 76: «Expectativa vs realidad: el propósito de Año Nuevo» (temporada). Narración en primera persona.
// Expectativa: el uno de enero me apunto al gym y voy todos los días / realidad: el día dos está lleno y no queda ni una
// máquina libre. Expectativa: en febrero sigo yendo, más motivado que nunca / realidad: en febrero… ¿dónde dejé la
// tarjeta del gym? Consejo: empieza con dos o tres días por semana y apunta cada entreno. Sin declaraciones de salud.
const W = [3100, 1390, 1.0];
const E1 = [3050, 1400, 1.15];
const R1 = [3150, 1390, 0.95];
const E2 = [3050, 1420, 1.25];
const R2 = [6100, 1400, 1.35];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
// curl de bíceps (Laura, entre la multitud del día dos)
const ABAJO = { aL: 10, eL: 14, aR: 10, eR: 14 };
const ARRIBA = { aL: 10, eL: 14, aR: 10, eR: 128 };
const curl = (desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? ABAJO : ARRIBA, "io"]);
// buscando la tarjeta: la lupa por delante
const BUSCA = { aL: 15, eL: 20, aR: 75, eR: 35 };
const multitud = [[0, "r1"], ["e2", null]];

export default {
  numero: 76,
  sinMarcador: true,
  palabras: {
    proposito1: ["propósito", 1], nuevo: ["Nuevo"], e1: ["Expectativa", 2], uno: ["uno"], enero: ["enero"], apunto: ["apunto"], gym1: ["gym", 1],
    todos: ["todos"], r1: ["Realidad", 2], dos1: ["dos", 1], lleno: ["lleno"], maquina: ["máquina"], e2: ["Expectativa", 3], febrero1: ["febrero", 1],
    sigo: ["sigo"], motivado: ["motivado"], r2: ["Realidad", 3], febrero2: ["febrero", 2], donde: ["dónde"], tarjeta: ["tarjeta"], consejo: ["Consejo"],
    dos2: ["dos", 2], apunta: ["apunta"], cual: ["Cuál"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "proposito", "nuevo", "enero", "gym", "todos", "dos", "lleno", "maquina", "libre", "febrero", "motivado", "tarjeta", "consejo", "semana", "apunta", "entreno", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], 6000, 1040, 0.9, "io3"],
    [["cual", -0.3], 6000, 1036, 0.93, "s"],
    [["cual", 0.15], 6000, 1107, 0.97, "io3"],
    [["fin", 0.5], 6000, 1106, 0.99, "s"],
  ],
  sacudidas: [["lleno", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 3000], [["e1", -0.01], 3000], ["e1", 2790, "step"], [["apunto", 0], 2790], [["gym1", 0.3], 3050, "io"], [["r2", -0.01], 3050], ["r2", 6100, "step"]],
      face: [[0, 1]],
      trota: [[["apunto", 0], ["gym1", 0.3]]],
      pose: [[0, "reposo"], [["todos", -0.05], "reposo"], [["todos", 0.15], "arriba", "back"], [["r1", -0.02], "arriba"], [["r1", 0], "reposo"],
        [["e2", -0.02], "reposo"], [["e2", 0], "flex"], [["r2", -0.02], "flex"], [["r2", 0], "reposo"], [["donde", -0.05], "reposo"], [["donde", 0.15], BUSCA, "back"],
        [["consejo", 0], BUSCA], [["consejo", 0.3], "reposo", "io"], [["cual", 0], "reposo"], [["cual", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "wow"], ["maquina", "pena"], ["e2", "orgullo"], ["r2", "cansado"], ["donde", "ceja"], ["tarjeta", "miedo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["r1", 0.4, -0.2], ["maquina", 0.9, 0.1], ["e2", 0.9, 0], ["donde", 0.6, 0.3], ["tarjeta", -0.6, 0.2], ["consejo", 0.9, 0]],
    },
    vec: { x: [[0, 2700]], face: [[0, 1]], oculto: multitud, pose: [[0, "cruzados"]], gesto: [[0, "serio"]], mira: [[0, 0.9, 0]] },
    marta: { m: 0.1, x: [[0, 2870]], face: [[0, -1]], oculto: multitud, pose: [[0, "telefono"]], gesto: [[0, "sonrisa"]], mira: [[0, 0.4, 0.6]] },
    laura: { m: 0.1, x: [[0, 3270]], face: [[0, -1]], oculto: multitud, pose: [[0, ABAJO], ...curl(7.9, 6)], gesto: [[0, "esfuerzo"]], mira: [[0, 0.4, -0.3]] },
    ruben: { m: 0.45, x: [[0, 3450]], face: [[0, -1]], oculto: multitud, pose: [[0, "bicep"]], gesto: [[0, "orgullo"]], mira: [[0, 0.9, 0]] },
    comp: { x: [[0, 3620]], face: [[0, -1]], oculto: multitud, pose: [[0, "cruzados"]], gesto: [[0, "ceja"]], mira: [[0, 0.9, 0]] },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 2000, w: 5000, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 2000, w: 5000, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.35], [["e2", -0.01], 0.35], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "mancuerna", quien: "laura", t0: -1 },
    { tipo: "prop", que: "movil", quien: "marta", t0: -1 },
    { tipo: "brillos", quien: "flaco", t0: "todos", t1: "r1" },
    { tipo: "brillos", quien: "flaco", t0: "motivado", t1: "r2" },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -40, icono: "magnifying-glass", color: "#1D6BFF", size: 90, t0: "donde", t1: ["consejo", 0.25] },
    { tipo: "icono", quien: "flaco", dx: -190, dy: -30, icono: "question", color: "#6366F1", size: 90, tiembla: true, t0: "donde", t1: ["tarjeta", -0.05] },
    { tipo: "icono", quien: "flaco", dx: -190, dy: -30, icono: "credit-card", color: "#EF4444", size: 100, tiembla: true, t0: "tarjeta", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: 3100, y: 1000, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["proposito1", -0.05], size: 48, w: 880 },
    { tipo: "pildora", x: 3100, y: 1000, texto: "PROPÓSITO DE AÑO NUEVO", icono: "confetti", color: "#D946EF", t0: "proposito1", t1: ["e1", -0.02], size: 48, w: 880 },
    { tipo: "pildora", x: 3050, y: 1030, texto: "1 DE ENERO", icono: "calendar-check", color: "#D946EF", t0: "uno", t1: ["todos", -0.05], size: 52, w: 500 },
    { tipo: "pildora", x: 3050, y: 1030, texto: "¡TODOS LOS DÍAS!", icono: "fire", color: "#D946EF", t0: "todos", t1: ["r1", -0.02], size: 46, w: 660 },
    { tipo: "pildora", x: 3150, y: 1000, texto: "DÍA 2: LLENO", icono: "users-three", color: "#EF4444", t0: "dos1", t1: ["maquina", -0.05], size: 52, w: 560 },
    { tipo: "pildora", x: 3150, y: 1000, texto: "MÁQUINAS LIBRES: 0", icono: "x-circle", color: "#EF4444", t0: "maquina", t1: ["e2", -0.02], size: 50, w: 780 },
    { tipo: "pildora", x: 3050, y: 1060, texto: "FEBRERO", icono: "calendar-check", color: "#D946EF", t0: "febrero1", t1: ["motivado", -0.05], size: 52, w: 440 },
    { tipo: "pildora", x: 3050, y: 1060, texto: "+ MOTIVADO", icono: "trend-up", color: "#D946EF", t0: "motivado", t1: ["r2", -0.02], size: 52, w: 520 },
    { tipo: "pildora", x: 6100, y: 1090, texto: "FEBRERO…", icono: "calendar-blank", color: "#6B7280", t0: "febrero2", t1: ["tarjeta", -0.05], size: 48, w: 480 },
    { tipo: "pildora", x: 6100, y: 1090, texto: "¿Y MI TARJETA?", icono: "credit-card", color: "#EF4444", t0: "tarjeta", t1: ["consejo", -0.05], size: 44, w: 580 },
  ],
  tarjeta: {
    x: 5500, y: 496, w: 1000, t0: "consejo", hasta: "cual", cierra: ["cual", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "dos2", icono: "calendar-check", color: "#1D6BFF", texto: "2-3 DÍAS POR SEMANA", size: 52 },
      { t: "apunta", icono: "check-circle", color: "#22C55E", texto: "APUNTA CADA ENTRENO", size: 50 },
    ],
  },
  cta: { t: ["cual", -0.05], siguenos: "comenta", x: 6000, y: 854, titulo: "¿CUÁL ES TU PROPÓSITO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡3 días por semana!" },

  sfx: [
    ["proposito1", "campanilla", -15, "año nuevo"],
    ["e1", "campanilla", -15, "expectativa"],
    ["uno", "pop-2", -14, "1 de enero"],
    ["todos", "pop-1", -13, "todos los días"],
    ["r1", "rebobinado", -15, "realidad"],
    ["dos1", "pop-3", -14, "día 2"],
    ["lleno", "boing", -14, "lleno"],
    ["maquina", "click-2", -13, "0 libres"],
    ["e2", "campanilla", -15, "expectativa"],
    ["febrero1", "pop-2", -14, "febrero"],
    ["motivado", "pop-1", -13, "+ motivado"],
    ["r2", "rebobinado", -15, "realidad"],
    ["donde", "pop-3", -14, "¿dónde?"],
    ["tarjeta", "boing", -13, "¿y mi tarjeta?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["dos2", "pop-2", -14, "fila días"],
    ["apunta", "pop-2", -14, "fila apunta"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
