// Vídeo viral 143: «POV: eres el reloj de la pared del gym (en la cinta, cada minuto dura una hora)». Habla el reloj.
// El flaco se sube a la cinta y lo mira: un minuto. Lo vuelve a mirar: treinta segundos. Y otra vez: ¡diez segundos!
// «¿Este reloj está roto?». «¡No estoy roto! Es que no paras de mirarme». Truco: pon tu música y deja de mirarme (y las
// agujas vuelan). Sin promesas de salud.
// Novedad del motor común: «relojpared», un reloj de pared que habla, con agujas que se mueven (minutos y segundos).
const CINTA = 3300, ENCIMA = 1734; // la cinta (como en el 124) y encima de la banda
const RX = 4140, RY = 1150; // el reloj, en la pared, delante del flaco (fuera del plano del flaco: plano y contraplano)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];
const A = [RX, 1180, 1.3]; // el reloj
const B = [3400, 1330, 1.0]; // el flaco en la cinta
const F = [3340, 1290, 1.3]; // el flaco, de cerca
const CX = 3400;

export default {
  numero: 143,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], de1: ["de", 1], el2: ["el", 2], sube: ["sube"], y1: ["y", 1], mira: ["mira"], un: ["Un"], me2: ["me", 2], treinta: ["treinta"],
    y2: ["y", 2], diez: ["diez"], este: ["Este"], no1: ["no", 1], es: ["Es"], truco: ["Truco"], musica: ["música"], y3: ["y", 3], deja: ["deja"],
    te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "reloj", "pared", "gym", "cinta", "mira", "minuto", "mirar", "treinta", "segundos", "otra", "diez", "roto", "paras", "mirarme",
    "truco", "musica", "deja", "tambien", "comenta"],

  cam: [
    ...plano(0, ["el2", -0.01], A, true),
    ...plano("el2", ["me2", -0.01], B),
    ...plano("me2", ["treinta", -0.01], F),
    ...plano("treinta", ["y2", -0.01], A),
    ...plano("y2", ["este", -0.01], B),
    ...plano("este", ["no1", -0.01], F),
    ...plano("no1", ["truco", -0.01], A),
    ...plano("truco", ["y3", -0.01], B),
    ...plano("y3", ["te", -0.25], A),
    [["te", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["diez", 0.05, 2], ["no1", 0.05, 3]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, CINTA]],
      y: [[0, ENCIMA]],
      face: [[0, 1]],
      trota: [[0, ["fin", 1]]],
      pose: [[0, "brazos"], [["este", 0], "brazos"], [["este", 0.2], "senala", "io"], [["no1", 0], "senala"], [["no1", 0.25], "miedo", "io"],
        [["truco", 0], "miedo"], [["truco", 0.3], "brazos", "io"]],
      gesto: [[0, "esfuerzo"], ["mira", "esfuerzo"], ["un", "cansado"], ["me2", "cansado"], ["treinta", "pena"], ["y2", "cansado"], ["diez", "miedo"],
        ["este", "ceja"], ["no1", "wow"], ["truco", "sonrisa"]],
      mira: [[0, 0.9, 0], ["y1", 0.9, -0.5], ["un", 0.9, 0], ["me2", 0.9, -0.5], ["treinta", 0.9, 0], ["y2", 0.9, -0.5], ["diez", 0.9, -0.3],
        ["este", 0.9, -0.4], ["truco", 0.9, 0], ["te", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cinta", x: CINTA, t0: -1 },
    {
      // el reloj: cada vez que lo mira pasa menos tiempo… y cuando deja de mirarlo, las agujas vuelan
      tipo: "relojpared", x: RX, y: RY, r: 150, t0: -1, hora: 7,
      habla: [[0, ["este", -0.1]], [["no1", -0.1], 99]],
      minutos: [[0, 0], [["sube", 0], 0], [["un", 0.1], 1, "io"], [["treinta", 0.1], 1.5, "io"], [["diez", 0.1], 1.67, "io"], [["deja", 0], 1.67],
        [["te", -0.2], 30, "io"]],
      segundos: [[0, 0], [["sube", 0], 3], [["un", 0.1], 60, "io"], [["treinta", 0.1], 90, "io"], [["diez", 0.1], 100, "io"], [["deja", 0], 100],
        [["te", -0.2], 1800, "io"]],
      cejas: [[0, 0], ["mira", -0.4], ["me2", -0.6], ["diez", -1], ["no1", 1], ["truco", 0], ["deja", -0.3], ["te", 0]],
      mira: [[0, 0], ["el2", -1], ["no1", -0.6], ["truco", -1], ["te", 0]],
      temblor: [[0, 0], [["no1", 0], 0], [["no1", 0.05], 0.5], [["truco", -0.1], 0.5], [["truco", 0], 0]],
    },
    { tipo: "gotas", quien: "flaco", t0: "un", t1: "truco" },
    { tipo: "icono", x: CINTA - 230, y: 1250, icono: "music-notes", color: "#F59E0B", size: 100, tiembla: true, deco: true, t0: "musica", t1: ["te", -0.05] },
    { tipo: "icono", x: RX + 265, y: RY + 40, icono: "arrows-clockwise", color: "#16A34A", size: 90, deco: true, t0: "deja", t1: ["te", -0.05] },
    { tipo: "pildora", x: A[0], y: 884, texto: "POV: ERES EL RELOJ…", icono: "clock", color: "#1D6BFF", t0: -1, t1: ["de1", -0.05], size: 40, w: 640 },
    { tipo: "pildora", x: A[0], y: 884, texto: "…DE LA PARED DEL GYM", icono: "barbell", color: "#1D6BFF", t0: "de1", t1: ["el2", -0.05], size: 40, w: 700 },
    { tipo: "pildora", x: B[0], y: 945, texto: "SE SUBE A LA CINTA…", icono: "person-simple-run", color: "#16A34A", t0: "el2", t1: ["y1", -0.05], size: 50, w: 740 },
    { tipo: "pildora", x: B[0], y: 945, texto: "…Y ME MIRA", icono: "eye", color: "#1D6BFF", t0: "y1", t1: ["un", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: B[0], y: 945, texto: "1 MINUTO", icono: "timer", color: "#F59E0B", t0: "un", t1: ["me2", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: F[0], y: 994, texto: "ME VUELVE A MIRAR…", icono: "eye", color: "#1D6BFF", t0: "me2", t1: ["treinta", -0.05], size: 38, w: 600 },
    { tipo: "pildora", x: A[0], y: 884, texto: "30 SEGUNDOS", icono: "timer", color: "#F59E0B", t0: "treinta", t1: ["y2", -0.05], size: 44, w: 520 },
    { tipo: "pildora", x: B[0], y: 945, texto: "Y OTRA VEZ…", icono: "eye", color: "#1D6BFF", t0: "y2", t1: ["diez", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: B[0], y: 945, texto: "¡10 SEGUNDOS!", icono: "timer", color: "#EF4444", t0: "diez", t1: ["este", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: F[0], y: 994, texto: "«¿ESTÁ ROTO?»", icono: "question", color: "#6B7280", t0: "este", t1: ["no1", -0.05], size: 38, w: 460 },
    { tipo: "pildora", x: A[0], y: 884, texto: "¡NO ESTOY ROTO!", icono: "smiley-angry", color: "#EF4444", t0: "no1", t1: ["es", -0.05], size: 40, w: 600 },
    { tipo: "pildora", x: A[0], y: 884, texto: "¡NO PARAS DE MIRARME!", icono: "eye", color: "#EF4444", t0: "es", t1: ["truco", -0.05], size: 38, w: 700 },
    { tipo: "pildora", x: B[0], y: 945, texto: "TRUCO: PON TU MÚSICA…", icono: "headphones", color: "#16A34A", t0: "truco", t1: ["y3", -0.05], size: 50, w: 840 },
    { tipo: "pildora", x: A[0], y: 884, texto: "…Y DEJA DE MIRARME", icono: "eye-slash", color: "#16A34A", t0: "y3", t1: ["te", -0.25], size: 40, w: 640 },
  ],
  cta: { t: ["te", -0.05], siguenos: "comenta", x: CX, y: 872, titulo: "¿TE PASA TAMBIÉN?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡a mí en la bici!" },

  sfx: [
    ["pov", "pop-1", -13, "POV"],
    ...["el2", "me2", "treinta", "y2", "este", "no1", "truco"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["mira", "pop-2", -16, "me mira"],
    ["un", "click-2", -12, "un minuto"],
    ["treinta", "click-2", -12, "treinta segundos"],
    ["diez", "boing", -15, "¡diez segundos!"],
    ["este", "pop-3", -16, "¿está roto?"],
    ["no1", "golpe-madera", -14, "¡no estoy roto!"],
    ["musica", "campanilla", -14, "su música"],
    ["deja", "whoosh-1", -15, "las agujas vuelan"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
