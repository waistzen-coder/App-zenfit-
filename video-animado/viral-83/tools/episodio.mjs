// Vídeo viral 83: «Tipos de gente del gym · Nº 17: el que llega cinco minutos antes de cerrar». Narración de documental.
// Son las diez menos cinco y Laura, la monitora, ya está fregando. Se abre la puerta y entra el ejemplar (Rubén), con
// toda la energía y la bolsa al hombro: «¿Me da tiempo a hacer pierna?». Las luces se van apagando una a una… y él,
// bajo el último foco, a por otra sentadilla. Consejo: mira el horario y llega con tiempo para entrenar sin prisas.
const LAURA = 3600;
const RUBEN = 3120;
const FREGA_A = { aL: 18, eL: 16, aR: 24, eR: 18 };
const FREGA_B = { aL: 30, eL: 16, aR: 46, eR: 18 };
const friega = (desde, hasta, cada = 0.45) => {
  const n = Math.floor((hasta - desde) / cada);
  return Array.from({ length: n }, (_, k) => [desde + k * cada, k % 2 ? FREGA_A : FREGA_B, "io"]);
};
const ARRIBA = "suplica";
const ABAJO = { aL: 32, eL: -116, aR: 32, eR: -116 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const W = [3350, 1390, 0.9];
const L = [3600, 1400, 1.15];
const M = [3330, 1400, 1.0];
const D = [3360, 1390, 1.15];
const G = [3300, 1390, 0.95];

export default {
  numero: 83,
  sinMarcador: true,
  palabras: {
    diecisiete: ["diecisiete"], son: ["Son"], recogiendo: ["recogiendo"], entonces: ["entonces"], abre: ["abre"], puerta: ["puerta"],
    ejemplar: ["ejemplar"], energia: ["energía"], me: ["Me"], pierna: ["pierna"], las2: ["Las", 2], apagando: ["apagando"],
    otra: ["otra"], consejo: ["Consejo"], horario: ["horario"], tiempo2: ["tiempo", 2], conoces: ["Conoces"],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "diecisiete", "cinco", "cerrar", "diez", "monitora", "recogiendo", "puerta", "ejemplar", "energia", "pierna", "luces", "apagando", "otra", "serie", "consejo", "horario", "tiempo", "prisas", "etiquetalo"],

  cam: [
    ...plano(0, ["son", -0.01], W, true),
    ...plano("son", ["entonces", -0.01], L),
    ...plano("entonces", ["me", -0.01], M),
    ...plano("me", ["las2", -0.01], D),
    ...plano("las2", ["consejo", -0.25], G),
    [["consejo", 0.2], 3380, 1290, 0.95, "io3"],
    [["conoces", -0.45], 3380, 1290, 0.95, "s"],
    [["conoces", -0.05], 3380, 1150, 0.97, "io3"],
    [["fin", 0.5], 3380, 1149, 0.99, "s"],
  ],
  sacudidas: [["abre", 0.05, 4]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, LAURA], [["me", -0.02], LAURA], ["me", LAURA + 90, "step"]],
      face: [[0, -1]],
      pose: [[0, FREGA_A], ...friega(0.2, 9.6), [["entonces", 0], FREGA_A], [["abre", 0.1], "baston", "io"], [["consejo", 0.2], "baston"]],
      gesto: [[0, "neutro"], ["son", "cansado"], ["abre", "wow"], ["energia", "serio"], ["pierna", "ceja"], ["las2", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.7, 0.3], ["abre", 0.9, 0], ["pierna", 0.9, -0.1], ["las2", 0.9, 0]],
    },
    ruben: {
      x: [[0, 2500], [["puerta", 0], 2500], [["ejemplar", 0.4], RUBEN, "o"]],
      face: [[0, 1]],
      trota: [[["puerta", 0], ["ejemplar", 0.4]]],
      pose: [[0, "bolsa"], [["me", 0], "bolsa"], [["me", 0.15], "explica", "back"], [["pierna", 0.5], "explica"], [["pierna", 0.7], ARRIBA, "io"],
        ...Array.from({ length: 7 }, (_, k) => [["las2", 0.2 + k * 0.55], k % 2 ? ABAJO : ARRIBA, "io"]),
        [["consejo", -0.1], ARRIBA], [["consejo", 0.3], "reposo", "io"], [["conoces", 0], "reposo"], [["conoces", 0.2], "dedo", "back"]],
      agacha: [[0, 0], [["las2", 0.2], 0], ...Array.from({ length: 6 }, (_, k) => [["las2", 0.2 + (k + 1) * 0.55], k % 2 ? 0 : 1, "io"]), [["consejo", -0.1], 0]],
      gesto: [[0, "sonrisa"], ["energia", "orgullo"], ["me", "sonrisa"], ["las2", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["me", 0.9, -0.1], ["las2", 0.9, 0]],
      habla: [[["me", 0], ["pierna", 0.45]]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "fregona", quien: "laura", t0: -1, largo: 274 },
    { tipo: "prop", que: "bolsa", quien: "ruben", t0: -1, t1: "me" },
    { tipo: "prop", que: "bolsa", x: RUBEN - 110, y: 1644, s: 1.04, t0: "me" },
    { tipo: "brillos", quien: "ruben", t0: "energia", t1: ["me", -0.05] },
    {
      tipo: "oscuro", x: 1900, w: 2800, color: "#05070D", t0: -1,
      nivel: [[0, 0], [["las2", 0.15], 0], [["las2", 0.3], 0.28, "o"], [["apagando", 0.1], 0.28], [["apagando", 0.25], 0.46, "o"], [["otra", -0.35], 0.46],
        [["otra", -0.2], 0.62, "o"], [["consejo", -0.3], 0.62], [["consejo", 0.05], 0, "io"]],
    },
    { tipo: "foco", x: RUBEN, y: 1800, t0: ["otra", -0.25], t1: ["consejo", -0.15], ancho: 250 },
    { tipo: "reloj", x: 3400, y: 1170, t0: "son", t1: ["entonces", -0.05], desde: 300, velocidad: 10 },
    { tipo: "reloj", x: 3560, y: 1120, t0: "las2", t1: ["consejo", -0.2], desde: 199, velocidad: 10 },
    { tipo: "pildora", x: 3350, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["diecisiete", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: 3350, y: 1000, texto: "Nº 17: EL DE ÚLTIMA HORA", icono: "clock-countdown", color: "#D946EF", t0: "diecisiete", t1: ["son", -0.2], size: 52, w: 930 },
    { tipo: "pildora", x: 3600, y: 1000, texto: "CIERRA A LAS 22:00", icono: "door", color: "#EF4444", t0: "son", t1: ["recogiendo", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: 3600, y: 1000, texto: "RECOGIENDO…", icono: "broom", color: "#6B7280", t0: "recogiendo", t1: ["entonces", -0.2], size: 46, w: 520 },
    { tipo: "pildora", x: 3330, y: 1000, texto: "¡SE ABRE LA PUERTA!", icono: "door-open", color: "#F59E0B", t0: "abre", t1: ["energia", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: 3330, y: 1000, texto: "ENERGÍA: 100 %", icono: "lightning", color: "#F59E0B", t0: "energia", t1: ["me", -0.2], size: 48, w: 620 },
    { tipo: "pildora", x: 3360, y: 1000, texto: "DÍA DE PIERNA", icono: "barbell", color: "#8B5CF6", t0: "pierna", t1: ["las2", -0.2], size: 46, w: 560 },
    { tipo: "pildora", x: 3300, y: 985, texto: "LUCES: APAGÁNDOSE", icono: "lightbulb", color: "#6B7280", t0: "las2", t1: ["otra", -0.05], size: 50, w: 690 },
    { tipo: "pildora", x: 3300, y: 985, texto: "OTRA SERIE MÁS", icono: "arrows-clockwise", color: "#EF4444", t0: "otra", t1: ["consejo", -0.25], size: 50, w: 620 },
  ],
  tarjeta: {
    x: 2880, y: 790, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "horario", icono: "clock", color: "#1D6BFF", texto: "MIRA EL HORARIO", size: 52 },
      { t: "tiempo2", icono: "hourglass-high", color: "#22C55E", texto: "LLEGA CON TIEMPO", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: 3380, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_ultima_hora" },

  sfx: [
    ["diecisiete", "pop-1", -13, "Nº 17"],
    ["son", "whoosh-3", -18, "corte"],
    [["son", 0.1], "click-2", -14, "reloj"],
    ["recogiendo", "pop-2", -14, "recogiendo"],
    ["entonces", "whoosh-3", -18, "corte"],
    ["abre", "portazo", -12, "la puerta"],
    ["energia", "pop-3", -13, "energía"],
    ["me", "whoosh-3", -18, "corte"],
    ["pierna", "boing", -14, "día de pierna"],
    ["las2", "whoosh-3", -18, "corte"],
    [["las2", 0.3], "click-1", -10, "luz 1"],
    [["apagando", 0.25], "click-1", -10, "luz 2"],
    [["otra", -0.2], "click-1", -10, "luz 3"],
    ["otra", "pop-2", -14, "otra serie"],
    ["consejo", "pop-1", -11, "consejo"],
    ["horario", "pop-2", -14, "fila"],
    ["tiempo2", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
