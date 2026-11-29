// Vídeo viral 41: «La creatina responde: ¿3 g o 5 g?» (lo preguntaron en el vídeo 40). Según la declaración
// autorizada de la UE, el efecto se obtiene con 3 g al día; tomar más no acelera nada (lo que sobra se elimina).
// Sigue la dosis que pone tu bote, cada día. Sin promesas.
export default {
  numero: 41,
  palabras: {
    que1: ["Que", 1], tres1: ["tres", 1], cinco: ["cinco"], aclaro: ["aclaro"], con2: ["Con"], tres2: ["tres", 2], gramos2: ["gramos", 2],
    obtiene: ["obtiene"], efecto: ["efecto"], tomar: ["Tomar"], mas1: ["más", 1], rapido: ["rápido"], sobra: ["sobra"], elimina: ["elimina"],
    sigue: ["Sigue"], dosis: ["dosis"], bote: ["bote"], tomala: ["tómala"], cada: ["cada"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["tres", "cinco", "aclaro", "efecto", "rapido", "elimina", "dosis", "bote", "dia", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["con2", -0.15], 6022, 1168, 1.27, "s"],
    [["con2", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6210]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["tres1", 0], "cruzados"], [["tres1", 0.2], "dedo", "back"], [["cinco", 0], "dedo"], [["cinco", 0.15], "manos", "io"], [["con2", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["aclaro", "neutro"], ["efecto", "sonrisa"], ["rapido", "ceja"], ["bote", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["dosis", 0.5, 0.3], ["cada", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["efecto", "cada"],
      emo: [[0, "alegre"], ["aclaro", "seria"], ["efecto", "feliz"], ["tomar", "seria"], ["elimina", "aburrida"], ["sigue", "alegre"], ["cada", "feliz"]],
      brazos: [[0, "jarras"], ["cinco", "abiertos"], ["aclaro", "dedo"], ["efecto", "arriba"], ["tomar", "dedo"], ["elimina", "abajo"], ["sigue", "posa"], ["cada", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["cinco", 1, -0.2], ["aclaro", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["con2", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿3 g o 5 g", "de creatina?"], size: 56, w: 600 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "con2", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿3 G O 5 G?", iconoTitulo: "scales",
    filas: [
      { t: "efecto", icono: "check-circle", color: "#16A34A", texto: "3 G/DÍA: YA HAY EFECTO", size: 52 },
      { t: "rapido", icono: "x-circle", color: "#EF4444", texto: "MÁS NO VA MÁS RÁPIDO", size: 52 },
      { t: "bote", icono: "package", color: "#1D6BFF", texto: "LA DOSIS DE TU BOTE", size: 54 },
      { t: "cada", icono: "calendar-check", color: "#F59E0B", texto: "Y CADA DÍA", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿hay que descansar?" },

  sfx: [
    ["tres1", "pop-2", -14, "un cacito"],
    ["cinco", "pop-3", -14, "otro cacito"],
    ["con2", "pop-1", -11, "tarjeta"],
    ["efecto", "pop-2", -14, "fila efecto"],
    ["rapido", "pop-2", -14, "fila más rápido"],
    ["elimina", "boing", -16, "se elimina"],
    ["bote", "pop-2", -14, "fila bote"],
    ["cada", "pop-3", -14, "fila cada día"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
