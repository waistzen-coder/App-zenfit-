// Vídeo viral 30: «Tipos de gente del gym · Nº 6: el que pregunta si te queda mucho». Narración de documental.
// El compañero da vueltas alrededor de Laura, que hace su serie en la polea: «¿te queda mucho?» (acaba de empezar),
// «¿y ahora?», tercera vuelta en treinta segundos. Consejo: pregunta una vez y, mientras, haz otra cosa.
const reps = (desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);
const repsK = (clave, desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);
const BASE = [3850, 1480, 1.2];
const CERCA = [3990, 1430, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y - 3, z * 1.03, "s"],
];

export default {
  numero: 30,
  sinMarcador: true,
  palabras: {
    gym1: ["gym"], seis: ["seis"], pregunta1: ["pregunta", 1], aqui: ["Aquí"], vueltas: ["vueltas"], presa: ["presa"],
    te2: ["Te", 2], queda2: ["queda", 2], ella: ["Ella"], empezar: ["empezar"], y5: ["Y", 1], ahora: ["ahora"], queda3: ["queda", 3],
    treinta: ["Treinta"], tercera: ["Tercera"], vuelta: ["vuelta"], consejo: ["Consejo"], pregunta2: ["pregunta", 2], vez: ["vez"],
    mientras: ["mientras"], cosa: ["cosa"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "pregunta", "mucho", "vueltas", "presa", "empezar", "ahora", "tercera", "consejo", "vez", "cosa", "etiquetalo"],

  cam: [
    ...plano(0, ["te2", -0.01], BASE, true),
    ...plano("te2", ["ella", -0.01], CERCA),
    ...plano("ella", ["y5", -0.01], BASE),
    ...plano("y5", ["treinta", -0.01], CERCA),
    ...plano("treinta", ["consejo", -0.25], BASE),
    [["consejo", 0.2], 3850, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3850, 1390, 0.96, "s"],
    [["conoces", 0.15], 3850, 1150, 0.97, "io3"],
    [["fin", 0.5], 3850, 1149, 0.99, "s"],
  ],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 4160]],
      face: [[0, 1], ["te2", -1], [["ella", 0.4], 1], ["y5", -1], [["treinta", 0.3], 1], ["consejo", -1]],
      pose: [[0, "pecho"], ...reps(0.3, 6), [["te2", 0], "pecho"], [["te2", 0.2], "brazos", "io"], [["ella", 0.4], "brazos"], [["ella", 0.6], "pecho", "io"], ...repsK("ella", 0.8, 1),
        [["y5", 0], "pecho"], [["y5", 0.2], "cruzados", "io"], [["treinta", 0.3], "cruzados"], [["treinta", 0.5], "pecho", "io"], ...repsK("treinta", 0.7, 2), [["consejo", 0.1], "brazos", "io"]],
      gesto: [[0, "esfuerzo"], ["te2", "serio"], ["ella", "ceja"], [["ella", 0.6], "esfuerzo"], ["y5", "serio"], ["treinta", "cansado"], ["tercera", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["te2", 0.9, 0], [["ella", 0.4], 0.6, 0.2], ["y5", 0.9, 0], [["treinta", 0.3], 0.6, 0.2], ["consejo", 0.9, 0]],
    },
    comp: {
      m: 0.25,
      x: [[0, 3520], [["aqui", 0], 3520], [["vueltas", 0.3], 3900, "io"], [["presa", 0.1], 3560, "io"], [["te2", -0.05], 3880, "io"],
        [["ella", 0.1], 3880], [["empezar", 0.3], 3560, "io"], [["y5", -0.05], 3880, "io"], [["treinta", 0], 3880], [["treinta", 0.7], 3560, "io"], [["tercera", 0.2], 3880, "io"]],
      face: [[0, 1], [["vueltas", 0.3], -1], [["presa", 0.1], 1], [["ella", 0.1], -1], [["empezar", 0.3], 1], [["treinta", 0], -1], [["treinta", 0.7], 1]],
      trota: [[["aqui", 0], ["te2", -0.05]], [["ella", 0.1], ["y5", -0.05]], [["treinta", 0], ["tercera", 0.2]]],
      pose: [[0, "cruzados"], [["te2", -0.1], "cruzados"], [["te2", 0.1], "senala", "back"], [["ella", 0], "senala"], [["ella", 0.2], "cruzados", "io"],
        [["y5", -0.1], "cruzados"], [["y5", 0.1], "senala", "back"], [["treinta", 0], "senala"], [["treinta", 0.2], "cruzados", "io"], [["consejo", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["te2", "sonrisa"], ["ella", "neutro"], ["y5", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4330, t0: -1 },
    { tipo: "pildora", x: 3850, y: 1110, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["pregunta1", -0.05], size: 36 },
    { tipo: "pildora", x: 3850, y: 1110, texto: "EL DEL «¿TE QUEDA MUCHO?»", icono: "question", color: "#F59E0B", t0: "pregunta1", t1: ["te2", -0.05], size: 32 },
    { tipo: "bocadillo", quien: "comp", dx: 35, dy: 110, t0: "te2", t1: ["ella", -0.1], lineas: ["¿TE QUEDA MUCHO?"], size: 40 },
    { tipo: "pildora", x: 3850, y: 1110, texto: "REPETICIÓN 1 DE 12", icono: "barbell", color: "#1D6BFF", t0: "empezar", t1: ["y5", -0.05], size: 38 },
    { tipo: "bocadillo", quien: "comp", dx: -20, dy: 110, t0: "y5", t1: ["treinta", -0.1], lineas: ["¿Y AHORA?"], size: 46 },
    { tipo: "pildora", x: 3850, y: 1110, texto: "VUELTA Nº 3", icono: "arrows-counter-clockwise", color: "#EF4444", t0: "tercera", t1: ["consejo", -0.05], size: 46 },
  ],
  tarjeta: {
    x: 3350, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "vez", icono: "chat-circle-dots", color: "#1D6BFF", texto: "PREGUNTA UNA VEZ…", size: 56 },
      { t: "cosa", icono: "arrows-clockwise", color: "#16A34A", texto: "…Y MIENTRAS, HAZ OTRA COSA", size: 46 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3850, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@te_queda_mucho" },

  sfx: [
    ["pregunta1", "pop-1", -13, "el que pregunta"],
    ["vueltas", "whoosh-2", -16, "vueltas"],
    ["te2", "pop-2", -12, "¿te queda mucho?"],
    ["empezar", "pop-3", -13, "repetición 1"],
    ["y5", "pop-2", -12, "¿y ahora?"],
    ["treinta", "whoosh-1", -16, "otra vuelta"],
    ["tercera", "boing", -13, "tercera vuelta"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cosa", "pop-2", -14, "haz otra cosa"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
