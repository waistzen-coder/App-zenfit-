// Vídeo viral 181: «Tipos de gente del gym · Nº 37: el que monta una nube de tiza en cada serie». Narración de documental.
// El ejemplar (Rubén) mete las manos en el cubo de tiza («cuboTiza», nuevo en el motor común), da una palmada… y desaparece
// dentro de una nube blanca («polvareda», también nueva). Cuando se despeja, el gym entero está blanco (un velo blanco por
// encima de todo). Laura: «¿Vas a entrenar… o a nevar?». «¡Es para agarrar mejor!». Consejo: un poco de tiza basta, y
// frótate las manos encima del cubo, sin palmadas (y lo hace así). Sin promesas de salud: el consejo es solo de uso.
const SUELO = 1800;
const TX = 3800; // el cubo de tiza
const RX = TX - 140; // Rubén, delante del cubo (de cara a la derecha)
const LX = TX + 330; // Laura, al otro lado del cubo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [TX - 60, 1350, 1.15]; // presentación: el ejemplar y el cubo
const W = [TX - 100, 1370, 1.22]; // el ejemplar, más cerca
const D = [TX + 95, 1370, 1.18]; // con Laura
const CX = TX + 70; // el consejo
// los brazos (el izquierdo, con el signo al revés)
const METE = { aL: -50, eL: -10, aR: 50, eR: 10 }; // las manos en el cubo (inclinado)
const ARRIBA = { aL: -60, eL: -80, aR: 60, eR: 80 }; // las manos delante, abiertas (antes de la palmada)
const PALMA = { aL: -80, eL: -40, aR: 80, eR: 40 }; // ¡palmada!
const FROTA = { aL: -30, eL: -60, aR: 30, eR: 60 }; // frotándose las manos encima del cubo
const FROTA2 = { aL: -26, eL: -74, aR: 26, eR: 74 };
const frota = (w, d0, d1) => {
  const k = [];
  for (let d = d0, n = 0; d < d1; d += 0.14, n++) k.push([[w, +d.toFixed(2)], n % 2 ? FROTA2 : FROTA, "io"]);
  return k;
};

export default {
  numero: 181,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], el1: ["el", 1], en1: ["en", 1], observen: ["Observen"], mete: ["Mete"], cubo1: ["cubo", 1], da: ["da"], palmada: ["palmada"],
    y2: ["y", 2], desaparece: ["desaparece"], cuando: ["Cuando"], despeja: ["despeja"], el3: ["el", 3], blanco: ["blanco"], vas: ["Vas"], o: ["o"],
    nevar: ["nevar"], es: ["Es"], agarrar: ["agarrar"], consejo: ["Consejo"], poco: ["poco"], basta: ["basta"], y3: ["y", 3], frotate: ["frótate"],
    sin: ["sin"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "siete", "nube", "tiza", "serie", "ejemplar", "mete", "manos", "cubo", "palmada", "desaparece", "despeja", "blanco",
    "entrenar", "nevar", "agarrar", "mejor", "consejo", "poco", "basta", "frotate", "palmadas", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["cuando", -0.01], W),
    ...plano("cuando", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["palmada", 0.1], 0.06, 3]],

  actores: {
    ruben: {
      m: 0.6,
      x: [[0, RX]],
      face: [[0, 1]],
      lean: [[0, 0], [["mete", 0], 0], [["mete", 0.3], 22, "io"], [["cubo1", 0.1], 22], [["da", 0], 0, "io"],
        [["poco", -0.2], 0], [["poco", 0.1], 22, "io"], [["sin", 0.6], 22], [["conoces", 0.1], 0, "io"]],
      pose: [[0, "reposo"], [["mete", 0], "reposo"], [["mete", 0.3], METE, "io"], [["cubo1", 0.1], METE], [["da", 0], ARRIBA, "io"],
        [["palmada", 0], ARRIBA], [["palmada", 0.1], PALMA, "i"], [["palmada", 0.4], PALMA], [["cuando", 0], "reposo", "io"],
        [["es", -0.1], "reposo"], [["es", 0.15], "flex", "io"], [["agarrar", 0.8], "flex"], [["consejo", -0.01], "flex"], ["consejo", "reposo", "step"],
        [["poco", -0.2], "reposo"], [["poco", 0.1], METE, "io"], [["basta", 0.1], METE], [["y3", 0], FROTA, "io"], ...frota("frotate", 0, 1.8),
        [["sin", 0.6], FROTA], [["conoces", 0.1], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], ["mete", "esfuerzo"], ["palmada", "orgullo"], ["cuando", "sonrisa"], ["vas", "ceja"],
        ["es", "orgullo"], ["consejo", "neutro"], ["frotate", "sonrisa"]],
      mira: [[0, 0.6, 0], ["mete", 0.6, 0.7], ["da", 0.6, 0], ["vas", 0.6, 0.1], ["poco", 0.6, 0.7], ["conoces", 0.6, 0]],
      habla: [[["es", -0.05], ["agarrar", 0.9]]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4700], [["cuando", 0], 4700], [["blanco", 0], LX, "lin"]],
      sinPasos: [[-1, ["cuando", -0.02]]],
      face: [[0, -1]],
      oculto: [[-1, ["cuando", -0.02]]],
      habla: [[["vas", -0.05], ["nevar", 0.5]]],
      pose: [[0, "reposo"], [["vas", -0.1], "reposo"], [["vas", 0.15], "explica", "io"], [["o", 0], "explica"], [["o", 0.2], "cruzados", "io"],
        [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["vas", "ceja"], ["es", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["vas", 0.6, 0.2], ["consejo", 0.6, 0.5]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "cuboTiza", x: TX, y: SUELO, fondo: true, t0: -1 },
    // la nube de la palmada, que tapa al ejemplar; y el velo blanco por encima de todo cuando se despeja
    { tipo: "polvareda", x: RX + 40, y: 1415, r: 360, opacidad: 1, t0: "palmada", t1: ["el3", 0], nivel: [[0, 0], [["palmada", 0.08], 0], [["palmada", 0.4], 1, "o"], [["cuando", 0], 1], [["despeja", 0.6], 0, "io"]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#FFFFFF", t0: -1, nivel: [[0, 0], [["despeja", 0.1], 0], [["despeja", 0.6], 0.5, "io"], [["consejo", -0.01], 0.5], ["consejo", 0, "step"]] },
    // en el consejo, una nubecilla encima del cubo (el polvo se queda ahí)
    { tipo: "polvareda", x: TX - 10, y: 1460, r: 90, t0: "frotate", t1: ["conoces", 0.3], nivel: [[0, 0], [["frotate", 0], 0], [["frotate", 0.4], 0.7, "o"], [["sin", 0.6], 0.7], [["conoces", 0.25], 0, "io"]] },
    { tipo: "icono", x: RX - 190, y: 1300, icono: "hand-palm", color: "#F59E0B", size: 90, deco: true, t0: "mete", t1: ["da", -0.05] },
    { tipo: "icono", x: RX - 190, y: 1300, icono: "hands-clapping", color: "#F97316", size: 90, tiembla: true, deco: true, t0: "da", t1: ["y2", -0.05] },
    { tipo: "icono", x: LX + 10, y: 1120, icono: "snowflake", color: "#38BDF8", size: 90, tiembla: true, deco: true, t0: "nevar", t1: ["es", -0.05] },
    { tipo: "icono", x: RX + 120, y: 1155, icono: "hand-fist", color: "#F97316", size: 90, tiembla: true, deco: true, t0: "agarrar", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1010, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 46, w: 780 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "Nº 37", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["el1", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "MONTA UNA NUBE DE TIZA…", icono: "cloud-fog", color: "#6B7280", t0: "el1", t1: ["en1", -0.05], size: 44, w: 780 },
    { tipo: "pildora", x: T[0], y: 1010, texto: "…¡EN CADA SERIE!", icono: "repeat", color: "#F97316", t0: "en1", t1: ["observen", -0.25], size: 50, w: 640 },
    { tipo: "pildora", x: W[0], y: 1035, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["mete", -0.05], size: 46, w: 740 },
    { tipo: "pildora", x: W[0], y: 1035, texto: "MANOS EN EL CUBO…", icono: "hand-palm", color: "#F59E0B", t0: "mete", t1: ["da", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: W[0], y: 1035, texto: "…UNA PALMADA…", icono: "hands-clapping", color: "#F97316", t0: "da", t1: ["y2", -0.05], size: 48, w: 600 },
    { tipo: "pildora", x: W[0], y: 1035, texto: "…¡Y DESAPARECE!", icono: "cloud-fog", color: "#6B7280", t0: "y2", t1: ["cuando", -0.25], size: 48, w: 640 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "CUANDO SE DESPEJA…", icono: "eye", color: "#1D6BFF", t0: "cuando", t1: ["el3", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "…¡TODO BLANCO!", icono: "snowflake", color: "#38BDF8", t0: "el3", t1: ["vas", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "«¿ENTRENAR… O NEVAR?»", icono: "snowflake", color: "#DB2777", t0: "vas", t1: ["es", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: D[0], y: 1030, texto: "«¡PARA AGARRAR MEJOR!»", icono: "hand-fist", color: "#F97316", t0: "es", t1: ["consejo", 0.1], size: 43, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "poco", icono: "hand-palm", color: "#F59E0B", texto: "UN POCO DE TIZA BASTA", size: 52 },
      { t: "frotate", icono: "arrows-clockwise", color: "#1D6BFF", texto: "FRÓTATE ENCIMA DEL CUBO", size: 50 },
      { t: "sin", icono: "prohibit", color: "#EF4444", texto: "SIN PALMADAS", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_tiza" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 37"],
    ...["observen", "cuando"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["mete", 0.3], "pop-3", -18, "las manos en el cubo"],
    [["palmada", 0.1], "punch", -13, "¡palmada!"],
    [["palmada", 0.15], "whoosh-1", -16, "la nube"],
    ["despeja", "whoosh-2", -20, "se despeja"],
    ["nevar", "campanilla", -18, "¿a nevar?"],
    ["es", "boing", -17, "¡es para agarrar mejor!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["poco", "pop-2", -14, "fila"],
    ["frotate", "pop-2", -14, "fila"],
    ["sin", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
