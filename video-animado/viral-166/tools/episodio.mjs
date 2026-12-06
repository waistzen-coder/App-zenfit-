// Vídeo viral 166: «Tipos de gente del gym · Nº 34: el que descansa diez minutos entre serie y serie». Narración de
// documental. El ejemplar (Rubén) hace su serie de curl, deja la mancuerna… y mira el móvil, charla un rato, vuelve al
// móvil, mientras el reloj de la pared (el «relojpared» del 143) va corriendo: 3, 6, ¡10 minutos! Laura, que espera la
// mancuerna: «¿Te queda mucho?». «¡Estoy descansando!». Consejo: descansa uno o dos minutos y pon un temporizador.
// Sin promesas de salud: el consejo es solo de organización.
const SUELO = 1800;
const EX = 3450; // el ejemplar
const LX = 3900; // Laura, esperando
const KX = 3150, KY = 1290; // el reloj de la pared
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [3500, 1420, 0.95]; // presentación
const W = [EX - 80, 1430, 1.05]; // la serie y el descanso
const D = [3560, 1440, 1.0]; // la conversación
const CX = 3560; // el consejo
const CURL = { aL: 10, eL: 8, aR: 62, eR: 96 }; // curl con la derecha (la de delante)
const CURLS = Array.from({ length: 8 }, (_, k) => 0.5 + 0.9 * k); // desde el principio hasta «Termina una serie»

export default {
  numero: 166,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], descansa1: ["descansa", 1], diez: ["diez"], entre: ["entre"], observen: ["Observen"], termina: ["Termina"],
    mira: ["mira"], charla: ["charla"], rato: ["rato"], vuelve: ["vuelve"], te: ["Te"], mucho: ["mucho"], estoy: ["Estoy"],
    descansando: ["descansando"], consejo: ["Consejo"], descansa2: ["descansa", 2], pon: ["pon"], conoces: ["Conoces"],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "cuatro", "descansa", "diez", "minutos", "serie", "ejemplar", "termina", "movil", "charla", "rato", "vuelve",
    "queda", "mucho", "descansando", "consejo", "dos", "temporizador", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["te", -0.01], W),
    ...plano("te", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["estoy", 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, EX]],
      face: [[0, 1]],
      // se agacha a dejar la mancuerna al terminar la serie
      lean: [[0, 0], [["termina", 0], 0], [["termina", 0.2], 40, "io"], [["termina", 0.55], 0, "io"]],
      habla: [[["charla", 0], ["rato", 0.35]], [["estoy", -0.05], ["descansando", 0.7]]],
      pose: [[0, "reposo"],
        ...CURLS.flatMap((d) => [[d, "reposo"], [d + 0.35, CURL, "io"], [d + 0.75, "reposo", "io"]]),
        [["mira", -0.1], "reposo"], [["mira", 0.15], "telefono", "io"], [["charla", -0.05], "telefono"], [["charla", 0.2], "explica", "io"],
        [["vuelve", -0.05], "explica"], [["vuelve", 0.2], "telefono", "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], [0.85, "esfuerzo"], ["termina", "cansado"], ["mira", "sonrisa"], ["charla", "sonrisa"],
        ["vuelve", "neutro"], ["mucho", "ceja"], ["estoy", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["mira", 0.6, 0.5], ["charla", 0.6, 0], ["vuelve", 0.6, 0.5], ["mucho", 0.6, 0.1]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4700], [["vuelve", 0], 4700], [["te", -0.1], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["vuelve", 0]]],
      habla: [[["te", -0.05], ["mucho", 0.6]]],
      pose: [[0, "reposo"], [["te", -0.1], "reposo"], [["te", 0.15], "explica", "io"], [["estoy", 0], "explica"], [["estoy", 0.3], "cruzados", "io"],
        [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["te", "ceja"], ["estoy", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["te", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el reloj de la pared: va corriendo mientras descansa
      tipo: "relojpared", x: KX, y: KY, r: 110, t0: -1, hora: 7, habla: [],
      minutos: [[0, 0], [["termina", 0.2], 0], [["mira", 0.4], 3, "io"], [["charla", 0.4], 6, "io"], [["vuelve", 0.4], 10, "io"], [["te", 0], 10],
        [["estoy", 0.3], 11, "io"]],
      cejas: [[0, 0], ["mira", -0.4], ["vuelve", -1], ["consejo", 0]],
      mira: [[0, 0], ["termina", 1]],
    },
    // la mancuerna: en la mano durante la serie; en el suelo, delante, mientras descansa
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: -1, t1: ["termina", 0.2] },
    { tipo: "prop", que: "mancuerna", x: EX + 110, y: SUELO - 24, t0: ["termina", 0.2], t1: 99 },
    { tipo: "prop", que: "movil", quien: "ruben", t0: ["mira", 0], t1: 99 },
    { tipo: "gotas", quien: "ruben", t0: ["termina", -0.5], t1: ["mira", -0.05] },
    { tipo: "icono", x: EX + 210, y: 1230, icono: "chat-circle-dots", color: "#1D6BFF", size: 90, tiembla: true, deco: true, t0: "charla", t1: ["vuelve", -0.05] },
    { tipo: "icono", x: EX + 240, y: 1120, icono: "chat-teardrop-dots", color: "#16A34A", size: 70, tiembla: true, deco: true, t0: "charla", t1: ["vuelve", -0.05] },
    { tipo: "icono", quien: "laura", dx: 170, dy: -40, icono: "hourglass-medium", color: "#F59E0B", size: 90, deco: true, t0: "te", t1: ["estoy", -0.05] },
    { tipo: "icono", x: EX + 30, y: 1110, icono: "armchair", color: "#8B5CF6", size: 90, deco: true, t0: "estoy", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 34", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["descansa1", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "DESCANSA 10 MINUTOS…", icono: "clock-countdown", color: "#F97316", t0: "descansa1", t1: ["entre", -0.05], size: 50, w: 840 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…ENTRE SERIE Y SERIE", icono: "barbell", color: "#EF4444", t0: "entre", t1: ["observen", -0.25], size: 50, w: 800 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["termina", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "TERMINA UNA SERIE…", icono: "barbell", color: "#16A34A", t0: "termina", t1: ["mira", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…MIRA EL MÓVIL…", icono: "device-mobile", color: "#6B7280", t0: "mira", t1: ["charla", -0.05], size: 48, w: 620 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…CHARLA UN RATO…", icono: "chat-circle-dots", color: "#1D6BFF", t0: "charla", t1: ["vuelve", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…¡Y VUELVE AL MÓVIL!", icono: "device-mobile", color: "#EF4444", t0: "vuelve", t1: ["te", -0.25], size: 48, w: 780 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¿TE QUEDA MUCHO?»", icono: "hourglass-medium", color: "#DB2777", t0: "te", t1: ["estoy", -0.05], size: 50, w: 760 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¡ESTOY DESCANSANDO!»", icono: "armchair", color: "#8B5CF6", t0: "estoy", t1: ["consejo", 0.1], size: 50, w: 860 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "descansa2", icono: "clock-countdown", color: "#16A34A", texto: "DESCANSA 1 O 2 MINUTOS", size: 50 },
      { t: "pon", icono: "timer", color: "#1D6BFF", texto: "PON UN TEMPORIZADOR", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_descanso_eterno" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 34"],
    ["diez", "campanilla", -17, "diez minutos"],
    ...["observen", "te"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["termina", 0.2], "golpe-madera", -15, "deja la mancuerna"],
    ["mira", "pop-2", -15, "el móvil"],
    ["charla", "pop-3", -16, "charla"],
    ["vuelve", "pop-2", -15, "otra vez el móvil"],
    [["vuelve", 0.4], "click-2", -16, "10 minutos en el reloj"],
    ["mucho", "pop-3", -16, "¿te queda mucho?"],
    ["estoy", "punch", -16, "¡estoy descansando!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["descansa2", "pop-2", -14, "fila"],
    ["pon", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
