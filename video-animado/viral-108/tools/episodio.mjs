// Vídeo viral 108: «POV: eres la mancuerna de 20 kg (nadie te devuelve a tu sitio)». Habla la mancuerna. Su sitio es
// el hueco del estante, pero lleva tres días en el suelo (con telaraña). Rubén la usa, la suelta y se va. Laura, en el
// estante: «¿Alguien ha visto la de veinte?». «¡Aquí abajo! ¡En el suelo!». Y por fin la coge y la devuelve a su sitio:
// ¡en casa! Consejo: cuando termines, devuelve el material a su sitio. Sin promesas de salud.
// El estante es el objeto «mancuernero»: la de 20 kg encaja en el hueco de la derecha de la balda de arriba.
// El interior del gimnasio va de x 2800 a 4500: el estante (paso 300) ocupa 2800–3770 y la mancuerna está en el suelo a la derecha.
const RX = 3270, PASO = 300; // el estante (huecos en RX - 300, RX y RX + 300)
const HUECO = [RX + PASO, 1500]; // su sitio
const MX = 4080; // la mancuerna, tirada en el suelo
const LX = 3700; // Laura, junto al estante
const LP = HUECO[0] + 100; // donde se pone Laura para dejarla en el hueco (de cara a la izquierda, la mancuerna 100 px delante)
const SUJETA = { aL: -70, eL: -30, aR: 70, eR: 30 }; // con las dos manos delante del pecho
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [MX + 16, 1650, 1.6]; // la mancuerna en el suelo, de cerca
const R = [3285, 1500, 1.0]; // el estante entero
const C = [MX - 40, 1500, 1.2]; // Rubén la usa
const L = [3480, 1450, 1.15]; // Laura, buscándola
const A2 = [MX + 80, 1650, 1.6];
const P = [MX - 60, 1520, 1.15]; // Laura llega y la coge
const H = [3600, 1480, 1.1]; // de vuelta en su sitio
const CX = 3500;

export default {
  numero: 108,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], veinte: ["veinte"], veinte2: ["veinte", 2], mi: ["Mi"], mi2: ["mi", 2], hueco: ["hueco"], pero: ["pero"], tres: ["tres"], dias: ["días"], me1: ["Me"], usan: ["usan"],
    sueltan: ["sueltan"], y1: ["y", 1], van: ["van"], alguien: ["Alguien"], aqui: ["Aquí"], abajo: ["abajo"], suelo2: ["suelo", 2], y2: ["Y", 2],
    coge: ["coge"], devuelve: ["devuelve"], en3: ["En", 3], consejo: ["Consejo"], cuando: ["cuando"], devuelve2: ["devuelve", 2], tu: ["Tú"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "mancuerna", "veinte", "kilos", "sitio", "hueco", "estante", "tres", "dias", "suelo", "usan", "sueltan", "van", "visto",
    "abajo", "coge", "devuelve", "casa", "consejo", "termines", "material", "devuelves", "comenta"],

  cam: [
    ...plano(0, ["mi", -0.01], A, true),
    ...plano("mi", ["pero", -0.01], R),
    ...plano("pero", ["me1", -0.01], A2),
    ...plano("me1", ["alguien", -0.01], C),
    ...plano("alguien", ["aqui", -0.01], L),
    ...plano("aqui", ["y2", -0.01], A2),
    [["y2", 0.4], P[0], P[1], P[2], "io3"],
    [["devuelve", -0.01], P[0], P[1] - 4, P[2] * 1.03, "s"],
    ...plano("devuelve", ["consejo", -0.25], H),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", 0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["sueltan", 0.25, 3]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, MX + 170], [["van", 0], MX + 170], [["van", 1.1], 4900, "lin"]],
      face: [[0, -1], ["van", 1]],
      oculto: [[0, ["me1", -0.02]], [["van", 1.2], null]],
      trota: [[["van", 0], ["van", 1.1]]],
      pose: [[0, "reposo"], [["me1", 0], "reposo"], [["usan", 0.1], SUJETA, "io"], [["sueltan", 0], SUJETA], [["sueltan", 0.15], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["usan", "esfuerzo"], ["sueltan", "sonrisa"], ["van", "orgullo"]],
      mira: [[0, 0.6, 0.6], ["sueltan", 0.6, 0.2], ["van", 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, LX], [["suelo2", 0.1], LX], [["y2", 0.15], MX - 200, "io"], [["coge", 0.35], MX - 200], [["mi2", -0.05], LP, "io"], [["mi2", 0.3], LP], [["en3", 0.1], LP + 200, "io"]],
      face: [[0, -1], ["aqui", 1], [["coge", 0.35], -1]],
      oculto: [[0, ["alguien", -0.02]]],
      trota: [[["suelo2", 0.1], ["y2", 0.15]]],
      habla: [["alguien", ["veinte2", 0.5]]],
      pose: [[0, "reposo"], [["alguien", 0], "reposo"], [["alguien", 0.2], "brazos", "back"], [["veinte2", 0.3], "brazos"], [["veinte2", 0.6], "reposo", "io"],
        [["coge", 0], "reposo"], [["coge", 0.2], SUJETA, "io"], [["mi2", 0.2], SUJETA], [["mi2", 0.45], "reposo", "io"], [["en3", 0], "reposo"],
        [["en3", 0.2], "arriba", "back"], [["consejo", 0], "arriba"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["aqui", "wow"], ["y2", "sonrisa"], ["en3", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, -0.2], ["aqui", 0.6, 0.6], ["coge", 0.6, 0.4], ["devuelve", 0.9, 0.1], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "mancuernero", x: RX, paso: PASO, t0: -1, filas: [["10 KG", "12 KG", "14 KG"], ["16 KG", "18 KG", null]] },
    { tipo: "telarana", x: MX + 40, y: 1690, r: 90, t0: "dias", t1: ["me1", -0.05] },
    {
      tipo: "mancuernavivo", x: MX, y: 1800, s: 0.45, kg: "20 KG", t0: -1,
      habla: [[0, ["alguien", -0.05]], ["aqui", ["y2", -0.05]], ["y2", "fin"]],
      mira: [[0, 0], ["mi", -1], ["pero", 0], ["me1", 1], ["van", 1], ["alguien", -1], ["aqui", -1], ["y2", -1], ["devuelve", 1], ["consejo", 0]],
      cejas: [[0, 0], ["pero", -0.6], ["usan", 0.3], ["sueltan", -1], ["van", -0.6], ["aqui", 0.8], ["y2", 0.3], ["en3", 0]],
      yk: [[0, 0], [["me1", 0], 0], [["usan", 0.15], -330, "io"], [["sueltan", 0], -330], [["sueltan", 0.25], 0, "lin"],
        [["aqui", 0], 0], [["aqui", 0.12], -40, "o"], [["aqui", 0.28], 0, "lin"], [["abajo", 0], 0], [["abajo", 0.12], -40, "o"], [["abajo", 0.28], 0, "lin"],
        [["suelo2", 0], 0], [["suelo2", 0.12], -40, "o"], [["suelo2", 0.28], 0, "lin"],
        [["coge", 0], 0], [["coge", 0.3], -330, "io"], [["mi2", -0.05], -330], [["mi2", 0.2], HUECO[1] - 1800, "io"]],
      xk: [[0, 0], [["me1", 0], 0], [["usan", 0.15], 50, "io"], [["sueltan", 0], 50], [["sueltan", 0.25], 0, "lin"],
        [["coge", 0], 0], [["coge", 0.3], -82, "io"], [["coge", 0.34], -82], [["coge", 0.35], MX - 200 - 100 - MX, "step"], [["mi2", -0.05], LP - 100 - MX, "io"]],
      temblor: [[0, 0], [["sueltan", 0.25], 0], [["sueltan", 0.3], 0.6], [["sueltan", 0.7], 0], [["dias", 0], 0], [["dias", 0.1], 0.2], [["me1", -0.05], 0.2], ["me1", 0]],
    },
    { tipo: "icono", x: HUECO[0], y: 1300, icono: "arrow-fat-down", color: "#1D6BFF", size: 110, deco: true, t0: "hueco", t1: ["pero", -0.05] },
    { tipo: "brillos", x: HUECO[0] + 20, y: 1420, t0: "en3", t1: ["consejo", 0.3] },
    { tipo: "pildora", x: A[0], texto: "POV: LA DE 20 KG", icono: "barbell", color: "#1D6BFF", t0: -1, t1: ["mi", -0.02], size: 30, w: 440, y: 1420 },
    { tipo: "pildora", x: R[0], y: 1080, texto: "MI SITIO", icono: "house", color: "#16A34A", t0: "mi", t1: ["pero", -0.05], size: 56, w: 420 },
    { tipo: "pildora", x: A2[0], y: 1420, texto: "3 DÍAS EN EL SUELO", icono: "calendar-x", color: "#EF4444", t0: "tres", t1: ["me1", -0.05], size: 32, w: 520 },
    { tipo: "pildora", x: C[0], y: 1180, texto: "ME USAN, ME SUELTAN…", icono: "barbell", color: "#6B7280", t0: "me1", t1: ["y1", -0.05], size: 44, w: 740 },
    { tipo: "pildora", x: C[0], y: 1180, texto: "…Y SE VAN", icono: "person-simple-walk", color: "#EF4444", t0: "y1", t1: ["alguien", -0.05], size: 44, w: 420 },
    { tipo: "pildora", x: L[0], y: 1130, texto: "¿ALGUIEN HA VISTO LA DE 20?", icono: "magnifying-glass", color: "#DB2777", t0: "alguien", t1: ["aqui", -0.05], size: 42, w: 780 },
    { tipo: "pildora", x: A2[0], y: 1420, texto: "¡AQUÍ ABAJO!", icono: "arrow-fat-down", color: "#1D6BFF", t0: "aqui", t1: ["y2", -0.05], size: 32, w: 400 },
    { tipo: "pildora", x: H[0] - 60, y: 1100, texto: "¡EN CASA!", icono: "house", color: "#16A34A", t0: "en3", t1: ["consejo", 0.3], size: 44, w: 420 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: ["tu", 0.6], cierra: ["tu", 0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cuando", icono: "check-circle", color: "#16A34A", texto: "CUANDO TERMINES…", size: 54 },
      { t: "devuelve2", icono: "house", color: "#1D6BFF", texto: "DEVUÉLVELO A SU SITIO", size: 54 },
    ],
  },
  cta: { t: ["tu", 0.35], siguenos: "comenta", x: CX, y: 892, titulo: "¿LO DEVUELVES SIEMPRE?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡siempre a su sitio!" },

  sfx: [
    ["veinte", "pop-2", -14, "20 kg"],
    ...["mi", "pero", "me1", "alguien", "aqui", "devuelve"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["hueco", "pop-1", -15, "el hueco"],
    ["tres", "pop-3", -15, "3 días"],
    [["usan", 0.1], "pop-2", -15, "la coge"],
    [["sueltan", 0.25], "golpe-madera", -12, "la suelta"],
    ["van", "pop-3", -16, "y se van"],
    ["alguien", "pop-1", -15, "¿alguien la ha visto?"],
    ["aqui", "boing", -15, "¡aquí abajo!"],
    [["coge", 0.2], "pop-2", -15, "la coge"],
    [["mi2", 0.2], "golpe-madera", -14, "en su hueco"],
    ["en3", "campanilla", -14, "¡en casa!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cuando", "pop-2", -14, "fila"],
    ["devuelve2", "pop-2", -14, "fila"],
    [["tu", 0.25], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
