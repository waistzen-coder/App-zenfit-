// Vídeo viral 110: «La creatina responde: ¿Qué es el monohidrato?». Monohidrato quiere decir que cada molécula de
// creatina va unida a una de agua. Es la forma más común y la más estudiada. Truco: en la etiqueta busca «creatina
// monohidrato» y mira cuántos gramos lleva cada cacito. Tres gramos al día: más rendimiento en esfuerzos cortos e
// intensos (la única declaración de salud, la autorizada en la UE). Sin más promesas.
const BX = 5820; // el bote, en la encimera
const C1 = [6120, 1170, 1.12]; // el comentario
const CT1 = [6050, 1100, 0.95]; // qué es: 1 de creatina + 1 de agua
const CT2 = [5980, 1150, 1.05]; // la más común y la más estudiada
const CB = [5940, 1290, 1.3]; // la etiqueta, de cerca
const CT = [6050, 1060, 0.95]; // la tarjeta

export default {
  numero: 110,
  palabras: {
    te: ["Te"], mono2: ["Monohidrato", 2], creatina: ["creatina"], una: ["una"], agua: ["agua"], es2: ["Es", 2], comun: ["común"], mas2: ["más", 2],
    estudiada: ["estudiada"], truco: ["Truco"], etiqueta: ["etiqueta"], creatina2: ["creatina", 2], mira: ["mira"], cuantos: ["cuántos"],
    cacito: ["cacito"], tres: ["Tres"], mas3: ["más", 3], rendimiento: ["rendimiento"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["monohidrato", "explico", "molecula", "creatina", "unida", "agua", "comun", "estudiada", "truco", "etiqueta", "busca", "gramos", "cacito",
    "tres", "dia", "rendimiento", "esfuerzos", "cortos", "intensos", "duda", "comenta"],

  cam: [
    [0, C1[0], C1[1], C1[2]],
    [["mono2", -0.02], C1[0] + 2, C1[1] - 4, C1[2] * 1.035, "s"],
    [["mono2", 0], CT1[0], CT1[1] + 160, 1.0, "step"],
    [["mono2", 0.35], CT1[0], CT1[1], CT1[2], "io3"],
    [["es2", -0.02], CT1[0], CT1[1] - 2, CT1[2] * 1.02, "s"],
    [["es2", 0], CT2[0], CT2[1], CT2[2], "step"],
    [["etiqueta", -0.02], CT2[0], CT2[1] - 4, CT2[2] * 1.04, "s"],
    [["etiqueta", 0], CB[0], CB[1], CB[2], "step"],
    [["tres", -0.02], CB[0], CB[1] - 6, CB[2] * 1.04, "s"],
    [["tres", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["tres", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 6200]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["tres", 0], "reposo"], [["tres", 0.2], "batido", "back"], [["otra", -0.02], "batido"], [["otra", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["mono2", "neutro"], ["agua", "wow"], ["comun", "sonrisa"], ["rendimiento", "orgullo"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["mono2", 0.4, -0.5], ["etiqueta", 0.4, 0.2], ["tres", 0.4, -0.3], ["otra", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["estudiada", "rendimiento"],
      emo: [[0, "sorpresa"], ["te", "alegre"], ["mono2", "seria"], ["agua", "feliz"], ["comun", "alegre"], ["estudiada", "feliz"], ["truco", "alegre"],
        ["tres", "seria"], ["rendimiento", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["te", "dedo"], ["mono2", "senala"], ["creatina", "posa"], ["agua", "abiertos"], ["comun", "jarras"], ["estudiada", "arriba"],
        ["truco", "dedo"], ["etiqueta", "senala"], ["cacito", "posa"], ["tres", "dedo"], ["rendimiento", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["te", 0.4, 0], ["mono2", 0.4, -0.8], ["etiqueta", 0, 0.2], ["tres", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["mono2", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Qué es el", "monohidrato?"], size: 54, w: 760 },
    { tipo: "pildora", x: CT1[0], y: 720, texto: "MONOHIDRATO", icono: "flask", color: "#8B5CF6", t0: "mono2", t1: ["es2", 0.1], size: 50, w: 640 },
    { tipo: "pildora", x: CT1[0], y: 870, texto: "1 DE CREATINA", icono: "atom", color: "#1D6BFF", t0: "creatina", t1: ["es2", 0.1], size: 50, w: 700 },
    { tipo: "pildora", x: CT1[0], y: 1020, texto: "+ 1 DE AGUA", icono: "drop", color: "#0EA5E9", t0: "una", t1: ["es2", 0.1], size: 50, w: 600 },
    { tipo: "pildora", x: CT2[0], y: 830, texto: "LA MÁS COMÚN", icono: "users-three", color: "#16A34A", t0: "comun", t1: ["truco", 0.25], size: 46, w: 600 },
    { tipo: "pildora", x: CT2[0], y: 990, texto: "LA MÁS ESTUDIADA", icono: "certificate", color: "#1D6BFF", t0: "mas2", t1: ["truco", 0.25], size: 46, w: 740 },
    { tipo: "icono", x: 5700, y: 1180, icono: "lightbulb", color: "#F59E0B", size: 110, deco: true, t0: ["truco", 0.3], t1: ["etiqueta", -0.05] },
    { tipo: "icono", x: BX + 170, y: 1250, icono: "magnifying-glass", color: "#1D6BFF", size: 100, deco: true, t0: "etiqueta", t1: ["tres", -0.05] },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "«CREATINA MONOHIDRATO»", icono: "magnifying-glass", color: "#1D6BFF", t0: "creatina2", t1: ["mira", -0.05], size: 37, w: 690 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "¿CUÁNTOS g POR CACITO?", icono: "scales", color: "#F59E0B", t0: "cuantos", t1: ["tres", -0.05], size: 37, w: 690 },
    { tipo: "prop", que: "batido", quien: "laura", t0: ["tres", 0.2], t1: ["otra", 0.2] },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "tres", hasta: "otra", cierra: ["otra", -0.3], titulo: "RECUERDA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "calendar-check", color: "#16A34A", texto: "3 g AL DÍA", size: 54 },
      { t: "mas3", icono: "lightning", color: "#F59E0B", texto: ["MÁS RENDIMIENTO EN", "ESFUERZOS CORTOS E INTENSOS"], size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿en polvo o en cápsulas?" },

  sfx: [
    ["te", "pop-1", -15, "te lo explico"],
    ...["mono2", "es2", "etiqueta", "tres"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["mono2", 0.05], "pop-1", -14, "monohidrato"],
    ["creatina", "pop-2", -14, "1 de creatina"],
    ["una", "pop-2", -14, "+ 1 de agua"],
    ["comun", "pop-3", -15, "la más común"],
    ["mas2", "campanilla", -15, "la más estudiada"],
    [["truco", 0.3], "pop-1", -14, "truco"],
    ["creatina2", "pop-2", -14, "la etiqueta"],
    ["cuantos", "pop-3", -15, "cuántos gramos"],
    [["tres", 0.05], "pop-1", -12, "tarjeta"],
    ["mas3", "campanilla", -15, "rendimiento"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
