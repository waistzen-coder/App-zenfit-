// Vídeo viral 168: «POV: eres el step del gym (todos se tropiezan contigo)». Narra el step (el «stepvivo», nuevo en el
// motor común: plataforma con su goma y su cara en el frente), que alguien ha dejado en medio del pasillo. Pasa Rubén
// mirando el móvil… ¡pum!, tropieza (y vuelve al móvil). Pasa el flaco con prisa… ¡pum!, otra vez. «¡Que no soy un
// obstáculo, soy un step!». Luego llega Laura: sube, baja, sube, baja. ¡Por fin alguien me usa! Consejo: al terminar,
// recoge el step y mira por dónde pisas. Nadie se hace daño: tropiezan y siguen. Sin promesas de salud.
const SX = 3400; // el step (de 3104 a 3696; arriba en y 1628)
const SUELO = 1800, ARRIBA = 1628;
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const A = [SX, 1690, 1.6]; // el step, de cerca
const B = [SX, 1420, 0.95]; // el pasillo: los tropiezos
const L = [SX - 80, 1300, 1.0]; // Laura en el step
const CX = SX;
// los pasos de Laura: [palabra, segundos, sube?]
const PASOS = [["sube1", 0, true], ["baja1", 0, false], ["sube2", 0, true], ["baja2", 0, false], ["por", 0, true], ["por", 0.35, false],
  ["por", 0.7, true], ["por", 1.05, false]];
const LX0 = SX - 330, LX1 = SX - 150; // Laura: delante del step / encima
// un tropiezo: llega a la esquina, se va hacia delante, pisa el step y sigue (dir: +1 hacia la derecha, -1 hacia la izquierda)
const tropiezo = (w, x0, dir) => ({
  x: [[[w, 0], x0], [[w, 0.5], x0 + dir * 260, "o"], [[w, 0.9], x0 + dir * 660, "lin"]],
  y: [[[w, 0], SUELO], [[w, 0.25], ARRIBA - 20, "o"], [[w, 0.55], ARRIBA, "i"], [[w, 0.75], ARRIBA], [[w, 0.95], SUELO, "i"]],
  lean: [[[w, 0], 0], [[w, 0.15], 38, "o"], [[w, 0.7], 38], [[w, 1.1], 0, "io"]],
});
const T1 = tropiezo("pum1", SX - 320, 1), T2 = tropiezo("pum2", SX + 320, -1);

export default {
  numero: 168,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], y1: ["y", 1], en: ["en"], pasa1: ["Pasa", 1], pum1: ["pum", 1], tropieza: ["Tropieza"], pasa2: ["Pasa", 2], pum2: ["pum", 2],
    otra1: ["Otra", 1], que: ["Que"], soy2: ["soy", 2], luego: ["Luego"], sube1: ["sube", 1], baja1: ["baja", 1], sube2: ["sube", 2],
    baja2: ["baja", 2], por: ["Por", 1], consejo: ["Consejo"], recoge: ["recoge"], mira: ["mira"], tu: ["Tú"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "step", "gym", "medio", "pasillo", "pasa", "movil", "pum", "tropieza", "prisa", "obstaculo", "luego", "sube", "baja", "fin",
    "usa", "consejo", "terminar", "recoge", "mira", "pisas", "tropezado", "comenta"],

  cam: [
    ...plano(0, ["pasa1", -0.01], A, true),
    ...plano("pasa1", ["que", -0.01], B),
    ...plano("que", ["luego", -0.01], A),
    ...plano("luego", ["consejo", -0.01], L),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", -0.45], CX, 1250, 0.95, "s"],
    [["tu", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["pum1", 0.05], 0.05, 3], [["pum2", 0.05], 0.05, 3], ["que", 0.04, 2]],

  actores: {
    ruben: {
      x: [[0, 2300], [["pasa1", 0], 2300], [["pum1", 0], SX - 320, "lin"], ...T1.x, [["pasa2", -0.1], 4500, "lin"]],
      face: [[0, 1]],
      oculto: [[["pasa2", 0], 99]],
      y: [[0, SUELO], ...T1.y],
      lean: [[0, 0], ...T1.lean],
      pose: [[0, "telefono"], [["pum1", 0], "telefono"], [["pum1", 0.12], "miedo", "o"], [["pum1", 1.0], "miedo"], [["pum1", 1.3], "telefono", "io"]],
      gesto: [[0, "neutro"], ["pum1", "wow"], [["pum1", 1.2], "neutro"]],
      mira: [[0, 0.6, 0.5], ["pum1", 0.6, 0], [["pum1", 1.2], 0.6, 0.5]],
    },
    flaco: {
      x: [[0, 4600], [["pasa2", 0], 4600], [["pum2", 0], SX + 320, "lin"], ...T2.x, [["que", -0.1], 2300, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["pasa2", 0]], [["que", 0], 99]],
      y: [[0, SUELO], ...T2.y],
      lean: [[0, 0], [["pum2", -0.01], 12], ...T2.lean.slice(1), [["que", -0.1], 12]],
      pose: [[0, "brazos"], [["pum2", 0], "brazos"], [["pum2", 0.12], "miedo", "o"], [["pum2", 1.0], "miedo"], [["pum2", 1.3], "brazos", "io"]],
      gesto: [[0, "esfuerzo"], ["pum2", "wow"], [["pum2", 1.2], "esfuerzo"]],
    },
    laura: {
      m: 0.1,
      x: [[0, 2400], [["luego", 0], 2400], [["sube1", -0.15], LX0, "lin"],
        ...PASOS.flatMap(([w, d, s]) => [[[w, d], s ? LX0 : LX1], [[w, d + 0.25], s ? LX1 : LX0, "io"]])],
      face: [[0, 1]],
      oculto: [[-1, ["luego", -0.02]]],
      sinPasos: [[["sube1", -0.1], 99]],
      y: [[0, SUELO], ...PASOS.flatMap(([w, d, s]) => s
        ? [[[w, d], SUELO], [[w, d + 0.12], ARRIBA - 28, "o"], [[w, d + 0.25], ARRIBA, "i"]]
        : [[[w, d], ARRIBA], [[w, d + 0.1], ARRIBA - 10, "o"], [[w, d + 0.25], SUELO, "i"]])],
      patas: [[0, PIE0], ...PASOS.flatMap(([w, d, s]) => [[[w, d], PIE0], [[w, d + 0.11], s ? { L: 0, R: 55, kL: 0, kR: 75 } : { L: 30, R: 0, kL: 40, kR: 0 }, "o"],
        [[w, d + 0.25], PIE0, "i"]])],
      pose: [[0, "reposo"], [["sube1", -0.1], "reposo"], [["sube1", 0.1], "brazos", "io"], [["consejo", -0.01], "brazos"], ["consejo", "reposo", "step"]],
      gesto: [[0, "sonrisa"], ["sube1", "esfuerzo"], ["por", "sonrisa"], ["consejo", "sonrisa"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el step: narra todo el rato
      tipo: "stepvivo", fondo: true, x: SX, y: SUELO, t0: -1, habla: [[0, 99]],
      cejas: [[0, 0], ["pasa1", 0.2], ["pum1", -1], ["tropieza", -0.6], ["pasa2", 0.2], ["pum2", -1], ["que", -1], ["luego", 0.2], ["sube1", 0.7],
        ["por", 1], ["consejo", 0]],
      mira: [[0, 0], ["pasa1", -1], ["pum1", 0], ["pasa2", 1], ["pum2", 0], ["que", 0], ["luego", -1], ["sube1", 0], ["consejo", 0]],
      temblor: [[0, 0], [["pum1", 0], 0], [["pum1", 0.05], 0.6], [["pum1", 0.6], 0], [["pum2", 0], 0], [["pum2", 0.05], 0.6], [["pum2", 0.6], 0],
        [["que", 0], 0], [["que", 0.05], 0.4], [["luego", -0.1], 0.4], ["luego", 0]],
    },
    { tipo: "prop", que: "movil", quien: "ruben", t0: -1, t1: 99 },
    { tipo: "gotas", quien: "flaco", t0: "pasa2", t1: ["que", -0.05] },
    { tipo: "icono", x: SX - 150, y: 1240, icono: "star-four", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "pum1", t1: ["pasa2", -0.05] },
    { tipo: "icono", x: SX + 40, y: 1200, icono: "star-four", color: "#FDE68A", size: 56, tiembla: true, deco: true, t0: "pum1", t1: ["pasa2", -0.05] },
    { tipo: "icono", x: SX + 150, y: 1240, icono: "star-four", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "pum2", t1: ["que", -0.05] },
    { tipo: "icono", x: SX - 40, y: 1200, icono: "star-four", color: "#FDE68A", size: 56, tiembla: true, deco: true, t0: "pum2", t1: ["que", -0.05] },
    { tipo: "icono", x: SX + 230, y: 1612, icono: "smiley-angry", color: "#EF4444", size: 70, tiembla: true, deco: true, t0: "que", t1: ["luego", -0.05] },
    { tipo: "icono", x: SX - 230, y: 1612, icono: "warning", color: "#F59E0B", size: 70, deco: true, t0: "que", t1: ["soy2", -0.05] },
    { tipo: "icono", x: SX - 230, y: 1612, icono: "arrows-down-up", color: "#16A34A", size: 70, deco: true, t0: "soy2", t1: ["luego", -0.05] },
    { tipo: "icono", x: SX + 300, y: 1300, icono: "sparkle", color: "#F59E0B", size: 80, deco: true, t0: "por", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: A[0], y: 1530, texto: "POV: ERES EL STEP…", icono: "eye", color: "#1D6BFF", t0: -1, t1: ["y1", -0.05], size: 34, w: 470 },
    { tipo: "pildora", x: A[0], y: 1530, texto: "…Y TE HAN DEJADO…", icono: "hand-grabbing", color: "#6B7280", t0: "y1", t1: ["en", -0.05], size: 34, w: 470 },
    { tipo: "pildora", x: A[0], y: 1530, texto: "…¡EN MEDIO DEL PASILLO!", icono: "warning", color: "#F59E0B", t0: "en", t1: ["pasa1", -0.25], size: 34, w: 570 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "PASA UNO MIRANDO EL MÓVIL…", icono: "device-mobile", color: "#6B7280", t0: "pasa1", t1: ["pum1", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "¡PUM! TROPIEZA", icono: "star-four", color: "#EF4444", t0: "pum1", t1: ["pasa2", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "PASA OTRO CON PRISA…", icono: "person-simple-run", color: "#6B7280", t0: "pasa2", t1: ["pum2", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "¡PUM! OTRA VEZ", icono: "star-four", color: "#EF4444", t0: "pum2", t1: ["que", -0.25], size: 52, w: 600 },
    { tipo: "pildora", x: A[0], y: 1530, texto: "¡NO SOY UN OBSTÁCULO…", icono: "warning", color: "#EF4444", t0: "que", t1: ["soy2", -0.05], size: 34, w: 540 },
    { tipo: "pildora", x: A[0], y: 1530, texto: "…¡SOY UN STEP!", icono: "arrows-down-up", color: "#14B8A6", t0: "soy2", t1: ["luego", -0.25], size: 34, w: 400 },
    { tipo: "pildora", x: L[0], y: 910, texto: "LUEGO LLEGA OTRA…", icono: "user", color: "#DB2777", t0: "luego", t1: ["sube1", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: L[0], y: 910, texto: "SUBE… BAJA… SUBE… BAJA", icono: "arrows-down-up", color: "#16A34A", t0: "sube1", t1: ["por", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: L[0], y: 910, texto: "¡POR FIN ALGUIEN ME USA!", icono: "sparkle", color: "#14B8A6", t0: "por", t1: ["consejo", -0.25], size: 48, w: 860 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "recoge", icono: "package", color: "#16A34A", texto: "AL TERMINAR, RECOGE EL STEP", size: 50 },
      { t: "mira", icono: "footprints", color: "#1D6BFF", texto: "MIRA POR DÓNDE PISAS", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿TE HAS TROPEZADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡tres veces esta semana!" },

  sfx: [
    ["pov", "pop-1", -14, "el step"],
    ...["pasa1", "que", "luego"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["en", "pop-3", -16, "en medio del pasillo"],
    [["pum1", 0.05], "punch", -14, "¡pum!"],
    [["pum1", 0.95], "golpe-madera", -18, "pisa el step"],
    [["pum2", 0.05], "punch", -14, "¡pum!"],
    [["pum2", 0.95], "golpe-madera", -18, "pisa el step"],
    ["que", "golpe-climax", -15, "¡que no soy un obstáculo!"],
    ...PASOS.map(([w, d]) => [[w, d + 0.25], "pop-2", -20, "paso"]),
    ["por", "campanilla", -15, "¡por fin!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["recoge", "pop-2", -14, "fila"],
    ["mira", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
