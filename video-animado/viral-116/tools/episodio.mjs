// Vídeo viral 116: «Tipos de gente del gym · Nº 24: el que hace las repeticiones a toda velocidad». Narración de
// documental. El ejemplar coge la mancuerna y despega: curl a toda velocidad (una subida cada 0,14 s). «¡Veinte en diez
// segundos! ¡Récord!». Va tan rápido que ni se le ven los brazos. A su lado, Laura: despacio y con control (una subida
// cada 1,1 s). Consejo: no es una carrera; baja el ritmo y controla cada repetición (y el ejemplar por fin va despacio).
// Sin promesas de salud.
const X = 3600; // el ejemplar
const LX = 4060; // Laura, a su lado
const CX = 3830;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [CX, 1390, 0.9]; // los dos
const E = [X + 20, 1330, 1.05]; // el ejemplar
const S = [X + 10, 1330, 1.3]; // «¡récord!», de cerca
const D = [CX, 1360, 0.95]; // los dos: rápido contra despacio
// el curl con la derecha: abajo y arriba
const ABA = { aL: 10, eL: 8, aR: 12, eR: 10 };
const ARR = { aL: 10, eL: 8, aR: 22, eR: 140 };
// repeticiones: desde una palabra, cada «paso» segundos, durante «dur» segundos
const reps = (desde, dur, paso, abajo, arriba) =>
  Array.from({ length: Math.floor(dur / paso) }, (_, k) => [[desde, (k + 1) * paso], k % 2 ? abajo : arriba, "io"]);

export default {
  numero: 116,
  sinMarcador: true,
  palabras: {
    veinticuatro: ["veinticuatro"], observen: ["Observen"], coge: ["Coge"], y1: ["y", 1], despega: ["despega"], veinte: ["Veinte"], record: ["Récord"],
    va: ["Va"], ni: ["ni"], a3: ["A", 2], laura: ["Laura"], despacio: ["despacio"], y2: ["y", 2], control: ["control"], consejo: ["Consejo"],
    no: ["no"], baja: ["Baja"], y3: ["y", 3], controla: ["controla"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veinticuatro", "repeticiones", "velocidad", "ejemplar", "mancuerna", "despega", "veinte", "diez", "segundos", "record",
    "rapido", "brazos", "laura", "despacio", "control", "consejo", "carrera", "ritmo", "controla", "repeticion", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["veinte", -0.01], E),
    ...plano("veinte", ["va", -0.01], S),
    ...plano("va", ["a3", -0.01], E),
    ...plano("a3", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["record", 0.02, 3]],

  actores: {
    comp: {
      x: [[0, X]],
      face: [[0, 1]],
      habla: [[["veinte", -0.05], ["record", 0.5]]],
      temblor: [[0, 0], [["despega", 0], 0], [["despega", 0.1], 0.25], [["baja", -0.05], 0.25], ["baja", 0]],
      pose: [[0, "cruzados"], [["observen", 0], "cruzados"], [["observen", 0.3], "reposo", "io"], [["coge", 0], "reposo"], [["coge", 0.25], ABA, "io"],
        [["despega", 0], ABA], ...reps("despega", 19.0 - 8.55 - 0.05, 0.14, ABA, ARR), [["baja", 0], ABA, "io"],
        ...reps("baja", 2.8, 1.0, ABA, ARR)],
      gesto: [[0, "orgullo"], ["despega", "esfuerzo"], ["veinte", "sonrisa"], ["record", "orgullo"], ["va", "esfuerzo"], ["baja", "serio"], ["controla", "sonrisa"]],
      mira: [[0, 0.6, 0], ["despega", 0.6, 0.3], ["veinte", 0.4, 0], ["va", 0.6, 0.3], ["baja", 0.9, 0], ["controla", 0.6, 0.3]],
    },
    laura: {
      m: 0.1,
      x: [[0, LX]],
      face: [[0, -1]],
      pose: [[0, ABA], ...reps("veinticuatro", 23.5 - 1.97, 1.1, ABA, ARR)],
      gesto: [[0, "neutro"], ["va", "ceja"], ["laura", "sonrisa"], ["despacio", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.3], ["va", 0.9, 0], ["laura", 0.6, 0.3], ["consejo", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "comp", t0: "coge" },
    { tipo: "prop", que: "mancuerna", quien: "laura", t0: -1 },
    { tipo: "icono", x: X + 170, y: 1330, icono: "wind", color: "#93C5FD", size: 90, tiembla: true, deco: true, t0: "despega", t1: ["baja", -0.02] },
    { tipo: "icono", x: X + 200, y: 1460, icono: "wind", color: "#BFDBFE", size: 70, tiembla: true, deco: true, t0: "despega", t1: ["baja", -0.02] },
    { tipo: "brillos", quien: "comp", t0: "record", t1: ["va", -0.05] },
    { tipo: "pildora", x: W0[0], y: 960, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veinticuatro", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: W0[0], y: 960, texto: "Nº 24: A TODA VELOCIDAD", icono: "rocket-launch", color: "#EF4444", t0: "veinticuatro", t1: ["observen", -0.2], size: 52, w: 930 },
    { tipo: "pildora", x: E[0], y: 950, texto: "COGE LA MANCUERNA…", icono: "barbell", color: "#6B7280", t0: "coge", t1: ["veinte", -0.05], size: 46, w: 720 },
    { tipo: "pildora", x: E[0], y: 1085, texto: "…Y DESPEGA", icono: "rocket-launch", color: "#EF4444", t0: "y1", t1: ["veinte", -0.05], size: 46, w: 480 },
    { tipo: "pildora", x: S[0], y: 1030, texto: "«¡20 EN 10 SEGUNDOS!»", icono: "timer", color: "#F59E0B", t0: "veinte", t1: ["record", -0.05], size: 38, w: 640 },
    { tipo: "pildora", x: S[0], y: 1030, texto: "«¡RÉCORD!»", icono: "trophy", color: "#F59E0B", t0: "record", t1: ["va", -0.05], size: 38, w: 380 },
    { tipo: "pildora", x: E[0], y: 950, texto: "VA TAN RÁPIDO…", icono: "gauge", color: "#EF4444", t0: "va", t1: ["a3", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: E[0], y: 1085, texto: "…NI SE LE VEN LOS BRAZOS", icono: "eye-slash", color: "#6B7280", t0: "ni", t1: ["a3", -0.05], size: 46, w: 840 },
    { tipo: "pildora", x: D[0], y: 960, texto: "A SU LADO, LAURA:", icono: "hand-pointing", color: "#DB2777", t0: "a3", t1: ["consejo", 0.1], size: 50, w: 680 },
    { tipo: "pildora", x: D[0], y: 1100, texto: "DESPACIO… Y CON CONTROL", icono: "check-circle", color: "#16A34A", t0: "despacio", t1: ["consejo", 0.1], size: 50, w: 900 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "no", icono: "flag-checkered", color: "#EF4444", texto: "NO ES UNA CARRERA", size: 54 },
      { t: "baja", icono: "gauge", color: "#F59E0B", texto: "BAJA EL RITMO", size: 54 },
      { t: "controla", icono: "check-circle", color: "#16A34A", texto: "CONTROLA CADA REPETICIÓN", size: 50 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_turbo" },

  sfx: [
    ["veinticuatro", "pop-1", -13, "Nº 24"],
    ...["observen", "veinte", "va", "a3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["coge", "pop-2", -15, "coge la mancuerna"],
    ["despega", "whoosh-1", -13, "despega"],
    [["despega", 0.3], "whoosh-2", -16, "a toda velocidad"],
    ["veinte", "pop-3", -15, "veinte en diez"],
    ["record", "campanilla", -14, "¡récord!"],
    ["ni", "pop-2", -15, "ni se le ven"],
    ["despacio", "pop-1", -15, "despacio"],
    ["consejo", "pop-1", -11, "consejo"],
    ["no", "pop-2", -14, "fila"],
    ["baja", "pop-2", -14, "fila"],
    ["controla", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
