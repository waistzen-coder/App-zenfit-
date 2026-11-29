// Vídeo viral 40: «La creatina responde: ¿se toma en ayunas?» (lo preguntaron en el vídeo 37). Se puede: no hace
// falta comer antes ni después; si sienta mejor con algo en el estómago, con el desayuno. El momento importa menos
// que la constancia: 3 g cada día. Sin promesas.
export default {
  numero: 40,
  palabras: {
    que1: ["Que", 1], ayunas: ["ayunas"], puedes2: ["Puedes", 2], conmigo: ["Conmigo"], comer: ["comer"], despues: ["después"],
    si3: ["Si"], sienta: ["sienta"], estomago: ["estómago"], tomame: ["tómame"], desayuno: ["desayuno"], momento: ["momento"],
    menos: ["menos"], constancia: ["constancia"], verdad: ["verdad"], tres: ["tres"], gramos: ["gramos"], cada: ["cada"],
    otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["ayunas", "puedes", "comer", "estomago", "desayuno", "momento", "constancia", "gramos", "dia", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["conmigo", -0.15], 6022, 1168, 1.27, "s"],
    [["conmigo", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6210]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["desayuno", -0.1], "cruzados"], [["desayuno", 0.15], "batido", "back"], [["constancia", 0], "batido"], [["constancia", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["puedes2", "sonrisa"], ["estomago", "neutro"], ["desayuno", "sonrisa"], ["constancia", "orgullo"]],
      mira: [[0, 0.4, 0.2], ["desayuno", 0.4, -0.6], ["constancia", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["puedes2", "cada"],
      emo: [[0, "alegre"], ["puedes2", "feliz"], ["sienta", "alegre"], ["momento", "seria"], ["verdad", "alegre"], ["cada", "feliz"]],
      brazos: [[0, "jarras"], ["ayunas", "abiertos"], ["puedes2", "arriba"], ["conmigo", "abajo"], ["desayuno", "posa"], ["momento", "dedo"], ["tres", "abajo"], ["cada", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["desayuno", 1, -0.2], ["momento", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["conmigo", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Se puede tomar", "en ayunas?"], size: 56, w: 620 },
    { tipo: "prop", que: "taza", quien: "flaco", t0: "desayuno" },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "conmigo", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿EN AYUNAS?", iconoTitulo: "coffee",
    filas: [
      { t: "comer", icono: "check-circle", color: "#16A34A", texto: "EN AYUNAS: SE PUEDE", size: 54 },
      { t: "desayuno", icono: "coffee", color: "#8B5A2B", texto: "¿MOLESTIAS? CON EL DESAYUNO", size: 46 },
      { t: "constancia", icono: "calendar-check", color: "#1D6BFF", texto: "CONSTANCIA > MOMENTO", size: 52 },
      { t: "gramos", icono: "lightning", color: "#F59E0B", texto: "3 G, CADA DÍA", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿3 g o 5 g?" },

  sfx: [
    ["puedes2", "pop-3", -13, "puedes"],
    ["conmigo", "pop-1", -11, "tarjeta"],
    ["comer", "pop-2", -14, "fila ayunas"],
    ["desayuno", "pop-2", -14, "fila desayuno"],
    ["constancia", "pop-2", -14, "fila constancia"],
    ["gramos", "pop-3", -14, "fila 3 g"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
