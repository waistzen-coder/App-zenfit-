// Vídeo viral 151: «Tipos de gente del gym · Nº 31: el que va a la fuente cada dos minutos». Narración de documental.
// El ejemplar (Rubén) hace una repetición con la mancuerna… y se va a la fuente. Vuelve, coge la mancuerna… y otra vez
// a la fuente (y otra, a toda prisa): lleva más kilómetros que la cinta. Laura, que espera para beber: «¿Otra vez
// agua?». «¡Es que me hidrato mucho!». Consejo: tráete tu botella y bebe entre series sin moverte del sitio (él bebe de
// su botella junto a la mancuerna y Laura, por fin, bebe en la fuente). Sin promesas de salud.
// La fuente es un objeto nuevo del motor común: prop «fuente» (y «chorro», el chorrito que sale al beber).
const SUELO = 1800;
const EX = 3450; // el sitio del ejemplar (la mancuerna)
const FX = 4100; // la fuente
const DX = FX - 170; // donde se pone el que bebe (de cara a la derecha, inclinado sobre la pila)
const LX = FX + 230; // Laura, esperando su turno
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [3740, 1420, 0.95]; // presentación: la mancuerna y la fuente
const W = [3740, 1400, 0.9]; // las idas y venidas
const K = [3740, 1380, 0.85]; // más kilómetros que la cinta
const D = [4130, 1440, 1.0]; // la conversación en la fuente
const CX = 3740; // el consejo
const BEBE = 32; // inclinación para beber
// los tragos: [desde, hasta] en segundos relativos a palabras
const TRAGOS = [[["fuente2", 0.22], ["vuelve", -0.05]], [["fuente3", 0.05], ["fuente3", 0.62]], [["cinta", -0.38], ["vez2", 0.1]]];

export default {
  numero: 151,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], cada: ["cada"], observen: ["Observen"], hace: ["Hace"], repeticion: ["repetición"], y2: ["y", 2], fuente2: ["fuente", 2], vuelve: ["Vuelve"],
    coge: ["coge"], mancuerna: ["mancuerna"], y3: ["y", 3], fuente3: ["fuente", 3], lleva: ["Lleva"], cinta: ["cinta"], otra2: ["Otra", 2],
    vez2: ["vez", 2], es: ["Es"], hidrato: ["hidrato"], consejo: ["Consejo"], traete: ["tráete"], y4: ["y", 4], bebe: ["bebe"], sin: ["sin"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "fuente", "cada", "dos", "minutos", "ejemplar", "repeticion", "vuelve", "mancuerna", "otra", "kilometros", "cinta",
    "agua", "hidrato", "mucho", "consejo", "botella", "bebe", "series", "sitio", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["lleva", -0.01], W),
    ...plano("lleva", ["otra2", -0.01], K),
    ...plano("otra2", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["es", 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, EX], [["y2", 0], EX], [["fuente2", 0.2], DX, "lin"], [["vuelve", 0], DX], [["vuelve", 0.75], EX, "lin"],
        [["y3", 0], EX], [["fuente3", 0.03], DX, "lin"], [["fuente3", 0.75], DX], [["fuente3", 1.25], EX, "lin"], [["fuente3", 1.3], EX],
        [["cinta", -0.4], DX, "lin"], [["consejo", -0.01], DX], ["consejo", EX, "step"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, 1], ["vuelve", -1], ["y3", 1], [["fuente3", 0.75], -1], [["fuente3", 1.28], 1]],
      lean: [[0, 0], ...TRAGOS.flatMap(([a, b]) => [[a, 0], [[a[0], a[1] + 0.15], BEBE, "io"], [b, BEBE], [[b[0], b[1] + 0.15], 0, "io"]]),
        [["mancuerna", 0], 0], [["mancuerna", 0.05], 40, "io"], [["mancuerna", 0.45], 0, "io"]],
      habla: [[["es", -0.05], ["hidrato", 0.9]]],
      pose: [[0, "reposo"], [["hace", 0], "reposo"], [["hace", 0.35], "batido", "io"], [["repeticion", 0.2], "batido"], [["repeticion", 0.55], "reposo", "io"],
        [["es", 0], "reposo"], [["es", 0.25], "flex", "io"], [["consejo", -0.01], "flex"], ["consejo", "reposo", "step"], [["traete", 0], "reposo"],
        [["traete", 0.25], "alto", "io"], [["bebe", 0], "alto"], [["bebe", 0.25], "batido", "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], ["repeticion", "esfuerzo"], ["y2", "sonrisa"], ["vuelve", "neutro"], ["fuente3", "sonrisa"],
        ["otra2", "neutro"], ["es", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["otra2", 0.6, 0.4], ["es", 0.6, 0.3], ["consejo", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4800], [["lleva", 0.2], 4800], [["cinta", -0.3], LX, "lin"], [["consejo", -0.01], LX], ["consejo", DX, "step"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, -1], ["consejo", 1]],
      oculto: [[-1, ["lleva", 0.2]]],
      habla: [[["otra2", -0.05], ["vez2", 0.6]]],
      lean: [[0, 0], [["sin", 0], 0], [["sin", 0.2], BEBE, "io"]],
      pose: [[0, "reposo"], [["cinta", 0], "reposo"], [["cinta", 0.3], "cruzados", "io"], [["otra2", 0], "cruzados"], [["otra2", 0.2], "explica", "io"],
        [["es", 0], "explica"], [["es", 0.3], "cruzados", "io"], [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["cinta", "serio"], ["otra2", "ceja"], ["hidrato", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["cinta", 0.6, 0.5], ["consejo", 0.6, 0.4]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "fuente", x: FX, y: SUELO, t0: -1 },
    ...TRAGOS.map(([a, b]) => ({ tipo: "prop", que: "chorro", x: FX, y: SUELO, t0: [a[0], a[1] + 0.12], t1: b })),
    { tipo: "prop", que: "chorro", x: FX, y: SUELO, t0: ["sin", 0.18], t1: 99 },
    // la mancuerna: en la mano; en el suelo cada vez que se va a la fuente
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: -1, t1: ["y2", 0] },
    { tipo: "prop", que: "mancuerna", x: EX + 110, y: SUELO - 24, t0: ["y2", 0], t1: ["mancuerna", 0.05] },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: ["mancuerna", 0.05], t1: ["y3", 0] },
    { tipo: "prop", que: "mancuerna", x: EX + 110, y: SUELO - 24, t0: ["y3", 0], t1: 99 },
    // su botella, al consejo
    { tipo: "prop", que: "batido", quien: "ruben", t0: "traete", t1: 99 },
    // las gotas de cada trago y el cuentakilómetros
    ...TRAGOS.map(([a, b], k) => ({ tipo: "icono", x: k < 2 ? FX + 190 : DX - 240, y: k < 2 ? 1200 : 1300, icono: "drop", color: "#38BDF8", size: 80, deco: true, t0: [a[0], a[1] + 0.12], t1: b })),
    { tipo: "icono", x: 3230, y: 1330, icono: "speedometer", color: "#EF4444", size: 110, tiembla: true, deco: true, t0: "lleva", t1: ["otra2", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 31: EL DE LA FUENTE…", icono: "drop", color: "#0EA5E9", t0: "treinta", t1: ["cada", -0.05], size: 50, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡CADA 2 MINUTOS!", icono: "clock-countdown", color: "#EF4444", t0: "cada", t1: ["observen", -0.25], size: 50, w: 740 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["hace", -0.05], size: 52, w: 860 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "HACE UNA REPETICIÓN…", icono: "barbell", color: "#6B7280", t0: "hace", t1: ["y2", -0.05], size: 52, w: 820 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…¡Y A LA FUENTE!", icono: "drop", color: "#0EA5E9", t0: "y2", t1: ["vuelve", -0.05], size: 52, w: 660 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "VUELVE…", icono: "arrow-fat-left", color: "#6B7280", t0: "vuelve", t1: ["coge", -0.05], size: 52, w: 400 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "COGE LA MANCUERNA…", icono: "barbell", color: "#6B7280", t0: "coge", t1: ["y3", -0.05], size: 52, w: 780 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…¡Y OTRA VEZ A LA FUENTE!", icono: "drop", color: "#0EA5E9", t0: "y3", t1: ["lleva", -0.05], size: 52, w: 960 },
    { tipo: "pildora", x: K[0], y: 1010, texto: "¡MÁS KM QUE LA CINTA!", icono: "speedometer", color: "#EF4444", t0: "lleva", t1: ["otra2", -0.25], size: 56, w: 880 },
    { tipo: "pildora", x: D[0], y: 1060, texto: "«¿OTRA VEZ AGUA?»", icono: "drop", color: "#DB2777", t0: "otra2", t1: ["es", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: D[0], y: 1060, texto: "«¡ME HIDRATO MUCHO!»", icono: "drop", color: "#F59E0B", t0: "es", t1: ["consejo", 0.1], size: 50, w: 780 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "traete", icono: "drop", color: "#0EA5E9", texto: "TRÁETE TU BOTELLA", size: 54 },
      { t: "bebe", icono: "map-pin", color: "#16A34A", texto: "BEBE SIN MOVERTE", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_fuente" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 31"],
    ...["observen", "lleva", "otra2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["cada", "campanilla", -17, "cada dos minutos"],
    [["repeticion", 0.2], "pop-2", -17, "una repetición"],
    ["y2", "whoosh-1", -18, "se va"],
    ...TRAGOS.map(([a]) => [[a[0], a[1] + 0.12], "pop-3", -17, "trago"]),
    ["vuelve", "whoosh-1", -18, "vuelve"],
    [["mancuerna", 0.05], "disco-metal", -18, "coge la mancuerna"],
    ["y3", "whoosh-1", -18, "otra vez"],
    ["lleva", "rebobinado", -17, "a toda prisa"],
    ["es", "boing", -16, "¡me hidrato!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["traete", "pop-2", -14, "fila"],
    ["bebe", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
