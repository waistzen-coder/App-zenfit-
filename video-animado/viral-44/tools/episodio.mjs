// Vídeo viral 44: «POV: eres el espejo del gimnasio». El espejo (con cara) cuenta lo que ha visto: el que se hace
// cuarenta fotos entre serie y serie, el que se mira el bíceps en cada repetición y el que lo usa para peinarse y
// se va sin entrenar. Consejo: el espejo es para corregir la técnica. Sin declaraciones de salud.
const entra = (clave, sale, x) => [[0, 4900], [[clave, -0.45], 4900], [[clave, 0.25], x, "o"], [[sale, -0.3], x], [[sale, 0.3], 4900, "i"]];
const curls = (clave, desde, n, cada = 0.4) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "reposo" : "bicep", k % 2 ? "io" : "back"]);

export default {
  numero: 44,
  sinMarcador: true,
  palabras: {
    soy: ["Soy"], espejo: ["espejo"], todo: ["todo"], l2: ["El", 2], cuarenta: ["cuarenta"], fotos: ["fotos"], serie: ["serie", 2],
    l3: ["El", 3], mira: ["mira"], biceps: ["bíceps"], repeticion: ["repetición"], y4: ["Y", 3], peinarse: ["peinarse"], va: ["va"],
    entrenar: ["entrenar"], consejo: ["Consejo"], tecnica: ["técnica"], cola: ["cola"], cual: ["Cuál"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["espejo", "todo", "fotos", "biceps", "repeticion", "peinarse", "entrenar", "consejo", "tecnica", "cola", "comenta"],

  cam: [
    [0, 3600, 1400, 1.0],
    [["l2", -0.02], 3600, 1396, 1.04, "s"],
    [["l2", 0], 3640, 1400, 1.1, "step"],
    [["consejo", -0.25], 3640, 1398, 1.13, "s"],
    [["consejo", 0.2], 3640, 1390, 0.95, "io3"],
    [["cual", -0.3], 3640, 1388, 0.96, "s"],
    [["cual", 0.1], 3640, 1150, 0.97, "io3"],
    [["fin", 0.5], 3640, 1149, 0.99, "s"],
  ],

  actores: {
    comp: {
      m: 0.25,
      x: [...entra("l2", "l3", 3840), [["consejo", 0], 4900], [["consejo", 0.4], 3830, "o"]],
      face: [[0, -1]],
      trota: [[["l2", -0.45], ["l2", 0.25]], [["l3", -0.3], ["l3", 0.3]], [["consejo", 0], ["consejo", 0.4]]],
      pose: [[0, "telefono"]],
      gesto: [[0, "orgullo"], ["consejo", "neutro"]],
      mira: [[0, -0.6, 0.5], ["consejo", -0.9, 0]],
    },
    ruben: {
      m: 0.45,
      x: [...entra("l3", "y4", 3860), [["consejo", 0], 4900], [["consejo", 0.4], 4020, "o"]],
      face: [[0, -1]],
      trota: [[["l3", -0.45], ["l3", 0.25]], [["y4", -0.3], ["y4", 0.3]], [["consejo", 0], ["consejo", 0.4]]],
      pose: [[0, "reposo"], ...curls("biceps", 0, 4), [["consejo", 0], "reposo"]],
      gesto: [[0, "orgullo"], ["consejo", "neutro"]],
      mira: [[0, -0.9, 0]],
    },
    gym: {
      m: 0.5,
      x: [...entra("y4", "va", 3860), [["consejo", 0], 4900], [["consejo", 0.4], 4200, "o"]],
      face: [[0, -1], [["va", -0.3], 1], ["consejo", -1]],
      trota: [[["y4", -0.45], ["y4", 0.25]], [["va", -0.3], ["va", 0.3]], [["consejo", 0], ["consejo", 0.4]]],
      pose: [[0, "reposo"], [["peinarse", 0], "reposo"], [["peinarse", 0.2], "toalla", "back"], [["va", -0.35], "toalla"], [["va", -0.2], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["peinarse", "orgullo"], ["consejo", "neutro"]],
      mira: [[0, -0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    {
      tipo: "espejo", x: 3440, y: 1640, t0: -1,
      cejas: [[0, 0], ["l2", -0.5], ["l3", 1], ["y4", -0.3], ["entrenar", 1], ["consejo", 0], ["cola", -0.3], ["cual", 0]],
      mira: [[0, 0], ["l2", 1], ["consejo", 0], ["cola", 1], ["cual", 0]],
    },
    { tipo: "prop", que: "movil", quien: "comp", t0: -1 },
    { tipo: "flash", x: 3700, y: 1250, t0: "cuarenta" },
    { tipo: "flash", x: 3700, y: 1250, t0: "fotos" },
    { tipo: "pildora", x: 3600, y: 930, texto: "POV: ERES EL ESPEJO", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["l2", -0.05], size: 44 },
    { tipo: "pildora", x: 3640, y: 950, texto: "40 FOTOS", icono: "camera", color: "#D946EF", t0: "cuarenta", t1: ["l3", -0.05], size: 50 },
    { tipo: "pildora", x: 3640, y: 950, texto: "CADA REPETICIÓN", icono: "barbell", color: "#F59E0B", t0: "repeticion", t1: ["y4", -0.05], size: 44 },
    { tipo: "pildora", x: 3640, y: 950, texto: "ENTRENO: 0", icono: "x-circle", color: "#EF4444", t0: "entrenar", t1: ["consejo", -0.05], size: 50 },
  ],
  tarjeta: {
    x: 3140, y: 874, w: 1000, t0: "consejo", hasta: "cual", cierra: ["cual", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "tecnica", icono: "check-circle", color: "#16A34A", texto: "MÍRAME PARA LA TÉCNICA", size: 50 },
      { t: "cola", icono: "users-three", color: "#1D6BFF", texto: "LO DEMÁS… TIENE COLA", size: 52 },
    ],
  },
  cta: { t: ["cual", -0.05], siguenos: "comenta", x: 3640, y: 872, titulo: "¿CUÁL ERES TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el de las 40 fotos!" },

  sfx: [
    ["espejo", "campanilla", -15, "espejo"],
    ["l2", "whoosh-2", -16, "entra el de las fotos"],
    ["cuarenta", "camara", -10, "foto"],
    ["fotos", "camara", -10, "foto"],
    ["l3", "whoosh-2", -16, "entra el del bíceps"],
    ["repeticion", "pop-3", -14, "cada repetición"],
    ["y4", "whoosh-2", -16, "entra el que se peina"],
    ["va", "whoosh-1", -15, "se va"],
    ["entrenar", "boing", -14, "sin entrenar"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cola", "pop-2", -14, "tengo cola"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
