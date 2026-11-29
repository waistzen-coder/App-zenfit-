// Vídeo viral 37: «La creatina responde: ¿puedo mezclarla con la proteína?» (lo preguntaron en el vídeo 33).
// Sí: en el mismo batido, 3 g de creatina y tu proteína; el Whey se apunta («somos el dúo perfecto»); no se anulan
// («ni nos peleamos… bueno, a veces»). Eso sí: bébelo al momento, que disuelta se estropea. Sin promesas.
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CREA_I = 1, WHEY_I = 2;

export default {
  numero: 37,
  palabras: {
    que1: ["Que", 1], mezclarme: ["mezclarme"], proteina1: ["proteína", 1], claro: ["Claro"], mismo: ["mismo"], batido: ["batido"],
    tres: ["tres"], proteina2: ["proteína", 2], somos: ["Somos"], duo: ["dúo"], perfecto: ["perfecto"], anulamos: ["anulamos"],
    peleamos: ["peleamos"], bueno: ["bueno"], veces: ["veces"], eso: ["Eso"], bebelo: ["bébelo"], momento: ["momento"],
    estropeo: ["estropeo"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["mezclarme", "proteina", "claro", "batido", "gramos", "duo", "perfecto", "anulamos", "veces", "momento", "estropeo", "comenta"],

  cam: [
    [0, 5960, 1180, 1.05],
    [["mismo", -0.15], 5962, 1178, 1.08, "s"],
    [["mismo", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["veces", 0.05, 5]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5760, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["claro", "duo"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["duo", "feliz"], ["bueno", "aburrida"], ["eso", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["mezclarme", "abiertos"], ["claro", "arriba"], ["mismo", "abajo"], ["tres", "dedo"], ["duo", "arriba"], ["anulamos", "abajo"], ["bueno", "jarras"], ["eso", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["proteina2", 1, 0], ["anulamos", 0, 0.2], ["bueno", 1, 0], ["eso", 0, 0.2]],
      temblor: [[0, 0], ["veces", 0.5], [["eso", 0], 0]],
    },
    {
      tipo: "botevivo", x: 6230, y: 1500, s: 1, alto: 110, t0: -1, lineas: [3], gafas: true, diseno: WHEY,
      saltos: ["duo"],
      emo: [[0, "alegre"], ["proteina2", "feliz"], ["duo", "feliz"], ["bueno", "enfadada"], ["eso", "alegre"]],
      brazos: [[0, "abajo"], ["proteina2", "posa"], ["duo", "arriba"], ["bueno", "jarras"], ["eso", "abajo"]],
      mira: [[0, -1, 0], ["eso", 0, 0.2]],
      temblor: [[0, 0], ["veces", 0.5], [["eso", 0], 0]],
    },
    { tipo: "comentario", x: 5960, y: 925, t0: -1, t1: ["mismo", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Puedo mezclarla", "con la proteína?"], size: 54, w: 660 },
    { tipo: "corazones", x: 5995, y: 1250, icono: "heart", color: "#FF4D8D", t0: "duo", t1: ["anulamos", 0] },
    { tipo: "rayos", bote: CREA_I, t0: "veces", t1: ["eso", -0.05] },
    { tipo: "rayos", bote: WHEY_I, t0: "veces", t1: ["eso", -0.05] },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "mismo", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿CON PROTEÍNA?", iconoTitulo: "plus-circle",
    filas: [
      { t: "batido", icono: "check-circle", color: "#16A34A", texto: "EN EL MISMO BATIDO: SÍ", size: 52 },
      { t: "tres", icono: "plus-circle", color: "#1D6BFF", texto: "3 G + TU PROTEÍNA", size: 54 },
      { t: "anulamos", icono: "x-circle", color: "#EF4444", texto: "NO SE ANULAN", size: 54 },
      { t: "momento", icono: "timer", color: "#F59E0B", texto: "BÉBELO AL MOMENTO", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿se toma en ayunas?" },

  sfx: [
    ["claro", "pop-3", -13, "claro que sí"],
    ["mismo", "pop-1", -11, "tarjeta"],
    ["batido", "pop-2", -14, "fila batido"],
    ["tres", "pop-2", -14, "fila 3 g"],
    ["duo", "campanilla", -14, "dúo"],
    ["anulamos", "pop-2", -14, "fila no se anulan"],
    ["veces", "punch", -15, "a veces"],
    ["momento", "pop-3", -14, "fila al momento"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
