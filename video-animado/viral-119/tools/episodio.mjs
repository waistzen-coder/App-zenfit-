// Vídeo viral 119: «Expectativa vs realidad: entrenar con un amigo». Narra Rubén (voz en off, como en el 114).
// Expectativa: nos motivamos el uno al otro y chocamos los cinco / realidad: cuarenta minutos hablando y una serie.
// Expectativa: vamos los dos todos los días / realidad: «Tío, hoy no puedo», y va él solo.
// Consejo: busca a alguien con tu mismo horario y quedad a una hora fija. Sin promesas de salud.
// Todo pasa en el gimnasio: tinte dorado en las expectativas y azul oscuro en las realidades.
const RG = 3460; // Rubén
const FG = 3720; // su amigo (el flaco), de cara a Rubén
const CX = 3590;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const T = [CX, 1290, 0.95]; // los dos
const E1 = [CX, 1270, 1.05]; // se motivan y chocan los cinco
const R1 = [CX, 1270, 1.05]; // cuarenta minutos hablando
const E2 = [3000, 1290, 1.0]; // entran los dos con la bolsa
const R2 = [RG + 60, 1290, 1.12]; // el mensaje… y va solo
// curl con la derecha (como en el 116)
const ABA = { aL: 10, eL: 8, aR: 12, eR: 10 };
const ARR = { aL: 10, eL: 8, aR: 22, eR: 140 };
// chocar los cinco: el brazo derecho hacia delante y arriba, estirado (las manos se juntan entre los dos)
const CHOCA = { aL: 10, eL: 8, aR: 140, eR: 10 };
const reps = (desde, dur, paso) => Array.from({ length: Math.floor(dur / paso) }, (_, k) => [[desde, (k + 1) * paso], k % 2 ? ABA : ARR, "io"]);
// tinte dorado en las expectativas y azul oscuro en las realidades
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];

export default {
  numero: 119,
  sinMarcador: true,
  palabras: {
    entrenar: ["entrenar"], amigo: ["amigo"], e1: ["Expectativa", 2], motivamos: ["motivamos"], choca: ["choca"], r1: ["Realidad", 2],
    cuarenta: ["cuarenta"], hablando: ["hablando"], y2: ["y", 2], serie: ["serie"], e2: ["Expectativa", 3], vamos: ["vamos"], todos: ["todos"],
    r2: ["Realidad", 3], tio: ["Tío"], y3: ["y", 3], voy: ["voy"], consejo: ["Consejo"], busca: ["busca"], quedad: ["quedad"], con3: ["Con", 3],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "entrenar", "amigo", "motivamos", "choca", "cinco", "cuarenta", "minutos", "hablando", "serie", "dos",
    "todos", "dias", "tio", "puedo", "solo", "consejo", "busca", "horario", "quedad", "hora", "fija", "etiquetalo"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["con3", 0.3], CX, 1250, 0.96, "s"],
    [["con3", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["choca", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RG], [["e2", -0.01], RG], ["e2", 2800, "step"], [["r2", -0.05], 3150, "lin"], ["r2", RG, "step"], [["voy", 0], RG], [["consejo", -0.3], RG + 260, "lin"],
        ["consejo", RG, "step"]],
      sinPasos: [[["e2", -0.02], ["e2", 0.02]], [["r2", -0.02], ["r2", 0.02]], [["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, 1]],
      habla: [["r1", ["y2", -0.05]]],
      pose: [[0, "reposo"], [["e1", -0.01], "reposo"], ["e1", ABA, "step"], ...reps("e1", 5.99 - 3.48 - 0.35, 0.45), [["choca", -0.2], ABA], [["choca", 0], CHOCA, "io"],
        [["r1", -0.01], CHOCA], ["r1", "explica", "step"], [["serie", 0], "explica"], [["serie", 0.15], ARR, "io"], [["serie", 0.5], ABA, "io"],
        [["e2", -0.01], ABA], ["e2", "bolsa", "step"], [["r2", -0.01], "bolsa"], ["r2", "telefono", "step"], [["y3", 0], "telefono"], [["y3", 0.25], "reposo", "io"],
        [["consejo", -0.01], "reposo"], ["consejo", "explica", "step"], [["quedad", 0], "explica"], [["quedad", 0.2], CHOCA, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "esfuerzo"], ["choca", "orgullo"], ["r1", "sonrisa"], ["serie", "esfuerzo"], ["e2", "orgullo"], ["r2", "neutro"],
        ["tio", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["r2", 0.4, 0.7], ["y3", 0.6, 0.2], ["consejo", 0.6, 0]],
    },
    flaco: {
      x: [[0, FG], [["e2", -0.01], FG], ["e2", 2560, "step"], [["r2", -0.05], 2910, "lin"], ["consejo", FG, "step"]],
      sinPasos: [[["e2", -0.02], ["e2", 0.02]], [["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, -1], ["e2", 1], ["consejo", -1]],
      oculto: [[["r2", -0.01], ["consejo", -0.01]]],
      habla: [[["cuarenta", 0], ["y2", -0.05]]],
      pose: [[0, "reposo"], [["e1", -0.01], "reposo"], ["e1", ARR, "step"], ...reps("e1", 5.99 - 3.48 - 0.35, 0.45).map(([k, p, c]) => [k, p === ABA ? ARR : ABA, c]),
        [["choca", -0.2], ABA], [["choca", 0], CHOCA, "io"], [["r1", -0.01], CHOCA], ["r1", "manos", "step"], [["hablando", 0], "manos"],
        [["hablando", 0.2], "explica", "io"], [["e2", -0.01], "explica"], ["e2", "bolsa", "step"], [["consejo", -0.01], "bolsa"], ["consejo", "reposo", "step"],
        [["quedad", 0], "reposo"], [["quedad", 0.2], CHOCA, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "esfuerzo"], ["choca", "orgullo"], ["r1", "wow"], ["hablando", "sonrisa"], ["e2", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: "e1", t1: ["choca", 0] },
    { tipo: "prop", que: "mancuerna", quien: "flaco", t0: "e1", t1: ["choca", 0] },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: "r1", t1: ["e2", -0.01] },
    { tipo: "prop", que: "mancuerna", quien: "flaco", t0: "r1", t1: ["e2", -0.01] },
    { tipo: "icono", x: CX, y: 1110, icono: "sparkle", color: "#F59E0B", size: 110, late: true, deco: true, t0: "choca", t1: ["r1", -0.02] },
    { tipo: "icono", x: CX, y: 1120, icono: "chats-circle", color: "#E5E7EB", size: 110, tiembla: true, deco: true, t0: "hablando", t1: ["e2", -0.02] },
    { tipo: "prop", que: "bolsa", quien: "ruben", t0: "e2", t1: ["r2", -0.01] },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: "e2", t1: ["r2", -0.01] },
    { tipo: "prop", que: "movil", quien: "ruben", t0: "r2", t1: ["y3", 0.25] },
    { tipo: "comentario", x: R2[0], y: 960, t0: "tio", t1: ["y3", -0.05], cabecera: "Mensaje de tu amigo", lineas: ["«Tío, hoy", "no puedo»"], size: 54, w: 760 },
    { tipo: "pildora", x: T[0], y: 880, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["entrenar", -0.05], size: 50, w: 900 },
    { tipo: "pildora", x: T[0], y: 880, texto: "ENTRENAR CON UN AMIGO", icono: "users", color: "#1D6BFF", t0: "entrenar", t1: ["e1", -0.25], size: 50, w: 880 },
    { tipo: "pildora", x: E1[0], y: 900, texto: "NOS MOTIVAMOS…", icono: "fire", color: "#F59E0B", t0: "motivamos", t1: ["choca", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: E1[0], y: 900, texto: "¡CHOCA ESOS CINCO!", icono: "hand-palm", color: "#16A34A", t0: "choca", t1: ["r1", -0.25], size: 46, w: 720 },
    { tipo: "pildora", x: R1[0], y: 900, texto: "40 MINUTOS HABLANDO…", icono: "clock-afternoon", color: "#6B7280", t0: "cuarenta", t1: ["y2", -0.05], size: 46, w: 820 },
    { tipo: "pildora", x: R1[0], y: 900, texto: "…Y UNA SERIE", icono: "barbell", color: "#EF4444", t0: "y2", t1: ["e2", -0.25], size: 46, w: 520 },
    { tipo: "pildora", x: E2[0], y: 900, texto: "LOS DOS…", icono: "users", color: "#16A34A", t0: "vamos", t1: ["todos", -0.05], size: 50, w: 400 },
    { tipo: "pildora", x: E2[0], y: 900, texto: "…TODOS LOS DÍAS", icono: "calendar-check", color: "#16A34A", t0: "todos", t1: ["r2", -0.25], size: 50, w: 660 },
    { tipo: "pildora", x: R2[0], y: 945, texto: "…Y VOY YO SOLO", icono: "person-simple-walk", color: "#6B7280", t0: "y3", t1: ["consejo", 0.1], size: 46, w: 600 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: ["con3", 0.6], cierra: ["con3", 0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "busca", icono: "clock", color: "#1D6BFF", texto: "BUSCA TU MISMO HORARIO", size: 54 },
      { t: "quedad", icono: "calendar-check", color: "#16A34A", texto: "QUEDAD A UNA HORA FIJA", size: 54 },
    ],
  },
  cta: { t: ["con3", 0.35], siguenos: "etiquetalo", x: CX, y: 892, titulo: "¿CON QUIÉN ENTRENAS?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@mi_compi" },

  sfx: [
    ["entrenar", "pop-1", -15, "entrenar con un amigo"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["motivamos", "pop-2", -15, "nos motivamos"],
    [["choca", 0.12], "choque-manos", -12, "choca esos cinco"],
    ["cuarenta", "pop-3", -15, "cuarenta minutos"],
    ["y2", "pop-2", -15, "y una serie"],
    ["vamos", "pop-2", -15, "los dos"],
    ["todos", "campanilla", -15, "todos los días"],
    ["tio", "pop-1", -13, "el mensaje"],
    ["y3", "pop-3", -15, "voy yo solo"],
    ["consejo", "pop-1", -11, "consejo"],
    ["busca", "pop-2", -14, "fila"],
    ["quedad", "pop-2", -14, "fila"],
    [["quedad", 0.3], "choque-manos", -14, "chocan otra vez"],
    [["con3", 0.25], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
