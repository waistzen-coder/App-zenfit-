// Vídeo viral 131: «Tipos de gente del gym · Nº 27: el que entrena en chanclas». Narración de documental. El ejemplar
// entra en la sala haciendo chap, chap, chap; coge la comba, empieza a saltar… y la chancla sale volando (prop suelto
// que vuela, y el pie se queda descalzo: novedades del motor común). Llega Laura: «¿Esto es tuyo?». «¡Son mis
// chanclas de la suerte!». Consejo: entrena con zapatillas cerradas y bien atadas. Sin promesas de salud.
const BX = 3300; // donde salta el ejemplar
const LX = BX + 430; // donde se para Laura, de cara a la izquierda
const CX = BX + 170;
const CH = BX + 250; // donde cae la chancla
const SUELO = 1800, ALTO = 1762;
const ABAJO = { aL: 10, eL: 8, aR: 48, eR: 4 }; // Laura señala la chancla del suelo
const COMBA = { aL: 26, eL: 22, aR: 26, eR: 22 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [BX + 40, 1420, 1.05]; // el ejemplar, presentado
const F = [BX + 20, 1720, 2.0]; // las chanclas
const W = [BX - 150, 1400, 1.0]; // entra en la sala
const J = [BX + 120, 1400, 1.0]; // la comba… y la chancla sale volando
const D = [BX + 215, 1400, 1.0]; // llega Laura
// los saltos: la cuerda pasa por el suelo (vueltas k + ½) justo cuando él está arriba
const SALTOS = [["saltar", -0.43], ["saltar", -0.08], ["saltar", 0.27], ["chancla", -0.07]];
const SALTA_Y = SALTOS.flatMap(([w, d]) => [[[w, d - 0.13], SUELO], [[w, d], ALTO, "o"], [[w, d + 0.13], SUELO, "i"]]);

export default {
  numero: 131,
  sinMarcador: true,
  ropa: { gym: { ropa: "#0EA5E9", chanclas: "#F59E0B", cinta: "#F59E0B" } },
  palabras: {
    veintisiete: ["veintisiete"], chanclas1: ["chanclas", 1], observen: ["Observen"], entra: ["Entra"], chap1: ["chap", 1], chap3: ["chap", 3],
    coge: ["Coge"], empieza: ["empieza"], saltar: ["saltar"], y1: ["y", 1], chancla: ["chancla"], volando: ["volando"], esto: ["Esto"], son: ["Son"],
    suerte: ["suerte"], consejo: ["Consejo"], zapatillas: ["zapatillas"], y2: ["y", 2], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintisiete", "entrena", "chanclas", "ejemplar", "sala", "chap", "comba", "saltar", "chancla", "volando", "tuyo", "suerte",
    "consejo", "zapatillas", "cerradas", "atadas", "etiquetalo"],

  cam: [
    ...plano(0, ["chanclas1", -0.01], T, true),
    ...plano("chanclas1", ["observen", -0.01], F),
    ...plano("observen", ["coge", -0.01], W),
    ...plano("coge", ["esto", -0.01], J),
    ...plano("esto", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["chancla", 0.05, 2], ["son", 0.03, 2]],

  actores: {
    gym: {
      x: [[0, BX], [["observen", -0.01], BX], ["observen", BX - 1000, "step"], [["entra", 0], BX - 1000], [["chap3", 0.45], BX, "lin"]],
      y: [[0, SUELO], ...SALTA_Y],
      face: [[0, 1]],
      anda: [[["entra", 0], ["chap3", 0.45]]],
      habla: [[["son", -0.05], ["suerte", 0.6]]],
      descalzoR: [[["chancla", 0], null]],
      pose: [[0, "reposo"], [["coge", 0], "reposo"], [["coge", 0.2], COMBA, "io"], [["volando", 0.2], COMBA], [["volando", 0.5], "miedo", "io"],
        [["son", -0.1], "miedo"], [["son", 0.15], "pecho", "io"], [["consejo", -0.01], "pecho"], ["consejo", "reposo", "step"]],
      gesto: [[0, "orgullo"], ["observen", "sonrisa"], ["empieza", "esfuerzo"], ["chancla", "miedo"], ["esto", "pena"], ["son", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["chancla", 0.9, -0.5], ["volando", 0.9, 0.6], ["esto", 0.9, 0.2], ["consejo", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4600], [["chancla", 0], 4600], [["esto", -0.1], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["chancla", 0]]],
      habla: [[["esto", -0.05], ["son", -0.25]]],
      pose: [[0, "reposo"], [["esto", -0.1], "reposo"], [["esto", 0.15], ABAJO, "io"], [["son", 0.1], ABAJO], [["son", 0.4], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["esto", "ceja"], ["son", "wow"], ["suerte", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["esto", 0.6, 0.6], ["son", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    // la comba: salta tres veces… y a la cuarta, la chancla sale volando
    ...["detras", "delante"].map((lado) => ({
      tipo: "comba", quien: "gym", lado, fondo: lado === "detras", t0: "coge", t1: ["esto", -0.01],
      vueltas: [[0, 0.5], [["saltar", -0.78], 0.5], [["chancla", -0.07], 4.5, "lin"]],
    })),
    {
      // la chancla, por los aires: sale del pie, da vueltas y cae al lado de Laura
      tipo: "prop", que: "chancla", x: BX + 30, y: SUELO, s: 1.3, t0: "chancla",
      xk: [[0, 0], [["chancla", 0], 0], [["volando", 0.35], CH - BX - 30, "lin"]],
      yk: [[0, 0], [["chancla", 0], 0], [["chancla", 0.42], -560, "o"], [["volando", 0.35], 0, "i"]],
      rot: [[0, 0], [["chancla", 0], 0], [["volando", 0.35], 720, "lin"]],
    },
    { tipo: "icono", x: BX + 200, y: 1640, icono: "warning", color: "#F59E0B", size: 84, deco: true, t0: "chanclas1", t1: ["observen", -0.05] },
    { tipo: "icono", x: CH, y: 1640, icono: "question", color: "#DB2777", size: 76, deco: true, t0: "esto", t1: ["son", -0.05] },
    { tipo: "icono", x: BX - 140, y: 1300, icono: "clover", color: "#16A34A", size: 90, deco: true, t0: "suerte", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintisiete", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 27: EL DE LAS CHANCLAS", icono: "warning", color: "#F59E0B", t0: "veintisiete", t1: ["chanclas1", -0.25], size: 46, w: 860 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["chap1", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "CHAP, CHAP, CHAP…", icono: "footprints", color: "#F59E0B", t0: "chap1", t1: ["coge", -0.25], size: 50, w: 680 },
    { tipo: "pildora", x: J[0], y: 1020, texto: "COGE LA COMBA…", icono: "hand-grabbing", color: "#1D6BFF", t0: "coge", t1: ["empieza", -0.05], size: 50, w: 620 },
    { tipo: "pildora", x: J[0], y: 1020, texto: "EMPIEZA A SALTAR…", icono: "arrow-fat-up", color: "#8B5CF6", t0: "empieza", t1: ["y1", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: J[0], y: 1020, texto: "¡LA CHANCLA SALE VOLANDO!", icono: "warning", color: "#EF4444", t0: "y1", t1: ["esto", -0.25], size: 48, w: 920 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¿ESTO ES TUYO?»", icono: "question", color: "#DB2777", t0: "esto", t1: ["son", -0.05], size: 50, w: 660 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¡MIS CHANCLAS DE LA SUERTE!", icono: "clover", color: "#16A34A", t0: "son", t1: ["consejo", 0.1], size: 46, w: 920 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "zapatillas", icono: "sneaker", color: "#1D6BFF", texto: "ZAPATILLAS CERRADAS", size: 52 },
      { t: "y2", icono: "sneaker-move", color: "#16A34A", texto: "Y BIEN ATADAS", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_las_chanclas" },

  sfx: [
    ["veintisiete", "pop-1", -13, "Nº 27"],
    ...["chanclas1", "observen", "coge", "esto"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["chap1", "golpe-madera", -17, "chap"],
    [["chap1", 0.42], "golpe-madera", -17, "chap"],
    [["chap1", 0.87], "golpe-madera", -17, "chap"],
    [["saltar", -0.43], "whoosh-1", -19, "la comba"],
    [["saltar", 0.27], "whoosh-1", -19, "la comba"],
    ["chancla", "whoosh-2", -15, "sale volando"],
    [["volando", 0.35], "golpe-madera", -14, "cae"],
    ["esto", "pop-3", -16, "¿esto es tuyo?"],
    ["suerte", "campanilla", -15, "la suerte"],
    ["consejo", "pop-1", -11, "consejo"],
    ["zapatillas", "pop-2", -14, "fila"],
    ["y2", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
