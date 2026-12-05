// Vídeo viral 103: «POV: eres la mancuerna de 2 kg (nadie te coge… y eres la que enseña la técnica)». Habla la
// mancuerna pequeña: todos pasan de largo y van a por las de veinte. Rubén: «¿Dos kilos? ¡Eso no pesa nada!». Cinco
// minutos después, con las de veinte no le sale el movimiento (se balancea). Laura: «Primero, aprende el movimiento con
// poco peso». Y entonces… la coge a ella. Consejo: primero la técnica, luego el peso. Sin promesas de salud.
const MX = 3160;
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const SUJETA = { aL: -70, eL: -30, aR: 70, eR: 30 }; // la de 2 kg, con las dos manos delante del pecho
const CURL = 0.45; // el curl mal hecho: rápido y balanceándose
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [MX, 1600, 1.6];
const B = [MX, 1420, 0.82];
const R = [3330, 1480, 1.0];
const C = [3420, 1420, 1.0];
const L = [3110, 1460, 1.0];
const P = [3120, 1500, 1.1];
const reps = (n) => Array.from({ length: n }, (_, k) => ["cinco", 0.1 + k * CURL]);

export default {
  numero: 103,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], dos: ["dos"], todos: ["Todos"], van: ["van"], dos2: ["Dos", 2], eso: ["Eso"], nada: ["nada"], cinco: ["Cinco"], no2: ["no", 2],
    primero: ["Primero"], aprende: ["aprende"], peso: ["peso"], y2: ["Y", 2], entonces: ["entonces"], me: ["me"], coge: ["coge"], consejo: ["Consejo"],
    primero2: ["primero", 2], luego: ["luego"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "mancuerna", "dos", "kilos", "largo", "veinte", "nada", "cinco", "minutos", "movimiento", "primero", "poco", "peso", "coge",
    "consejo", "tecnica", "luego", "empezaste", "comenta"],

  cam: [
    ...plano(0, ["todos", -0.01], A, true),
    ...plano("todos", ["dos2", -0.01], B),
    ...plano("dos2", ["cinco", -0.01], R),
    ...plano("cinco", ["primero", -0.01], C),
    ...plano("primero", ["y2", -0.01], L),
    ...plano("y2", ["consejo", -0.25], P),
    [["consejo", 0.2], MX, 1290, 0.95, "io3"],
    [["tu", 0.1], MX, 1290, 0.96, "s"],
    [["tu", 0.5], MX, 1150, 0.97, "io3"],
    [["fin", 0.5], MX, 1149, 0.99, "s"],
  ],
  sacudidas: [["no2", 0.05, 2]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 3650], [["van", 0.4], 3650], [["dos2", -0.05], 3480, "io"], [["y2", 0], 3480], [["entonces", 0.3], 3330, "io"]],
      face: [[0, -1]],
      habla: [["dos2", ["nada", 0.5]]],
      pose: [[0, "reposo"], [["dos2", 0], "reposo"], [["dos2", 0.15], "senala", "back"], [["eso", 0], "senala"], [["eso", 0.2], "cruzados", "io"],
        [["cinco", -0.05], "cruzados"], [["cinco", 0.1], ABAJO_C, "io"], ...reps(8).map(([w, o], k) => [[w, o + CURL / 2], k % 2 ? ABAJO_C : ARRIBA_C, "io"]),
        [["primero", 0.1], ABAJO_C, "io"], [["primero", 0.35], "reposo", "io"], [["me", -0.1], "reposo"], [["coge", 0.2], SUJETA, "io"], [["consejo", 0], SUJETA],
        [["consejo", 0.3], "reposo", "io"]],
      gira: [[0, 0], [["cinco", 0.1], 0], ...reps(8).map(([w, o], k) => [[w, o + CURL / 2], k % 2 ? -4 : 9, "io"]), [["primero", 0.1], 0, "io"]],
      temblor: [[0, 0], [["cinco", 0.1], 0], [["cinco", 0.2], 0.5], [["primero", -0.05], 0.5], ["primero", 0]],
      gesto: [[0, "sonrisa"], ["dos2", "ceja"], ["eso", "orgullo"], ["cinco", "esfuerzo"], ["primero", "pena"], ["y2", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["dos2", 0.6, 0.6], ["eso", 0.8, 0.1], ["cinco", 0.6, -0.2], ["primero", 0.9, 0], ["y2", 0.6, 0.6], ["coge", 0.6, 0.2]],
    },
    marta: {
      m: 0.1,
      x: [[0, 2200], [["todos", 0], 2200], [["dos2", -0.4], 4400, "lin"]],
      face: [[0, 1]],
      trota: [[["todos", 0], ["dos2", -0.4]]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    comp: {
      x: [[0, 1950], [["todos", 0.3], 1950], [["dos2", -0.2], 4300, "lin"]],
      face: [[0, 1]],
      trota: [[["todos", 0.3], ["dos2", -0.2]]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 2000], [["primero", -0.6], 2000], [["primero", 0.15], 2800, "io"]],
      face: [[0, 1]],
      trota: [[["primero", -0.6], ["primero", 0.15]]],
      habla: [["primero", ["peso", 0.5]]],
      pose: [[0, "reposo"], [["primero", 0.15], "reposo"], [["primero", 0.35], "senala", "back"], [["y2", 0], "senala"], [["y2", 0.2], "reposo", "io"],
        [["coge", 0], "reposo"], [["coge", 0.2], "arriba", "back"], [["consejo", 0], "arriba"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["primero", "serio"], ["aprende", "sonrisa"], ["coge", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["primero", 0.9, 0.4], ["y2", 0.9, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: "van", t1: ["primero", 0.4] },
    {
      tipo: "mancuernavivo", x: MX, y: 1800, s: 0.45, kg: "2 KG", kgColor: "#FFFFFF", disco: "#DB2777", discoBorde: "#9D174D", discoAtras: "#BE185D",
      discoAtrasBorde: "#831843", t0: -1,
      habla: [[0, ["dos2", -0.05]], ["cinco", ["primero", -0.05]], ["y2", "fin"]],
      mira: [[0, 0], ["todos", -1], [["todos", 0.8], 0], ["van", 1], ["primero", -1], ["y2", 1], ["coge", 0], ["consejo", 0]],
      cejas: [[0, 0], ["todos", -0.6], ["van", -1], ["eso", -1], ["cinco", 0.3], ["primero", 0], ["coge", 0]],
      yk: [[0, 0], [["coge", 0], 0], [["coge", 0.3], -330, "io"], [["consejo", -0.05], -330], [["consejo", 0.3], 0, "io"]],
      xk: [[0, 0], [["coge", 0], 0], [["coge", 0.3], 50, "io"], [["consejo", -0.05], 50], [["consejo", 0.3], 0, "io"]],
      temblor: [[0, 0], [["eso", 0], 0], [["eso", 0.1], 0.3], [["cinco", -0.05], 0.3], ["cinco", 0]],
    },
    { tipo: "brillos", x: MX + 50, y: 1450, t0: "coge", t1: "consejo" },
    { tipo: "pildora", x: MX, y: 1370, texto: "POV: LA DE 2 KG", icono: "barbell", color: "#DB2777", t0: -1, t1: ["todos", -0.02], size: 30, w: 440 },
    { tipo: "pildora", x: MX, y: 1010, texto: "TODOS PASAN DE LARGO", icono: "person-simple-walk", color: "#6B7280", t0: "todos", t1: ["van", -0.05], size: 57, w: 1000 },
    { tipo: "pildora", x: MX, y: 1010, texto: "A POR LAS DE 20 KG", icono: "barbell", color: "#1D6BFF", t0: "van", t1: ["dos2", -0.05], size: 57, w: 880 },
    { tipo: "pildora", x: R[0], y: 1060, texto: "¡ESO NO PESA NADA!", icono: "feather", color: "#F59E0B", t0: "eso", t1: ["cinco", -0.05], size: 48, w: 780 },
    { tipo: "pildora", x: C[0], y: 1050, texto: "5 MINUTOS DESPUÉS…", icono: "clock-countdown", color: "#6B7280", t0: "cinco", t1: ["no2", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: C[0], y: 1050, texto: "NO LE SALE EL MOVIMIENTO", icono: "x-circle", color: "#EF4444", t0: "no2", t1: ["primero", -0.05], size: 46, w: 880 },
    { tipo: "pildora", x: L[0], y: 1050, texto: "PRIMERO, EL MOVIMIENTO", icono: "lightbulb", color: "#16A34A", t0: "primero", t1: ["y2", -0.05], size: 48, w: 840 },
    { tipo: "pildora", x: P[0], y: 1110, texto: "¡ME COGE A MÍ!", icono: "sparkle", color: "#DB2777", t0: "me", t1: ["consejo", 0.05], size: 44, w: 580 },
  ],
  tarjeta: {
    x: MX - 500, y: 790, w: 1000, t0: "consejo", hasta: ["tu", 0.45], cierra: ["tu", 0.1], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "primero2", icono: "check-circle", color: "#16A34A", texto: "PRIMERO, LA TÉCNICA", size: 54 },
      { t: "luego", icono: "barbell", color: "#1D6BFF", texto: "LUEGO, EL PESO", size: 54 },
    ],
  },
  cta: { t: ["tu", 0.2], siguenos: "comenta", x: MX, y: 872, titulo: "¿EMPEZASTE CON POCO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡con la de 2 kg!" },

  sfx: [
    ["dos", "pop-2", -14, "2 kg"],
    ...["todos", "dos2", "cinco", "primero", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["van", "pop-1", -15, "a por las de 20"],
    ["eso", "boing", -15, "eso no pesa nada"],
    [["cinco", 0.3], "pop-3", -15, "5 minutos después"],
    ["no2", "crujido", -15, "no le sale"],
    ["aprende", "pop-2", -15, "aprende el movimiento"],
    ["coge", "campanilla", -14, "me coge a mí"],
    ["consejo", "pop-1", -11, "consejo"],
    ["primero2", "pop-2", -14, "fila"],
    ["luego", "pop-2", -14, "fila"],
    [["tu", 0.15], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
