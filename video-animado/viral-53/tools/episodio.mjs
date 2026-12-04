// Vídeo viral 53: «Tipos de gente del gym · Nº 11: el que lo estrena todo el primer día». Narración de documental.
// El novato llega con guantes, cinturón y cascos nuevos… y la etiqueta de las zapatillas todavía puesta; tarda veinte
// minutos en prepararse para una serie de diez. Consejo: no hace falta tenerlo todo el primer día, lo que cuenta es
// volver mañana. Sin declaraciones de salud.
const at = (c, d) => (typeof c === "number" ? c + d : [c, d]);
const reps = (clave, desde, n, cada = 0.45) => Array.from({ length: n * 2 }, (_, k) => [at(clave, desde + k * cada), k % 2 ? "brazos" : "pecho", "io"]);
const publico = (x, m) => ({
  m, x: [[0, x]], face: [[0, 1]],
  pose: [[0, "reposo"], [["veinte", 0], "reposo"], [["veinte", 0.2], "cruzados", "back"], [["consejo", 0], "cruzados"], [["consejo", 0.25], "reposo", "io"]],
  gesto: [[0, "neutro"], ["estrena", "ceja"], ["veinte", "cansado"], ["serie", "wow"], ["consejo", "sonrisa"]],
  mira: [[0, 0.9, 0], ["consejo", 0.6, 0.1]],
});

export default {
  numero: 53,
  sinMarcador: true,
  ropa: { comp: { cascos: "#22C55E" } },
  palabras: {
    gym1: ["gym"], once: ["once"], estrena: ["estrena"], aqui: ["Aquí"], guantes: ["guantes"], cinturon: ["cinturón"], cascos: ["cascos"],
    y3: ["Y", 1], etiqueta: ["etiqueta"], zapatillas: ["zapatillas"], puesta: ["puesta"], tarda: ["Tarda"], veinte: ["veinte"],
    minutos: ["minutos"], serie: ["serie"], diez: ["diez"], consejo: ["Consejo"], falta: ["falta"], volver: ["volver"], manana: ["mañana"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "once", "estrena", "guantes", "cinturon", "cascos", "etiqueta", "zapatillas", "veinte", "minutos", "serie", "diez", "consejo", "volver", "manana", "etiquetalo"],

  cam: [
    [0, 3840, 1470, 1.1],
    [["aqui", -0.02], 3840, 1468, 1.13, "s"],
    [["aqui", 0], 4020, 1420, 1.4, "step"],
    [["y3", -0.02], 4020, 1416, 1.45, "s"],
    [["y3", 0], 4020, 1740, 2.4, "step"],
    [["tarda", -0.02], 4020, 1736, 2.46, "s"],
    [["tarda", 0], 3840, 1470, 1.1, "step"],
    [["consejo", -0.25], 3840, 1468, 1.13, "s"],
    [["consejo", 0.2], 3800, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3800, 1390, 0.96, "s"],
    [["conoces", 0.15], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],
  sacudidas: [["etiqueta", 0.05, 5]],

  actores: {
    comp: {
      m: 0.25,
      x: [[0, 4020]],
      face: [[0, -1], ["serie", 1], ["consejo", -1]],
      pose: [[0, "reposo"], [["guantes", 0], "reposo"], [["guantes", 0.15], "manos", "back"], [["cascos", 0], "manos"], [["cascos", 0.15], "flex", "back"],
        [["y3", 0], "flex"], [["y3", 0.2], "reposo", "io"], [["tarda", 0], "reposo"], [["tarda", 0.15], "telefono", "back"], [["serie", -0.02], "telefono"],
        [["serie", 0], "pecho"], ...reps("serie", 0.15, 2, 0.3), [["consejo", 0], "pecho"], [["consejo", 0.25], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["etiqueta", "sonrisa"], ["tarda", "neutro"], ["serie", "esfuerzo"], ["consejo", "pena"], ["conoces", "sonrisa"]],
      mira: [[0, -0.6, 0.1], ["tarda", -0.3, 0.8], ["serie", 0.6, 0.2], ["consejo", -0.3, 0.1]],
    },
    laura: publico(3480, 0.1),
    flaco: publico(3660, 0),
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4160, t0: -1 },
    ...["guantes", "tarda"].flatMap((t0) => ["L", "R"].map((mano) => ({
      tipo: "icono", quien: "comp", mano, icono: "hand-palm", color: "#111317", size: 70, t0, t1: t0 === "guantes" ? ["y3", -0.02] : ["consejo", -0.02],
    }))),
    { tipo: "icono", x: 4070, y: 1755, icono: "tag", color: "#EF4444", size: 90, rot: 20, t0: "etiqueta", t1: ["tarda", -0.05] },
    { tipo: "prop", que: "movil", quien: "comp", t0: "tarda", t1: "serie" },
    { tipo: "reloj", quien: "comp", dx: -200, dy: -150, t0: "veinte", t1: ["serie", -0.05], desde: 0, sube: true, hasta: 1200, velocidad: 900 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["once", -0.05], size: 38 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "Nº 11: EL QUE LO ESTRENA TODO", icono: "tag", color: "#D946EF", t0: "once", t1: ["aqui", -0.05], size: 36 },
    { tipo: "pildora", x: 4020, y: 1110, texto: "GUANTES: NUEVOS", icono: "hand-palm", color: "#1D6BFF", t0: "guantes", t1: ["cinturon", -0.05], size: 44 },
    { tipo: "pildora", x: 4020, y: 1110, texto: "CINTURÓN: NUEVO", icono: "seal-check", color: "#1D6BFF", t0: "cinturon", t1: ["cascos", -0.05], size: 44 },
    { tipo: "pildora", x: 4020, y: 1110, texto: "CASCOS: NUEVOS", icono: "headphones", color: "#16A34A", t0: "cascos", t1: ["y3", -0.05], size: 44 },
    { tipo: "pildora", x: 4020, y: 1560, texto: "ETIQUETA PUESTA", icono: "tag", color: "#EF4444", t0: "etiqueta", t1: ["tarda", -0.05], size: 24 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "UNA SERIE DE 10", icono: "barbell", color: "#EF4444", t0: "serie", t1: ["consejo", -0.05], size: 44 },
  ],
  tarjeta: {
    x: 3300, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "falta", icono: "x-circle", color: "#EF4444", texto: "NO HACE FALTA TENERLO TODO", size: 44 },
      { t: "volver", icono: "calendar-check", color: "#16A34A", texto: "LO QUE CUENTA: VOLVER", size: 50 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_etiqueta" },

  sfx: [
    ["once", "pop-1", -13, "Nº 11"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["guantes", "pop-2", -14, "guantes"],
    ["cinturon", "pop-2", -14, "cinturón"],
    ["cascos", "pop-2", -14, "cascos"],
    ["y3", "whoosh-3", -18, "corte a los pies"],
    ["etiqueta", "boing", -14, "la etiqueta"],
    ["tarda", "whoosh-3", -18, "corte"],
    ["veinte", "click-2", -12, "reloj"],
    ["serie", "golpe-climax", -14, "la serie", 0.8],
    ["consejo", "pop-1", -11, "consejo"],
    ["volver", "pop-2", -14, "volver"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
