// Vídeo viral 186: «Tipos de gente del gym · Nº 38: el que entrena con capucha y no habla con nadie». Narración de documental.
// El ejemplar (Rubén, con sudadera, capucha y cascos) hace curl en la polea con cara de pocos amigos. Nadie se atreve a
// pedirle la máquina (Laura mira de lejos, con miedo). Laura: «Perdona… ¿te queda mucho?». Él: «¡Una serie! ¿Quieres
// turnarte conmigo?». Se quita la capucha («capucha», nueva en el motor común: se le cae hacia atrás)… y es el más majo
// del gym. Consejo: si quieres una máquina, pregunta; y si llevas cascos, quítate uno para contestar. Sin promesas de salud.
const PX = 3800; // la polea (y el ejemplar, delante, de cara a la derecha)
const LX = PX + 330; // Laura, cuando se acerca
const LX0 = PX + 600; // Laura, mirando de lejos
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [PX + 40, 1350, 1.1]; // presentación
const W = [PX + 20, 1320, 1.3]; // el ejemplar, de cerca
const D = [PX + 260, 1370, 1.02]; // con Laura
const F = [PX + 160, 1340, 1.2]; // se quita la capucha
const CX = PX + 170; // el consejo
// curl en la polea
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (w, d0, n, cada = 0.65) => Array.from({ length: n }, (_, k) => [[w, +(d0 + k * cada).toFixed(2)], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const QUITA = { aL: 150, eL: 75, aR: 150, eR: 75 }; // las manos detrás de la cabeza (se baja la capucha)

export default {
  numero: 186,
  sinMarcador: true,
  ropa: { ruben: { ropa: "#6B7280", mangaLarga: true, sinMangas: false, capucha: "#6B7280", cascos: "#E11D48", peinado: "corto" } },
  palabras: {
    treinta: ["treinta"], el1: ["el", 1], y2: ["y", 2], observen: ["Observen"], capucha2: ["Capucha", 2], cascos1: ["cascos", 1], y3: ["y", 3],
    nadie2: ["Nadie", 2], perdona: ["Perdona"], mucho: ["mucho"], una1: ["Una", 1], quieres1: ["Quieres", 1], conmigo: ["conmigo"],
    se2: ["Se", 2], quita: ["quita"], capucha3: ["capucha", 3], y4: ["y", 4], majo: ["majo"], consejo: ["Consejo"], pregunta: ["pregunta"],
    llevas: ["llevas"], quitate: ["quítate"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "ocho", "capucha", "nadie", "ejemplar", "cascos", "amigos", "atreve", "maquina", "perdona", "mucho", "serie",
    "turnarte", "conmigo", "quita", "majo", "consejo", "pregunta", "quitate", "contestar", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["nadie2", -0.01], W),
    ...plano("nadie2", ["se2", -0.01], D),
    ...plano("se2", ["consejo", -0.01], F),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["una1", 0.05], 0.04, 2]],

  actores: {
    ruben: {
      x: [[0, PX]],
      face: [[0, 1]],
      pose: [[0, ABAJO_C], ...curl(0, 0.3, 19), [["perdona", 0], ABAJO_C], [["perdona", 0.2], "reposo", "io"], [["una1", -0.1], "reposo"],
        [["una1", 0.15], "explica", "io"], [["conmigo", 0.5], "explica"], [["se2", 0], "reposo", "io"], [["quita", 0], QUITA, "io"],
        [["capucha3", 0.4], QUITA], [["y4", 0.1], "reposo", "io"], [["majo", -0.1], "reposo"], [["majo", 0.15], "flex", "io"],
        [["consejo", -0.01], "flex"], ["consejo", "reposo", "step"], ...curl("consejo", 0.3, 8)],
      gesto: [[0, "serio"], ["perdona", "serio"], ["una1", "sonrisa"], ["quita", "neutro"], ["y4", "sonrisa"], ["consejo", "neutro"],
        ["conoces", "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["capucha2", 0.6, 0.35], ["perdona", 0.6, 0], ["consejo", 0.6, 0.2]],
      habla: [[["una1", -0.05], ["conmigo", 0.6]]],
      capucha: [[0, 1], [["quita", 0.1], 1], [["capucha3", 0.3], 0, "io"]],
    },
    laura: {
      x: [[0, LX0], [["perdona", -0.7], LX0], [["perdona", 0], LX, "io"]],
      face: [[0, -1]],
      oculto: [[-1, ["nadie2", -0.02]]],
      habla: [[["perdona", -0.05], ["mucho", 0.5]]],
      pose: [[0, "miedo"], [["perdona", -0.7], "miedo"], [["perdona", -0.2], "reposo", "io"], [["perdona", 0.1], "explica", "io"],
        [["mucho", 0.5], "explica"], [["una1", 0.1], "reposo", "io"], [["majo", -0.1], "reposo"], [["majo", 0.15], "explica", "io"],
        [["consejo", -0.01], "explica"], ["consejo", "reposo", "step"]],
      gesto: [[0, "miedo"], ["perdona", "pena"], ["una1", "wow"], ["y4", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["consejo", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "polea", x: PX, t0: -1 },
    { tipo: "gotas", quien: "laura", t0: ["nadie2", 0.2], t1: ["perdona", -0.1] },
    { tipo: "corazones", quien: "laura", t0: ["majo", 0], t1: ["consejo", -0.05] },
    { tipo: "icono", x: PX - 200, y: 1180, icono: "hoodie", color: "#9CA3AF", size: 90, deco: true, t0: "capucha2", t1: ["cascos1", -0.05] },
    { tipo: "icono", x: PX - 200, y: 1180, icono: "headphones", color: "#E11D48", size: 90, deco: true, t0: "cascos1", t1: ["y3", -0.05] },
    { tipo: "icono", x: PX - 200, y: 1180, icono: "smiley-meh", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "y3", t1: ["nadie2", -0.05] },
    { tipo: "pildora", x: T[0], y: 1010, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 46, w: 780 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "Nº 38", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["el1", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "ENTRENA CON CAPUCHA…", icono: "hoodie", color: "#4B5563", t0: "el1", t1: ["y2", -0.05], size: 46, w: 820 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "…Y NO HABLA CON NADIE", icono: "chat-circle-slash", color: "#EF4444", t0: "y2", t1: ["observen", -0.25], size: 43, w: 800 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["capucha2", -0.05], size: 40, w: 700 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "CAPUCHA…", icono: "hoodie", color: "#4B5563", t0: "capucha2", t1: ["cascos1", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…CASCOS…", icono: "headphones", color: "#E11D48", t0: "cascos1", t1: ["y3", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…CARA DE POCOS AMIGOS", icono: "smiley-meh", color: "#F59E0B", t0: "y3", t1: ["nadie2", -0.25], size: 36, w: 660 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "NADIE SE ATREVE…", icono: "warning", color: "#F59E0B", t0: "nadie2", t1: ["perdona", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "«¿TE QUEDA MUCHO?»", icono: "question", color: "#DB2777", t0: "perdona", t1: ["una1", -0.05], size: 50, w: 780 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "«¡UNA SERIE!»", icono: "smiley", color: "#16A34A", t0: "una1", t1: ["quieres1", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "«¿TE TURNAS CONMIGO?»", icono: "handshake", color: "#16A34A", t0: "quieres1", t1: ["se2", -0.25], size: 50, w: 880 },
    { tipo: "pildora", x: F[0], y: 1050, texto: "SE QUITA LA CAPUCHA…", icono: "hoodie", color: "#4B5563", t0: "se2", t1: ["y4", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: F[0], y: 1050, texto: "…¡Y ES EL MÁS MAJO!", icono: "heart", color: "#DB2777", t0: "y4", t1: ["consejo", 0.1], size: 44, w: 740 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "pregunta", icono: "chat-circle-dots", color: "#1D6BFF", texto: "¿LA MÁQUINA? PREGUNTA", size: 52 },
      { t: "quitate", icono: "headphones", color: "#E11D48", texto: "¿CASCOS? QUÍTATE UNO", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_capucha" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 38"],
    ...["observen", "nadie2", "se2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["capucha2", "pop-2", -16, "capucha"],
    ["cascos1", "pop-2", -16, "cascos"],
    ["y3", "pop-3", -17, "cara de pocos amigos"],
    ["perdona", "pop-3", -18, "perdona"],
    ["una1", "campanilla", -17, "¡una serie!"],
    [["capucha3", 0.1], "whoosh-1", -18, "se quita la capucha"],
    ["majo", "boing", -17, "¡el más majo!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["pregunta", "pop-2", -14, "fila"],
    ["quitate", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
