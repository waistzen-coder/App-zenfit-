// Vídeo viral 19: «El día de pierna». El meme clásico del gimnasio: pecho, brazos, pecho otra vez… y el jueves,
// día de pierna, al flaco le duele la rodilla. Resultado: arriba un armario, abajo dos palillos (el torso crece
// y las piernas se quedan igual). «No te saltes el día de pierna».
const reps = (clave, desde, n, cada = 0.42) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);
const curls = (clave, desde, n, cada = 0.3) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "flexR" : "flex", "io"]);

export default {
  numero: 19,
  sinMarcador: true,
  palabras: {
    lunes: ["Lunes"], martes: ["Martes"], miercoles: ["Miércoles"], jueves: ["Jueves"], pierna1: ["pierna", 1], y: ["y"],
    duele: ["duele"], rodilla: ["rodilla"], viernes: ["Viernes"], frio: ["frío"], sabado: ["Sábado"], cansado: ["cansado"],
    resultado: ["Resultado"], arriba: ["arriba"], armario: ["armario"], abajo: ["Abajo"], palillos: ["palillos"], no: ["No"],
    saltes: ["saltes"], etiqueta: ["Etiqueta"], salta: ["salta"], fin: ["salta", 1, "fin"],
  },
  clave: ["pecho", "brazos", "pierna", "rodilla", "frio", "cansado", "armario", "palillos", "saltes", "etiqueta"],

  cam: [
    [0, 3450, 1500, 1.3],
    [["resultado", -0.2], 3450, 1498, 1.32, "s"],
    [["resultado", 0.3], 3450, 1430, 1.05, "io3"],
    [["etiqueta", -0.25], 3450, 1428, 1.07, "s"],
    [["etiqueta", 0.15], 3450, 1150, 0.97, "io3"],
    [["fin", 0.5], 3450, 1149, 0.99, "s"],
  ],
  sacudidas: [["armario", 0.1, 8]],

  actores: {
    flaco: {
      m: 0,
      piernas: 0,
      mK: [[0, 0], ["arriba", 0], [["arriba", 0.7], 1.7, "back"]],
      x: [[0, 3450], [["y", 0], 3450], [["y", 0.5], 4400, "i"], [["duele", -0.6], 4400], [["duele", 0], 3450, "o"]],
      face: [[0, -1], [["y", 0], 1], [["duele", -0.6], -1]],
      trota: [[["y", 0], ["y", 0.5]]],
      pose: [
        ...reps("lunes", 0.05, 2), [["martes", -0.05], "pecho"], ...curls("martes", 0.05, 3), ...reps("miercoles", 0.05, 3),
        [["jueves", -0.05], "pecho"], [["jueves", 0.15], "miedo", "back"], [["duele", 0], "miedo"], [["duele", 0.2], "suplica", "io"],
        [["viernes", 0], "suplica"], [["viernes", 0.2], "cruzados", "io"], [["sabado", 0], "cruzados"], [["sabado", 0.2], "reposo", "io"],
        [["arriba", 0], "reposo"], [["arriba", 0.3], "flex", "back"],
      ],
      gesto: [[0, "esfuerzo"], ["martes", "orgullo"], ["miercoles", "esfuerzo"], ["jueves", "miedo"], ["duele", "pena"], ["viernes", "pena"], ["sabado", "dormido"], ["arriba", "orgullo"], ["etiqueta", "sonrisa"]],
      ojos: [[0, 1], [["sabado", 0], 1], [["sabado", 0.2], 0.06], [["resultado", 0], 0.06], [["resultado", 0.2], 1]],
      temblor: [[0, 0], [["viernes", 0], 0], [["viernes", 0.2], 0.8], [["sabado", 0], 0.8], [["sabado", 0.2], 0], [["palillos", 0], 0], [["palillos", 0.2], 0.7], [["no", 0.5], 0.7], [["no", 0.8], 0]],
      lean: [[0, 0], [["duele", 0], 10], [["viernes", 0], 0, "io"]],
      mira: [[0, 0.4, -0.8], ["jueves", 0.9, 0], ["duele", 0.3, 0.6], ["arriba", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "barra", quien: "flaco", t0: -1, t1: ["martes", -0.05], discos: 4 },
    { tipo: "barra", quien: "flaco", t0: "miercoles", t1: ["jueves", 0], discos: 4 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "LUNES: PECHO", icono: "barbell", color: "#1D6BFF", t0: -1, t1: ["martes", -0.05], size: 46 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "MARTES: BRAZOS", icono: "barbell", color: "#1D6BFF", t0: "martes", t1: ["miercoles", -0.05], size: 46 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "MIÉRCOLES: PECHO", icono: "barbell", color: "#1D6BFF", t0: "miercoles", t1: ["jueves", -0.05], size: 44 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "JUEVES: PIERNA", icono: "warning", color: "#EF4444", t0: "jueves", t1: ["duele", -0.05], size: 46 },
    { tipo: "bocadillo", quien: "flaco", cola: "der", dx: -60, dy: 90, t0: "duele", t1: ["viernes", -0.1], lineas: ["¡AY, MI RODILLA!"], size: 44 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "VIERNES: HACE FRÍO", icono: "thermometer-cold", color: "#1D6BFF", t0: "viernes", t1: ["sabado", -0.05], size: 42 },
    { tipo: "pildora", x: 3450, y: 1110, texto: "SÁBADO: CANSADO", icono: "bed", color: "#6D5BD0", t0: "sabado", t1: ["resultado", -0.05], size: 44 },
    { tipo: "zzz", quien: "flaco", dx: 120, dy: 170, t0: ["sabado", 0.2], t1: ["resultado", 0] },
    { tipo: "pildora", x: 3450, y: 1000, texto: "ARRIBA: ARMARIO", icono: "check-circle", color: "#22C55E", t0: "armario", t1: ["no", -0.05], size: 48 },
    { tipo: "pildora", x: 3450, y: 1650, texto: "ABAJO: PALILLOS", icono: "x-circle", color: "#EF4444", t0: "palillos", t1: ["etiqueta", -0.1], size: 48 },
  ],
  cta: { t: ["etiqueta", -0.05], siguenos: "salta", x: 3450, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@piernas_de_palillo" },

  sfx: [
    [0.3, "disco-metal", -16, "rep"],
    ["martes", "punch", -15, "brazos"],
    [["miercoles", 0.3], "disco-metal", -16, "rep"],
    ["jueves", "boing", -14, "día de pierna"],
    ["y", "whoosh-2", -12, "huye"],
    ["duele", "pop-3", -13, "¡ay, mi rodilla!"],
    ["viernes", "whoosh-3", -15, "frío"],
    ["sabado", "pop-2", -15, "cansado"],
    ["arriba", "golpe-climax", -13, "crece", 1.4],
    ["palillos", "boing", -14, "palillos"],
    [["etiqueta", -0.3], "whoosh-3", -13, "llamada"],
    [["salta", 0.1], "pop-1", -13, "la mano"],
    [["salta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
