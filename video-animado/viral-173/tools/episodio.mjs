// Vídeo viral 173: «POV: eres el cajón de saltos (todos te miran… y nadie salta)». Narra el cajón (el «cajonvivo», nuevo
// en el motor común: cajón de contrachapado con su asa y su cara, que además se puede agachar). Llega Rubén: se pone
// delante, lo mira, calcula… y se va. Llega Laura: «tres, dos, uno…» y se sube andando. «¿Que soy muy alto? Pues me
// agacho… ¡ya está! ¡Salta!»: el cajón se aplasta hasta quedarse más bajito y Laura salta y cae con las rodillas
// flexionadas. ¡Eso es! Consejo: empieza con poca altura y aterriza suave, con las rodillas flexionadas. El consejo es
// solo de técnica: sin promesas de salud.
const SX = 3400; // el cajón (de 3210 a 3590)
const SUELO = 1800, ALTO = 1500, BAJO = 1605; // arriba del cajón: de pie (300) y agachado (0,65 × 300)
const LX0 = SX - 330, LX1 = SX - 40, LXA = SX - 400; // Laura: delante del cajón / encima
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const A = [SX, 1640, 1.45]; // el cajón, de cerca
const A2 = [SX + 80, 1640, 1.45]; // el cajón, de cerca (Laura queda fuera, a la izquierda)
const B = [SX - 100, 1420, 0.95]; // Rubén
const L = [SX - 100, 1218, 0.9]; // Laura (cabe encima del cajón)
const CX = SX - 100;
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const PREP = { aL: 45, eL: -6, aR: -45, eR: 6 }; // los brazos atrás, para coger impulso
const DELANTE = { aL: -60, eL: -10, aR: 60, eR: 10 }; // los brazos delante
const FLEXIONA = { aL: -35, eL: -20, aR: 35, eR: 20 }; // las rodillas flexionadas: los brazos un poco delante
const VUELO = { aL: 125, eL: 10, aR: 125, eR: 10 }; // en el aire: los brazos arriba (como el salto del 169)

export default {
  numero: 173,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], saltos: ["saltos"], y1: ["y", 1], nadie: ["nadie"], llega1: ["Llega", 1], se1: ["se", 1], me1: ["me", 1], calcula: ["calcula"],
    y2: ["y", 2], llega2: ["Llega", 2], tres: ["Tres"], dos: ["dos"], uno2: ["uno", 2], y3: ["Y", 3], sube: ["sube"], que: ["Que"], pues: ["Pues"],
    agacho: ["agacho"], ya: ["ya"], salta2: ["Salta", 2], eso: ["Eso"], es: ["es"], consejo: ["Consejo"], empieza: ["empieza"],
    aterriza: ["aterriza"], rodillas: ["rodillas"], flexionadas: ["flexionadas"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "cajon", "saltos", "gym", "nadie", "salta", "llega", "delante", "mira", "calcula", "va", "tres", "dos", "uno", "sube", "andando",
    "alto", "agacho", "esta", "eso", "consejo", "poca", "altura", "aterriza", "suave", "rodillas", "flexionadas", "saltas", "comenta"],

  cam: [
    ...plano(0, ["llega1", -0.01], A, true),
    ...plano("llega1", ["llega2", -0.01], B),
    ...plano("llega2", ["que", -0.01], L),
    ...plano("que", ["salta2", -0.01], A2),
    ...plano("salta2", ["consejo", -0.01], L),
    [["consejo", 0], CX, 1180 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1180, 0.95, "io3"],
    [["tu", -0.45], CX, 1180, 0.95, "s"],
    [["tu", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["agacho", 0.3], 0.03, 2], [["salta2", 0.65], 0.04, 2]],

  actores: {
    ruben: {
      x: [[0, 2600], [["llega1", 0], 2600], [["se1", 0.3], LX0, "lin"], [["y2", 0.05], LX0], [["llega2", -0.04], 2450, "lin"]],
      face: [[0, 1], [["y2", 0.02], -1]],
      oculto: [[-1, ["llega1", 0]], [["llega2", 0], 99]],
      y: [[0, SUELO]],
      pose: [[0, "reposo"], [["calcula", -0.05], "reposo"], [["calcula", 0.2], "cruzados", "io"], [["y2", 0], "cruzados"], [["y2", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["me1", "ceja"], ["calcula", "esfuerzo"], ["y2", "neutro"]],
      mira: [[0, 0.6, 0], ["me1", 0.6, 0.6], ["calcula", 0.6, 0.2], ["y2", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 2550], [["llega2", 0], 2550], [["tres", -0.15], LX0, "lin"],
        [["sube", 0], LX0], [["sube", 0.35], LX1, "io"], [["que", -0.5], LX1], [["que", -0.05], LXA, "io"],
        [["salta2", 0.2], LXA], [["salta2", 0.65], LX1, "io"], [["es", 0.1], LX1], [["es", 0.45], LXA, "io"]],
      face: [[0, 1]],
      oculto: [[-1, ["llega2", -0.02]]],
      sinPasos: [[["tres", -0.12], 99]],
      habla: [[["tres", -0.05], ["uno2", 0.4]]],
      y: [[0, SUELO], [["sube", 0], SUELO], [["sube", 0.2], ALTO - 30, "o"], [["sube", 0.35], ALTO, "i"],
        [["que", -0.5], ALTO], [["que", -0.35], ALTO - 25, "o"], [["que", -0.05], SUELO, "i"],
        [["salta2", 0.2], SUELO], [["salta2", 0.45], BAJO - 140, "o"], [["salta2", 0.65], BAJO, "i"],
        [["es", 0.1], BAJO], [["es", 0.25], BAJO - 40, "o"], [["es", 0.45], SUELO, "i"]],
      patas: [[0, PIE0], [["sube", 0], PIE0], [["sube", 0.15], { L: 0, R: 70, kL: 0, kR: 95 }, "o"], [["sube", 0.35], PIE0, "i"],
        [["que", -0.5], PIE0], [["que", -0.4], { L: 30, R: 0, kL: 40, kR: 0 }, "o"], [["que", -0.2], PIE0, "i"]],
      agacha: [[0, 0], [["tres", -0.05], 0], [["tres", 0.15], 0.3, "o"], [["dos", -0.05], 0.1, "io"], [["dos", 0.15], 0.4, "o"],
        [["uno2", -0.05], 0.15, "io"], [["uno2", 0.15], 0.5, "o"], [["y3", 0.05], 0, "io"],
        [["que", -0.05], 0], [["que", 0.05], 0.2, "o"], [["que", 0.23], 0, "io"],
        [["salta2", 0], 0], [["salta2", 0.18], 0.5, "io"], [["salta2", 0.26], 0, "o"], [["salta2", 0.65], 0], [["salta2", 0.77], 0.45, "o"], [["eso", 0.2], 0, "io"],
        [["es", 0.45], 0], [["es", 0.55], 0.25, "o"], [["es", 0.75], 0, "io"],
        [["rodillas", -0.1], 0], [["rodillas", 0.2], 0.4, "io"], [["flexionadas", 0.5], 0.4], [["flexionadas", 0.8], 0, "io"]],
      lean: [[0, 0], [["salta2", 0.65], 0], [["salta2", 0.77], 6, "o"], [["eso", 0.2], 0, "io"]],
      pose: [[0, "reposo"], [["tres", -0.05], "reposo"], [["tres", 0.15], PREP, "o"], [["dos", -0.05], DELANTE, "io"], [["dos", 0.15], PREP, "o"],
        [["uno2", -0.05], DELANTE, "io"], [["uno2", 0.15], PREP, "o"], [["y3", 0.05], "reposo", "io"],
        [["salta2", 0], "reposo"], [["salta2", 0.18], PREP, "io"], [["salta2", 0.34], VUELO, "o"], [["salta2", 0.65], DELANTE, "io"], [["eso", 0.2], "brazos", "io"],
        [["consejo", -0.01], "brazos"], ["consejo", "reposo", "step"], [["rodillas", -0.1], "reposo"], [["rodillas", 0.2], FLEXIONA, "io"],
        [["flexionadas", 0.5], FLEXIONA], [["flexionadas", 0.8], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["tres", "esfuerzo"], ["y3", "sonrisa"], ["que", "wow"], ["salta2", "esfuerzo"], ["eso", "sonrisa"], ["consejo", "sonrisa"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el cajón: narra todo menos la cuenta de Laura; se agacha con «agacho»
      tipo: "cajonvivo", fondo: true, x: SX, y: SUELO, t0: -1, habla: [[0, ["tres", -0.05]], [["y3", -0.05], 99]],
      agacha: [[0, 1], ["agacho", 1], [["agacho", 0.3], 0.6, "io"], [["agacho", 0.45], 0.65, "io"]],
      cejas: [[0, 0], ["nadie", -0.8], ["llega1", 0.2], ["calcula", -0.3], ["y2", -1], ["llega2", 0.2], ["tres", 0.5], ["y3", -1], ["que", 0.6], ["ya", 0],
        ["salta2", 0.6], ["eso", 0], ["consejo", 0]],
      mira: [[0, 0], ["llega1", -1], ["y2", -1], [["llega2", -0.1], 0], ["llega2", -1], ["que", 0], ["salta2", -1], ["eso", 0], ["consejo", -1], ["tu", 0]],
      temblor: [[0, 0], [["salta2", 0.65], 0], [["salta2", 0.7], 0.5], [["salta2", 1.0], 0]],
    },
    { tipo: "icono", x: SX + 250, y: 1560, icono: "smiley-sad", color: "#6B7280", size: 60, deco: true, t0: "nadie", t1: ["llega1", -0.25] },
    { tipo: "icono", quien: "ruben", dx: 150, dy: -50, icono: "calculator", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "calcula", t1: ["y2", -0.05] },
    { tipo: "icono", x: SX + 280, y: 1380, icono: "ruler", color: "#F59E0B", size: 80, deco: true, t0: "calcula", t1: ["y2", -0.05] },
    { tipo: "icono", x: SX + 280, y: 1380, icono: "smiley-sad", color: "#6B7280", size: 80, deco: true, t0: "y2", t1: ["llega2", -0.05] },
    { tipo: "icono", x: SX + 280, y: 1300, icono: "person-simple-walk", color: "#DB2777", size: 80, deco: true, t0: "y3", t1: ["que", -0.25] },
    { tipo: "icono", x: SX + 250, y: 1560, icono: "ruler", color: "#F59E0B", size: 60, deco: true, t0: "que", t1: ["agacho", -0.05] },
    { tipo: "icono", x: SX + 250, y: 1560, icono: "arrow-fat-down", color: "#1D6BFF", size: 60, deco: true, t0: "agacho", t1: ["ya", -0.05] },
    { tipo: "icono", x: SX + 250, y: 1560, icono: "check-circle", color: "#16A34A", size: 60, deco: true, t0: "ya", t1: ["salta2", -0.25] },
    { tipo: "icono", x: SX + 280, y: 1300, icono: "star-four", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "eso", t1: ["consejo", -0.25] },
    { tipo: "pildora", x: A[0], y: 1440, texto: "POV: ERES EL CAJÓN…", icono: "eye", color: "#1D6BFF", t0: -1, t1: ["saltos", -0.05], size: 34, w: 520 },
    { tipo: "pildora", x: A[0], y: 1440, texto: "…DE SALTOS…", icono: "arrow-fat-up", color: "#B8864B", t0: "saltos", t1: ["y1", -0.05], size: 34, w: 400 },
    { tipo: "pildora", x: A[0], y: 1440, texto: "…Y NADIE SALTA", icono: "smiley-sad", color: "#6B7280", t0: "y1", t1: ["llega1", -0.25], size: 34, w: 480 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "LLEGA UNO…", icono: "person-simple-walk", color: "#6B7280", t0: "llega1", t1: ["se1", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "SE PONE DELANTE…", icono: "person", color: "#6B7280", t0: "se1", t1: ["me1", -0.05], size: 50, w: 680 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "ME MIRA…", icono: "eyes", color: "#1D6BFF", t0: "me1", t1: ["calcula", -0.05], size: 50, w: 440 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "CALCULA…", icono: "calculator", color: "#1D6BFF", t0: "calcula", t1: ["y2", -0.05], size: 50, w: 460 },
    { tipo: "pildora", x: B[0], y: 1060, texto: "…Y SE VA", icono: "arrow-fat-left", color: "#EF4444", t0: "y2", t1: ["llega2", -0.25], size: 50, w: 440 },
    { tipo: "pildora", x: L[0], y: 774, texto: "LLEGA OTRA…", icono: "person-simple-walk", color: "#DB2777", t0: "llega2", t1: ["tres", -0.05], size: 52, w: 560 },
    { tipo: "pildora", x: L[0], y: 774, texto: "«TRES, DOS, UNO…»", icono: "timer", color: "#DB2777", t0: "tres", t1: ["y3", -0.05], size: 52, w: 700 },
    { tipo: "pildora", x: L[0], y: 774, texto: "…¡Y SE SUBE ANDANDO!", icono: "stairs", color: "#EF4444", t0: "y3", t1: ["que", -0.25], size: 52, w: 860 },
    { tipo: "pildora", x: A2[0], y: 1440, texto: "«¿QUE SOY MUY ALTO?»", icono: "ruler", color: "#F59E0B", t0: "que", t1: ["pues", -0.05], size: 34, w: 560 },
    { tipo: "pildora", x: A2[0], y: 1440, texto: "PUES ME AGACHO…", icono: "arrow-fat-down", color: "#1D6BFF", t0: "pues", t1: ["ya", -0.05], size: 34, w: 480 },
    { tipo: "pildora", x: A2[0], y: 1440, texto: "¡YA ESTÁ!", icono: "check-circle", color: "#16A34A", t0: "ya", t1: ["salta2", -0.25], size: 34, w: 360 },
    { tipo: "pildora", x: L[0], y: 774, texto: "¡SALTA!", icono: "arrow-fat-up", color: "#1D6BFF", t0: "salta2", t1: ["eso", -0.05], size: 56, w: 420 },
    { tipo: "pildora", x: L[0], y: 774, texto: "¡ESO ES!", icono: "star-four", color: "#16A34A", t0: "eso", t1: ["consejo", -0.25], size: 56, w: 440 },
  ],
  tarjeta: {
    x: CX - 500, y: 700, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "ruler", color: "#F59E0B", texto: "EMPIEZA CON POCA ALTURA", size: 52 },
      { t: "aterriza", icono: "feather", color: "#16A34A", texto: "ATERRIZA SUAVE…", size: 52 },
      { t: "rodillas", icono: "person-simple", color: "#1D6BFF", texto: "…RODILLAS FLEXIONADAS", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿SALTAS O SUBES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo, andando!" },

  sfx: [
    ["pov", "pop-1", -14, "el cajón"],
    ["nadie", "pop-3", -17, "nadie salta"],
    ...["llega1", "llega2", "que", "salta2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["calcula", "teclado-1", -18, "calcula"],
    [["y2", 0.05], "whoosh-1", -20, "se va"],
    ...["tres", "dos", "uno2"].map((k) => [k, "click-1", -16, "la cuenta"]),
    [["sube", 0.35], "golpe-madera", -17, "se sube andando"],
    ["agacho", "crujido", -16, "el cajón se agacha"],
    [["agacho", 0.3], "boing", -19, "más bajito"],
    ["ya", "pop-1", -15, "¡ya está!"],
    [["salta2", 0.22], "whoosh-1", -17, "salta"],
    [["salta2", 0.65], "golpe-madera", -15, "aterriza en el cajón"],
    ["eso", "campanilla", -15, "¡eso es!"],
    [["es", 0.45], "pop-2", -20, "baja al suelo"],
    ["consejo", "pop-1", -11, "consejo"],
    ["empieza", "pop-2", -14, "fila"],
    ["aterriza", "pop-2", -14, "fila"],
    ["rodillas", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
