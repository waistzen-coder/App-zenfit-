// Vídeo viral 87: «Tipos de gente del gym · Nº 18: el que se pesa entre serie y serie». Narración de documental.
// El ejemplar (con gafas) hace una serie de bíceps con la mancuerna en la mano y corre a la báscula: «¿Ha cambiado
// algo?». Nada. Se baja, otra serie al lado de la báscula, se vuelve a subir… y otra vez. Mientras tanto, ya hay
// cola para pesarse (Marta y otro chico, de brazos cruzados). Consejo: la báscula no cambia entre series; céntrate en
// la técnica y en tu rutina. Sin promesas de salud. Báscula de baño nueva en el motor (prop «basculaSuelo»).
const BX = 3800; // la báscula
const AL_LADO = 3680; // donde hace las series entre pesada y pesada
const SOBRE = 1770; // de pie encima de la báscula
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (base, desde, n, cada = 0.32) => Array.from({ length: n }, (_, k) => [[base, desde + k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];
const W = [3650, 1390, 0.9];
const E = [3500, 1400, 1.15];
const B = [3680, 1400, 1.0];
const C = [BX, 1420, 1.2];
const N = [3760, 1400, 1.05];
const Q = [4000, 1390, 1.0];

export default {
  numero: 87,
  sinMarcador: true,
  palabras: {
    dieciocho: ["dieciocho"], observen: ["Observen"], ejemplar: ["ejemplar"], biceps: ["bíceps"], corre: ["corre"], bascula1: ["báscula", 1],
    ha: ["Ha"], algo: ["algo"], nada: ["Nada"], otra1: ["Otra", 1], bascula2: ["báscula", 2], otra2: ["Otra", 2], bascula3: ["báscula", 3],
    mientras: ["Mientras"], cola: ["cola"], consejo: ["Consejo"], bascula4: ["báscula", 4], tecnica: ["técnica"], rutina: ["rutina"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "dieciocho", "pesa", "serie", "ejemplar", "biceps", "corre", "bascula", "cambiado", "nada", "otra", "cola", "pesarse", "consejo", "cambia", "series", "tecnica", "rutina", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W, true),
    ...plano("observen", ["corre", -0.01], E),
    ...plano("corre", ["ha", -0.01], B),
    ...plano("ha", ["nada", -0.01], C),
    ...plano("nada", ["mientras", -0.01], N),
    ...plano("mientras", ["consejo", -0.25], Q),
    [["consejo", 0.2], 3800, 1290, 0.95, "io3"],
    [["conoces", -0.45], 3800, 1290, 0.95, "s"],
    [["conoces", -0.05], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],

  actores: {
    comp: {
      m: 0.2,
      x: [[0, 3450], [["corre", 0], 3450], [["corre", 0.5], BX, "io"], [["nada", 0.1], BX], [["nada", 0.3], AL_LADO, "io"], [["bascula2", -0.05], AL_LADO],
        [["bascula2", 0.2], BX, "io"], [["bascula2", 0.35], BX], [["bascula2", 0.55], AL_LADO, "io"], [["bascula3", -0.05], AL_LADO], [["bascula3", 0.2], BX, "io"]],
      y: [[0, 1800], [["corre", 0.42], 1800], [["corre", 0.55], SOBRE, "o"], [["nada", 0.1], SOBRE], [["nada", 0.22], 1800, "i"], [["bascula2", 0.03], 1800],
        [["bascula2", 0.16], SOBRE, "o"], [["bascula2", 0.35], SOBRE], [["bascula2", 0.47], 1800, "i"], [["bascula3", 0.03], 1800], [["bascula3", 0.16], SOBRE, "o"]],
      face: [[0, 1], [["nada", 0.1], -1], [["otra1", 0], 1], [["bascula2", 0.35], -1], [["otra2", 0], 1]],
      trota: [[["corre", 0], ["corre", 0.5]]],
      pose: [[0, ABAJO_C], ...curl(0.3, 0, 24), [["corre", -0.05], ABAJO_C], [["nada", 0], ABAJO_C], ...curl("otra1", 0, 3, 0.26), [["bascula2", -0.05], ABAJO_C],
        ...curl("otra2", 0, 3, 0.26), [["bascula3", -0.05], ABAJO_C]],
      gesto: [[0, "esfuerzo"], ["ejemplar", "orgullo"], ["biceps", "esfuerzo"], ["corre", "wow"], ["ha", "wow"], ["nada", "pena"], ["otra1", "esfuerzo"], ["bascula2", "wow"],
        [["bascula2", 0.4], "pena"], ["otra2", "esfuerzo"], ["bascula3", "wow"], ["mientras", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["corre", 0.6, 0.1], [["corre", 0.5], 0.2, 0.9], ["nada", 0.6, 0.2], ["bascula2", 0.2, 0.9], [["bascula2", 0.4], 0.6, 0], ["bascula3", 0.2, 0.9], ["consejo", 0.4, 0.1]],
      habla: [[["ha", 0], ["algo", 0.6]]],
    },
    marta: {
      x: [[0, 4650], [["nada", 0], 4650], [["mientras", -0.2], 4040]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["mientras", -0.2], "reposo"], [["mientras", 0.05], "cruzados", "back"]],
      gesto: [[0, "neutro"], ["mientras", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["consejo", 0.3, 0.1]],
    },
    gym: {
      x: [[0, 4820], [["nada", 0.3], 4820], [["cola", 0], 4250]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["cola", 0], "reposo"], [["cola", 0.25], "cruzados", "back"]],
      gesto: [[0, "neutro"], ["cola", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "basculaSuelo", x: BX, y: 1800, s: 1, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "comp", t0: -1 },
    { tipo: "gotas", quien: "comp", t0: "otra1", t1: ["mientras", -0.05] },
    { tipo: "pildora", x: 3650, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["dieciocho", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: 3650, y: 1000, texto: "Nº 18: EL QUE SE PESA", icono: "scales", color: "#D946EF", t0: "dieciocho", t1: ["observen", -0.2], size: 52, w: 860 },
    { tipo: "pildora", x: 3500, y: 1020, texto: "SERIE DE BÍCEPS", icono: "barbell", color: "#8B5CF6", t0: "biceps", t1: ["corre", -0.05], size: 44, w: 600 },
    { tipo: "pildora", x: 3680, y: 1000, texto: "¡A LA BÁSCULA!", icono: "scales", color: "#F59E0B", t0: "corre", t1: ["ha", -0.2], size: 48, w: 580 },
    { tipo: "pildora", x: N[0], y: 1000, texto: "SIN CAMBIOS", icono: "equals", color: "#6B7280", t0: "nada", t1: ["bascula2", -0.05], size: 46, w: 500 },
    { tipo: "pildora", x: N[0], y: 1000, texto: "BÁSCULA ×2", icono: "repeat", color: "#EF4444", t0: "bascula2", t1: ["bascula3", -0.05], size: 46, w: 480 },
    { tipo: "pildora", x: N[0], y: 1000, texto: "BÁSCULA ×3", icono: "repeat", color: "#EF4444", t0: "bascula3", t1: ["mientras", -0.2], size: 46, w: 480 },
    { tipo: "pildora", x: 4000, y: 1000, texto: "COLA PARA PESARSE", icono: "users-three", color: "#F59E0B", t0: "cola", t1: ["consejo", -0.25], size: 48, w: 680 },
  ],
  tarjeta: {
    x: 3300, y: 790, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "bascula4", icono: "scales", color: "#6B7280", texto: "NO CAMBIA ENTRE SERIES", size: 48 },
      { t: "tecnica", icono: "target", color: "#1D6BFF", texto: "CUIDA LA TÉCNICA", size: 52 },
      { t: "rutina", icono: "repeat", color: "#22C55E", texto: "SIGUE TU RUTINA", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_bascula" },

  sfx: [
    ["dieciocho", "pop-1", -13, "Nº 18"],
    ["observen", "whoosh-3", -18, "corte"],
    ["biceps", "pop-2", -14, "serie de bíceps"],
    ["corre", "whoosh-1", -15, "corre"],
    [["corre", 0.55], "datafono", -17, "pitido de la báscula"],
    ["ha", "whoosh-3", -19, "corte"],
    ["nada", "boing", -15, "sin cambios"],
    [["bascula2", 0.16], "datafono", -17, "pitido de la báscula"],
    ["bascula2", "pop-3", -15, "×2"],
    [["bascula3", 0.16], "datafono", -17, "pitido de la báscula"],
    ["bascula3", "pop-3", -15, "×3"],
    ["mientras", "whoosh-3", -18, "corte"],
    ["cola", "pop-2", -14, "cola"],
    ["consejo", "pop-1", -11, "consejo"],
    ["bascula4", "pop-2", -14, "fila"],
    ["tecnica", "pop-2", -14, "fila"],
    ["rutina", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
