// Vídeo viral 153: «POV: eres la bici de spinning (todos te suben la resistencia… y la bajan al momento)». Narra la
// bici (objeto nuevo del motor común: «biciviva», la bici de spinning con cara en la tapa del volante, una perilla roja
// de resistencia y un panel con una barra que se llena). Se sube uno, le pone la resistencia a tope («¡venga,
// campeón!»), da dos pedaladas… y se la baja al mínimo (y pedalea como un loco sin resistencia); y así toda la clase.
// Luego viene Laura: resistencia en medio y pedalea sin parar. «¡Por fin alguien que me entiende!». Consejo: elige una
// resistencia que puedas mantener y súbela poco a poco. Sin promesas de salud.
const BX = 3500; // el eje de los pedales de la bici (el volante, con la cara, queda en BX + 175)
const FX = BX + 175;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const A = [FX, 1550, 1.3]; // la bici, de cerca
const B = [BX + 60, 1430, 1.0]; // se sube uno
const C = [BX + 100, 1460, 1.15]; // dos pedaladas… y al mínimo
const L = [BX + 60, 1430, 1.0]; // Laura
const H = [BX + 100, 1440, 1.05]; // ¡por fin!
const CX = BX + 60;
const SENTADO = { aL: -50, eL: -10, aR: 50, eR: 10 }; // las manos en el manillar
const PERILLA = { aL: -50, eL: -10, aR: 30, eR: 40 }; // la derecha en la perilla
const ySentado = 1762;
// «y así toda la clase»: sube, baja, sube, baja
const VAIVEN = [0, 0.18, 0.36, 0.54].map((d, k) => [["asi", d], k % 2 ? 0.05 : 1]);

export default {
  numero: 153,
  sinMarcador: true,
  palabras: {
    bici: ["bici"], se: ["Se"], sube: ["sube"], pone: ["pone"], resistencia1: ["resistencia", 1], tope: ["tope"], venga: ["venga"],
    dos: ["Dos"], y1: ["y", 1], baja: ["baja"], minimo: ["mínimo"], y2: ["Y", 2], asi: ["así"], clase: ["clase"], luego: ["Luego"],
    otra: ["otra"], en: ["en"], medio: ["medio"], y3: ["y", 3], pedalea: ["pedalea"], por: ["Por"], entiende: ["entiende"], consejo: ["Consejo"],
    elige: ["elige"], subela: ["súbela"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "bici", "spinning", "sube", "resistencia", "tope", "campeon", "pedaladas", "baja", "minimo", "clase", "otra", "medio",
    "pedalea", "parar", "entiende", "consejo", "elige", "mantener", "subela", "poco", "subes", "bajas", "comenta"],

  cam: [
    ...plano(0, ["se", -0.01], A, true),
    ...plano("se", ["dos", -0.01], B),
    ...plano("dos", ["luego", -0.01], C),
    ...plano("luego", ["por", -0.01], L),
    ...plano("por", ["consejo", -0.01], H),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", -0.45], CX, 1250, 0.95, "s"],
    [["tu", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["tope", 0.1], 0.05, 2], [["baja", 0.15], 0.04, 2]],

  actores: {
    gym: {
      x: [[0, BX - 620], [["se", 0], BX - 620], [["sube", 0.3], BX - 250, "lin"], [["sube", 0.6], BX - 60, "io"]],
      y: [[0, 1800], [["sube", 0.3], 1800], [["sube", 0.6], ySentado, "io"]],
      sinPasos: [[["sube", 0.3], ["sube", 0.7]]],
      oculto: [[-1, ["se", -0.02]], [["luego", -0.02], 99]],
      lean: [[0, 0], [["sube", 0.3], 0], [["sube", 0.6], 22, "io"]],
      bici: [BX, 1650, 55],
      pedal: [[["sube", 0.55], 99]],
      cadencia: [[0, 0], [["sube", 0.6], 0], [["sube", 0.8], 7], [["tope", 0], 7], [["tope", 0.3], 2.5], [["baja", 0.1], 2.5], [["baja", 0.35], 16],
        ...VAIVEN.map(([w, r]) => [w, r > 0.5 ? 3 : 16])],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["sube", 0.3], "reposo"], [["sube", 0.6], SENTADO, "io"], [["pone", 0], SENTADO], [["pone", 0.2], PERILLA, "io"],
        [["tope", 0.1], PERILLA], [["tope", 0.3], SENTADO, "io"], [["y1", 0], SENTADO], [["y1", 0.2], PERILLA, "io"], [["minimo", 0], PERILLA],
        [["minimo", 0.2], SENTADO, "io"], [["asi", -0.05], SENTADO], [["asi", 0.05], PERILLA, "io"], [["clase", 0.2], PERILLA], [["clase", 0.4], SENTADO, "io"]],
      gesto: [[0, "orgullo"], ["sube", "sonrisa"], ["tope", "orgullo"], ["dos", "esfuerzo"], ["baja", "sonrisa"], ["minimo", "orgullo"], ["asi", "sonrisa"]],
      mira: [[0, 0.6, 0], ["pone", 0.6, 0.5], ["tope", 0.6, 0], ["y1", 0.6, 0.5], ["minimo", 0.6, 0]],
      temblor: [[0, 0], [["dos", 0], 0], [["dos", 0.1], 0.5], [["y1", 0], 0.5], [["y1", 0.1], 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, BX - 60]],
      y: [[0, ySentado]],
      oculto: [[-1, ["luego", -0.02]]],
      lean: [[0, 22]],
      bici: [BX, 1650, 55],
      pedal: [[["luego", -0.02], 99]],
      cadencia: [[0, 8]],
      face: [[0, 1]],
      pose: [[0, SENTADO], [["en", -0.2], SENTADO], [["en", 0], PERILLA, "io"], [["medio", 0.2], PERILLA], [["medio", 0.4], SENTADO, "io"],
        [["subela", -0.1], SENTADO], [["subela", 0.1], PERILLA, "io"], [["subela", 0.8], PERILLA], [["subela", 1.0], SENTADO, "io"]],
      gesto: [[0, "sonrisa"], ["pedalea", "esfuerzo"], ["por", "sonrisa"], ["consejo", "esfuerzo"], ["tu", "sonrisa"]],
      mira: [[0, 0.6, 0], ["en", 0.6, 0.5], ["pedalea", 0.6, 0], ["subela", 0.6, 0.5], ["tu", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // la bici: narra todo el rato
      tipo: "biciviva", x: BX, y: 1800, quien: "gym", color: "#1D6BFF", fondo: true, t0: -1, t1: ["luego", -0.01], habla: [[0, 99]],
      resist: [[0, 0.2], [["pone", 0.15], 0.2], [["tope", 0], 1, "io"], [["y1", 0.1], 1], [["baja", 0.1], 0.05, "io"], ...VAIVEN],
      cejas: [[0, 0], ["se", 0], ["tope", -1], ["venga", 0.3], ["dos", -1], ["baja", 1], ["asi", 0.6]],
      mira: [[0, 0], ["se", -1], ["venga", -1], ["minimo", -1], ["asi", 0]],
      temblor: [[0, 0], [["tope", 0], 0], [["tope", 0.2], 0.5], [["baja", 0.1], 0.5], [["baja", 0.2], 0]],
    },
    {
      // la misma bici, ahora con Laura (otra «quien» para los pedales)
      tipo: "biciviva", x: BX, y: 1800, quien: "laura", color: "#1D6BFF", fondo: true, t0: ["luego", -0.01], t1: 99, habla: [[0, 99]],
      resist: [[0, 0.05], [["en", 0], 0.05], [["medio", 0], 0.5, "io"], [["subela", 0], 0.5], [["subela", 0.9], 0.62, "io"]],
      cejas: [[0, 0.6], ["medio", 0], ["por", -0.4], ["consejo", 0], ["tu", 0]],
      mira: [[0, -1], ["por", 0], ["entiende", -1], ["tu", 0]],
    },
    // resistencia a tope: el indicador; al mínimo, las rayas de velocidad; ¡por fin!: corazones
    { tipo: "icono", x: FX + 260, y: 1280, icono: "gauge", color: "#EF4444", size: 100, tiembla: true, deco: true, t0: "tope", t1: ["dos", -0.05] },
    { tipo: "icono", x: FX + 240, y: 1300, icono: "wind", color: "#38BDF8", size: 100, deco: true, t0: "minimo", t1: ["luego", -0.05] },
    { tipo: "icono", x: FX + 240, y: 1300, icono: "heart", color: "#EC4899", size: 90, deco: true, t0: "por", t1: ["consejo", -0.05] },
    { tipo: "icono", x: FX + 330, y: 1220, icono: "heart", color: "#F472B6", size: 70, deco: true, t0: "por", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: A[0], y: 1254, texto: "POV: LA BICI DE SPINNING", icono: "bicycle", color: "#1D6BFF", t0: -1, t1: ["se", -0.25], size: 37, w: 690 },
    { tipo: "pildora", x: B[0], y: 1050, texto: "SE SUBE UNO…", icono: "user", color: "#6B7280", t0: "se", t1: ["pone", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: B[0], y: 1050, texto: "¡RESISTENCIA A TOPE!", icono: "gauge", color: "#EF4444", t0: "pone", t1: ["venga", -0.05], size: 50, w: 800 },
    { tipo: "pildora", x: B[0], y: 1050, texto: "«¡VENGA, CAMPEÓN!»", icono: "trophy", color: "#F59E0B", t0: "venga", t1: ["dos", -0.25], size: 50, w: 740 },
    { tipo: "pildora", x: C[0], y: 1125, texto: "DOS PEDALADAS…", icono: "sneaker-move", color: "#6B7280", t0: "dos", t1: ["y1", -0.05], size: 44, w: 560 },
    { tipo: "pildora", x: C[0], y: 1125, texto: "…¡Y AL MÍNIMO!", icono: "arrow-fat-down", color: "#22C55E", t0: "y1", t1: ["y2", -0.05], size: 44, w: 540 },
    { tipo: "pildora", x: C[0], y: 1125, texto: "¡Y ASÍ TODA LA CLASE!", icono: "repeat", color: "#8B5CF6", t0: "y2", t1: ["luego", -0.25], size: 44, w: 760 },
    { tipo: "pildora", x: L[0], y: 1050, texto: "LUEGO VIENE OTRA…", icono: "user", color: "#DB2777", t0: "luego", t1: ["en", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: L[0], y: 1050, texto: "RESISTENCIA EN MEDIO…", icono: "gauge", color: "#F59E0B", t0: "en", t1: ["y3", -0.05], size: 50, w: 830 },
    { tipo: "pildora", x: L[0], y: 1050, texto: "…¡Y SIN PARAR!", icono: "infinity", color: "#16A34A", t0: "y3", t1: ["por", -0.25], size: 50, w: 600 },
    { tipo: "pildora", x: H[0], y: 1073, texto: "¡POR FIN ALGUIEN…!", icono: "heart", color: "#EC4899", t0: "por", t1: ["entiende", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: H[0], y: 1073, texto: "«¡…QUE ME ENTIENDE!»", icono: "hand-heart", color: "#EC4899", t0: "entiende", t1: ["consejo", -0.25], size: 48, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "elige", icono: "gauge", color: "#F59E0B", texto: "UNA QUE PUEDAS MANTENER", size: 50 },
      { t: "subela", icono: "stairs", color: "#16A34A", texto: "SÚBELA POCO A POCO", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿LA SUBES O LA BAJAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la subo… un poquito!" },

  sfx: [
    ["bici", "pop-1", -14, "la bici"],
    ...["se", "dos", "luego", "por"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["sube", 0.6], "golpe-madera", -18, "se sienta"],
    ["tope", "crujido", -15, "resistencia a tope"],
    ["venga", "campanilla", -16, "¡venga, campeón!"],
    ["baja", "whoosh-2", -15, "al mínimo"],
    ...VAIVEN.map(([w], k) => [w, k % 2 ? "whoosh-1" : "click-2", -18, "sube y baja"]),
    ["medio", "click-2", -15, "resistencia en medio"],
    ["por", "campanilla", -15, "¡por fin!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["elige", "pop-2", -14, "fila"],
    ["subela", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
