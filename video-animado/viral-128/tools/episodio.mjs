// Vídeo viral 128: «POV: eres la comba del gym (todos se enredan contigo)». Narra la comba (objeto nuevo del motor común:
// «combaviva», con cara, enrollada en su gancho o hecha un lío en el suelo). Lleva meses colgada, con telarañas,
// esperando a que alguien salte con ella. Por fin viene uno (Rubén): la coge, da un salto… y se enreda. «¡Que no es culpa
// mía!». La deja en el suelo hecha un lío y se va a la cinta. Consejo: ajusta la comba a tu altura y empieza con saltos
// bajitos. Sin promesas de salud.
const HX = 3300; // el gancho de la pared donde cuelga la comba
const RX = 3560; // donde salta Rubén
const COMBA = { aL: 26, eL: 22, aR: 26, eR: 22 };
const SUELO = 1800, ALTO = 1762;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const C = [HX, 1240, 1.15]; // la comba en su gancho
const W = [HX + 170, 1380, 0.95]; // llega Rubén y salta
const L = [RX - 60, 1560, 1.15]; // la comba, hecha un lío a sus pies
const D = [RX + 100, 1400, 1.0]; // la deja en el suelo y se va
const CX = RX;
const VUELTAS = [[0, 0.5], [["coge", 0.15], 0.5], ["salto", 1.5, "lin"], [["enreda", 0.1], 2.42, "o"]];

export default {
  numero: 128,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], meses: ["meses"], esperando: ["esperando"], conmigo: ["conmigo"], por: ["Por"], viene: ["viene"], coge: ["coge"], da: ["da"], salto: ["salto"], y1: ["y", 1],
    enreda: ["enreda"], que2: ["Que", 2], culpa: ["culpa"], me2: ["Me", 2], hecha: ["hecha"], y2: ["y", 2], va: ["va"], consejo: ["Consejo"],
    ajusta: ["ajusta"], empieza: ["empieza"], te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "comba", "gym", "meses", "colgada", "esperando", "salte", "conmigo", "viene", "coge", "salto", "enreda", "culpa", "suelo", "lio",
    "cinta", "consejo", "ajusta", "altura", "bajitos", "enredado", "comenta"],

  cam: [
    ...plano(0, ["por", -0.01], C, true),
    ...plano("por", ["que2", -0.01], W),
    ...plano("que2", ["me2", -0.01], L),
    ...plano("me2", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["te", 0.3], CX, 1250, 0.96, "s"],
    [["te", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["enreda", 0.05, 2], ["que2", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, 4400], [["conmigo", 0], 4400], [["viene", 0.4], RX, "lin"], [["va", 0], RX], [["va", 1.2], 4300, "lin"]],
      y: [[0, SUELO], [["salto", -0.13], SUELO], ["salto", ALTO, "o"], [["salto", 0.13], SUELO, "i"]],
      face: [[0, -1], [["va", 0], 1]],
      temblor: [[0, 0], [["enreda", 0], 0], [["enreda", 0.1], 0.4], [["que2", -0.02], 0.4], ["que2", 0]],
      pose: [[0, "reposo"], [["coge", 0], "reposo"], [["coge", 0.15], COMBA, "io"], [["que2", -0.02], COMBA], ["que2", "reposo", "step"]],
      gesto: [[0, "sonrisa"], ["coge", "orgullo"], ["enreda", "miedo"], ["que2", "pena"], ["va", "neutro"]],
      mira: [[0, 0.6, 0], ["coge", 0.5, 0.3], ["enreda", 0.2, 0.9], ["que2", 0.3, 0.9], ["va", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    // la comba en su gancho, con telarañas de tanto esperar
    {
      tipo: "combaviva", x: HX, y: 1060, t0: -1, t1: ["coge", 0.1],
      cejas: [[0, 0], ["meses", -0.7], ["viene", 0.2]],
      mira: [[0, 0], ["meses", -0.3], ["viene", 1]],
      temblor: [[0, 0], [["viene", 0], 0], [["viene", 0.05], 0.3], [["coge", 0], 0.3]],
    },
    { tipo: "telarana", x: HX - 120, y: 1130, r: 80, t0: "meses", t1: ["coge", -0.2] },
    { tipo: "telarana", x: HX + 110, y: 1340, r: 70, sx: -1, t0: "meses", t1: ["coge", -0.2] },
    // la comba en las manos de Rubén: un salto… y se enreda
    ...["detras", "delante"].map((lado) => ({ tipo: "comba", quien: "ruben", lado, fondo: lado === "detras", t0: "coge", t1: ["que2", -0.01], vueltas: VUELTAS })),
    // hecha un lío a sus pies
    {
      tipo: "combaviva", forma: "lio", x: RX - 20, y: 1800, s: 0.8, t0: ["que2", -0.01],
      cejas: [[0, 1], ["me2", -0.8], ["consejo", 0], ["te", 0.3]],
      mira: [[0, 0.6], ["me2", 0.6], ["va", 1], ["consejo", 0]],
      temblor: [[0, 0.5], [["culpa", 0.5], 0.5], [["culpa", 0.7], 0]],
    },
    { tipo: "icono", x: RX + 190, y: 1630, icono: "smiley-angry", color: "#EF4444", size: 104, deco: true, t0: "culpa", t1: ["me2", -0.05] },
    { tipo: "pildora", x: C[0], y: 980, texto: "POV: ERES LA COMBA", icono: "eye", color: "#E4572E", t0: -1, t1: ["meses", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: C[0], y: 980, texto: "MESES COLGADA…", icono: "calendar-x", color: "#6B7280", t0: "meses", t1: ["esperando", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: C[0], y: 980, texto: "ESPERANDO A ALGUIEN…", icono: "hourglass-medium", color: "#8B5CF6", t0: "esperando", t1: ["por", -0.25], size: 46, w: 760 },
    { tipo: "pildora", x: W[0], y: 980, texto: "¡POR FIN VIENE UNO!", icono: "user-plus", color: "#16A34A", t0: "por", t1: ["coge", -0.05], size: 50, w: 760 },
    { tipo: "pildora", x: W[0], y: 980, texto: "ME COGE…", icono: "hand-grabbing", color: "#1D6BFF", t0: "coge", t1: ["da", -0.05], size: 50, w: 440 },
    { tipo: "pildora", x: W[0], y: 980, texto: "UN SALTO…", icono: "arrow-fat-up", color: "#8B5CF6", t0: "da", t1: ["y1", -0.05], size: 50, w: 460 },
    { tipo: "pildora", x: W[0], y: 980, texto: "…¡Y SE ENREDA!", icono: "warning", color: "#EF4444", t0: "y1", t1: ["que2", -0.25], size: 50, w: 600 },
    { tipo: "pildora", x: D[0], y: 1020, texto: "ME DEJA EN EL SUELO…", icono: "arrow-fat-down", color: "#6B7280", t0: "me2", t1: ["hecha", -0.05], size: 50, w: 800 },
    { tipo: "pildora", x: D[0], y: 1020, texto: "…HECHA UN LÍO", icono: "smiley-sad", color: "#E4572E", t0: "hecha", t1: ["y2", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: D[0], y: 1020, texto: "…¡Y SE VA A LA CINTA!", icono: "person-simple-walk", color: "#1D6BFF", t0: "y2", t1: ["consejo", 0.1], size: 50, w: 820 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["te", 0.5], cierra: ["te", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "ajusta", icono: "ruler", color: "#1D6BFF", texto: "COMBA A TU ALTURA", size: 52 },
      { t: "empieza", icono: "sneaker-move", color: "#16A34A", texto: "SALTOS BAJITOS", size: 52 },
    ],
  },
  cta: { t: ["te", 0.1], siguenos: "comenta", x: CX, y: 872, titulo: "¿TE HAS ENREDADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡al segundo salto!" },

  sfx: [
    ["pov", "pop-1", -14, "POV"],
    ...["por", "que2", "me2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["meses", "pop-3", -16, "telarañas"],
    ["esperando", "click-2", -14, "el reloj"],
    ["viene", "pop-2", -15, "viene uno"],
    ["coge", "pop-2", -14, "me coge"],
    [["salto", -0.05], "whoosh-1", -16, "el salto"],
    [["enreda", 0.05], "golpe-madera", -14, "se enreda"],
    [["enreda", 0.25], "boing", -15, "se enreda"],
    ["culpa", "punch", -16, "¡no es culpa mía!"],
    ["hecha", "crujido", -15, "hecha un lío"],
    ["va", "whoosh-2", -17, "se va"],
    ["consejo", "pop-1", -11, "consejo"],
    ["ajusta", "pop-2", -14, "fila"],
    ["empieza", "pop-2", -14, "fila"],
    [["te", 0.1], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
