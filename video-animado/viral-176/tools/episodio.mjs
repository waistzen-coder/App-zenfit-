// Vídeo viral 176: «Tipos de gente del gym · Nº 36: el que no se quita el cinturón ni para beber agua». Narración de
// documental. El ejemplar (Rubén, con un cinturón de pesas: «cinturon», nuevo en el motor común) se aprieta el cinturón…
// para beber en la fuente, para mirar el móvil y hasta para atarse las zapatillas. Laura, que espera para beber: «¿Vas a
// levantar algo?». «¡Voy a beber agua!» (y se lo vuelve a apretar). Consejo: el cinturón, solo para las series más
// pesadas, y entre serie y serie, quítatelo (y se lo quita). Sin promesas de salud: el consejo es solo de uso.
const SUELO = 1800;
const FX = 4100; // la fuente (la del 151)
const DX = FX - 170; // donde se pone el que bebe (de cara a la derecha, inclinado sobre la pila)
const LX = FX + 230; // Laura, esperando su turno
const PX = DX - 130; // Rubén, un paso atrás de la fuente (solo se acerca para beber)
const RX = 3620; // Rubén, en el consejo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [4000, 1420, 0.95]; // presentación: el ejemplar y la fuente
const W = [3990, 1430, 1.1]; // el ejemplar, más cerca (que se vea el cinturón)
const D = [4130, 1440, 1.0]; // la conversación en la fuente
const CX = 4000; // el consejo
const BEBE = 32; // inclinación para beber
const APRIETA = { aL: 15, eL: -72, aR: -15, eR: 72 }; // las manos en la hebilla (en el brazo L, el signo va al revés)
const ATA = { aL: -32, eL: 0, aR: 32, eR: 0 }; // las manos a las zapatillas (con el tronco inclinado, los brazos casi verticales)
// los tragos: [desde, hasta]
const TRAGOS = [[["beber2", 0.1], ["para3", -0.05]], [["beber3", 0.2], ["consejo", -0.01]]];

export default {
  numero: 176,
  sinMarcador: true,
  ropa: { ruben: { cinturon: "#7A4A24" } },
  palabras: {
    treinta: ["treinta"], no: ["no"], ni: ["ni"], observen: ["Observen"], aprieta: ["aprieta"], para2: ["para", 2], beber2: ["beber", 2],
    para3: ["para", 3], mirar: ["mirar"], y2: ["y", 2], hasta: ["hasta"], para4: ["para", 4], atarse: ["atarse"], zapatillas: ["zapatillas"],
    vas: ["Vas"], voy: ["Voy"], beber3: ["beber", 3], consejo: ["Consejo"], solo: ["solo"], y3: ["y", 3], entre: ["entre"], quitatelo: ["quítatelo"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "seis", "quita", "cinturon", "beber", "agua", "ejemplar", "aprieta", "mirar", "movil", "atarse", "zapatillas",
    "levantar", "algo", "consejo", "series", "pesadas", "quitatelo", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["vas", -0.01], W),
    ...plano("vas", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["voy", 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, PX], [["beber2", -0.3], PX], [["beber2", -0.05], DX, "lin"], [["para3", 0.05], DX], [["mirar", 0.1], PX, "lin"],
        [["beber3", -0.2], PX], [["beber3", 0.1], DX, "lin"], [["consejo", -0.01], DX], ["consejo", RX, "step"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, 1]],
      sinCinturon: [[["quitatelo", 0.3], null]],
      lean: [[0, 0], [["beber2", -0.1], 0], [["beber2", 0.12], BEBE, "io"], [["para3", -0.05], BEBE], [["mirar", 0], 0, "io"],
        [["hasta", 0.1], 0], [["atarse", 0.15], 20, "io"], [["zapatillas", 0.6], 20], [["vas", 0.15], 0, "io"], [["beber3", 0], 0], [["beber3", 0.2], BEBE, "io"], [["consejo", -0.01], BEBE], ["consejo", 0, "step"]],
      agacha: [[0, 0], [["hasta", 0.1], 0], [["atarse", 0.15], 0.95, "io"], [["zapatillas", 0.6], 0.95], [["vas", 0.15], 0, "io"]],
      temblor: [[0, 0], [["aprieta", 0.1], 0], [["aprieta", 0.2], 0.6], [["para2", -0.1], 0.6], [["para2", 0], 0],
        [["voy", 0.1], 0], [["voy", 0.2], 0.6], [["beber3", -0.05], 0.6], [["beber3", 0.05], 0]],
      habla: [[["voy", -0.05], ["beber3", 0.9]]],
      pose: [[0, "reposo"], [["aprieta", -0.15], "reposo"], [["aprieta", 0.1], APRIETA, "io"], [["para2", -0.1], APRIETA], [["para2", 0.15], "reposo", "io"],
        [["mirar", -0.15], "reposo"], [["mirar", 0.1], "telefono", "io"], [["y2", 0], "telefono"], [["y2", 0.2], "reposo", "io"],
        [["hasta", 0.1], "reposo"], [["atarse", 0.1], ATA, "io"], [["zapatillas", 0.6], ATA], [["vas", 0.1], "reposo", "io"],
        [["voy", -0.15], "reposo"], [["voy", 0.1], APRIETA, "io"], [["beber3", -0.05], APRIETA], [["beber3", 0.15], "reposo", "io"],
        [["quitatelo", -0.2], "reposo"], [["quitatelo", 0.05], APRIETA, "io"], [["quitatelo", 0.35], APRIETA], [["quitatelo", 0.6], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], ["aprieta", "esfuerzo"], ["para2", "sonrisa"], ["mirar", "neutro"], ["atarse", "esfuerzo"],
        ["vas", "neutro"], ["voy", "orgullo"], ["consejo", "neutro"], ["quitatelo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["mirar", 0.6, 0.6], ["y2", 0.6, 0], ["atarse", 0.6, 0.8], ["vas", 0.6, -0.1], ["consejo", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4800], [["atarse", 0], 4800], [["vas", -0.15], LX, "lin"], [["consejo", -0.01], LX], ["consejo", DX, "step"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, -1], ["consejo", 1]],
      oculto: [[-1, ["atarse", 0]]],
      habla: [[["vas", -0.05], ["voy", -0.2]]],
      lean: [[0, 0], [["y3", 0], 0], [["y3", 0.2], BEBE, "io"]],
      pose: [[0, "reposo"], [["vas", -0.1], "reposo"], [["vas", 0.15], "explica", "io"], [["voy", 0], "explica"], [["voy", 0.3], "cruzados", "io"],
        [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["vas", "ceja"], ["voy", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["vas", 0.6, 0.3], ["consejo", 0.6, 0.4]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "fuente", x: FX, y: SUELO, t0: -1 },
    ...TRAGOS.map(([a, b]) => ({ tipo: "prop", que: "chorro", x: FX, y: SUELO, t0: [a[0], a[1] + 0.12], t1: b })),
    { tipo: "prop", que: "chorro", x: FX, y: SUELO, t0: ["y3", 0.18], t1: 99 },
    { tipo: "prop", que: "movil", quien: "ruben", t0: ["mirar", -0.05], t1: ["y2", 0.1] },
    // se aprieta el cinturón (y otra vez para contestar); las gotas, el móvil y las zapatillas
    { tipo: "icono", x: PX - 170, y: 1470, icono: "arrows-in-line-horizontal", color: "#F97316", size: 90, tiembla: true, deco: true, t0: "aprieta", t1: ["para2", -0.05] },
    { tipo: "icono", x: FX + 190, y: 1200, icono: "drop", color: "#38BDF8", size: 80, deco: true, t0: "beber2", t1: ["para3", -0.05] },
    { tipo: "icono", x: PX - 170, y: 1250, icono: "device-mobile", color: "#1D6BFF", size: 80, deco: true, t0: "mirar", t1: ["y2", -0.05] },
    { tipo: "icono", x: PX - 170, y: 1660, icono: "sneaker-move", color: "#F97316", size: 90, tiembla: true, deco: true, t0: "atarse", t1: ["vas", -0.05] },
    { tipo: "icono", quien: "laura", dx: 170, dy: -40, icono: "question", color: "#F59E0B", size: 90, deco: true, t0: "vas", t1: ["voy", -0.05] },
    { tipo: "icono", x: PX - 170, y: 1470, icono: "arrows-in-line-horizontal", color: "#F97316", size: 90, tiembla: true, deco: true, t0: "voy", t1: ["beber3", -0.05] },
    { tipo: "icono", x: FX + 60, y: 1150, icono: "drop", color: "#38BDF8", size: 80, deco: true, t0: "beber3", t1: ["consejo", -0.05] },
    { tipo: "icono", x: RX + 150, y: 1430, icono: "check-circle", color: "#16A34A", size: 90, deco: true, t0: ["quitatelo", 0.3], t1: ["conoces", 0.1] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 36", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["no", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "NO SE QUITA EL CINTURÓN…", icono: "arrows-in-line-horizontal", color: "#F97316", t0: "no", t1: ["ni", -0.05], size: 50, w: 900 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡NI PARA BEBER AGUA!", icono: "drop", color: "#0EA5E9", t0: "ni", t1: ["observen", -0.25], size: 50, w: 820 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["aprieta", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "SE APRIETA EL CINTURÓN…", icono: "arrows-in-line-horizontal", color: "#F97316", t0: "aprieta", t1: ["para2", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…PARA BEBER AGUA…", icono: "drop", color: "#0EA5E9", t0: "para2", t1: ["para3", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…PARA MIRAR EL MÓVIL…", icono: "device-mobile", color: "#6B7280", t0: "para3", t1: ["y2", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…Y HASTA PARA…", icono: "warning", color: "#F59E0B", t0: "y2", t1: ["atarse", -0.05], size: 48, w: 580 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…¡ATARSE LAS ZAPATILLAS!", icono: "sneaker-move", color: "#F97316", t0: "atarse", t1: ["vas", -0.25], size: 46, w: 800 },
    { tipo: "pildora", x: D[0], y: 1040, texto: "«¿VAS A LEVANTAR ALGO?»", icono: "barbell", color: "#DB2777", t0: "vas", t1: ["voy", -0.05], size: 50, w: 860 },
    { tipo: "pildora", x: D[0], y: 1040, texto: "«¡VOY A BEBER AGUA!»", icono: "drop", color: "#F59E0B", t0: "voy", t1: ["consejo", 0.1], size: 50, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "solo", icono: "barbell", color: "#F97316", texto: "SOLO EN LAS SERIES PESADAS", size: 50 },
      { t: "entre", icono: "hand-palm", color: "#16A34A", texto: "ENTRE SERIES, QUÍTATELO", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_cinturon" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 36"],
    ...["observen", "vas"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["aprieta", 0.15], "click-2", -14, "aprieta el cinturón"],
    ...TRAGOS.map(([a]) => [[a[0], a[1] + 0.12], "pop-3", -17, "trago"]),
    ["mirar", "teclado-1", -20, "el móvil"],
    ["atarse", "whoosh-1", -18, "se agacha"],
    ["voy", "boing", -16, "¡voy a beber agua!"],
    [["voy", 0.2], "click-2", -15, "otra vez el cinturón"],
    ["consejo", "pop-1", -11, "consejo"],
    ["solo", "pop-2", -14, "fila"],
    ["entre", "pop-2", -14, "fila"],
    [["quitatelo", 0.3], "pop-3", -15, "se lo quita"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
