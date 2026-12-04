// Vídeo viral 57: «La creatina responde: ¿me la puedo llevar de viaje?» (lo pidieron en el 52). Sí: mete tus dosis
// en un bote pequeño o en sobres, para no romper la rutina (3 g cada día, la cantidad de la declaración autorizada de
// la UE), por ejemplo con el desayuno del hotel. Y mete también la ropa. Sin promesas.
export default {
  numero: 57,
  palabras: {
    que1: ["Que", 1], viaje: ["viaje"], claro: ["Claro"], mete1: ["Mete", 1], dosis: ["dosis"], bote: ["bote"], sobres: ["sobres"],
    asi: ["Así"], rutina: ["rutina"], tres: ["tres"], cada: ["cada"], desayuno: ["desayuno"], hotel: ["hotel"], eso: ["Eso"], ropa: ["ropa"],
    otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["viaje", "claro", "dosis", "bote", "sobres", "rutina", "tres", "gramos", "dia", "desayuno", "hotel", "ropa", "comenta"],

  cam: [
    [0, 6130, 1170, 1.15],
    [["mete1", -0.15], 6132, 1168, 1.17, "s"],
    [["mete1", 0.35], 6050, 1040, 0.9, "io3"],
    [["eso", -0.15], 6050, 1036, 0.93, "s"],
    [["eso", 0.2], 6330, 1250, 1.3, "io3"],
    [["otra", -0.3], 6330, 1246, 1.34, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["ropa", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6200]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["claro", 0], "cruzados"], [["claro", 0.3], "reposo", "io"], [["desayuno", -0.1], "reposo"], [["desayuno", 0.15], "batido", "back"],
        [["eso", 0], "batido"], [["eso", 0.2], "reposo", "io"], [["ropa", -0.05], "reposo"], [["ropa", 0.15], "miedo", "back"], [["otra", 0], "miedo"],
        [["otra", 0.25], "reposo", "io"]],
      gesto: [[0, "ceja"], ["claro", "sonrisa"], ["desayuno", "orgullo"], ["ropa", "wow"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["desayuno", 0.4, -0.7], ["eso", 0.3, 0.1], ["ropa", 0.8, 0.4], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["claro", "tres"],
      emo: [[0, "seria"], ["claro", "feliz"], ["mete1", "alegre"], ["asi", "seria"], ["tres", "feliz"], ["desayuno", "alegre"], ["eso", "seria"], ["ropa", "sorpresa"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["mete1", "dedo"], ["asi", "abiertos"], ["tres", "arriba"], ["desayuno", "abajo"], ["eso", "dedo"], ["ropa", "jarras"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["viaje", 1, 0.1], ["mete1", 1, -0.3], ["eso", 1, 0.2], ["otra", 0, 0.2]],
    },
    { tipo: "prop", que: "maleta", x: 6450, y: 1500, s: 1.2, t0: "viaje" },
    { tipo: "comentario", x: 6130, y: 925, t0: -1, t1: ["mete1", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Me la puedo llevar", "de viaje?"], size: 56, w: 680 },
    { tipo: "prop", que: "taza", quien: "flaco", t0: "desayuno", t1: "eso" },
    { tipo: "pildora", x: 6330, y: 1020, texto: "¿Y LA ROPA?", icono: "hoodie", color: "#EF4444", t0: "ropa", t1: ["otra", -0.05], size: 40 },
  ],
  tarjeta: {
    x: 5550, y: 496, w: 1000, t0: "mete1", hasta: "eso", cierra: ["eso", -0.3], titulo: "¿DE VIAJE?", iconoTitulo: "airplane-tilt",
    filas: [
      { t: "bote", icono: "package", color: "#1D6BFF", texto: "BOTE PEQUEÑO O SOBRES", size: 52 },
      { t: "rutina", icono: "arrows-clockwise", color: "#22C55E", texto: "SIN ROMPER LA RUTINA", size: 52 },
      { t: "tres", icono: "jar", color: "#1D6BFF", texto: "3 G CADA DÍA", size: 54 },
      { t: "desayuno", icono: "coffee", color: "#B7794A", texto: "CON EL DESAYUNO", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿cómo la guardo en casa?" },

  sfx: [
    ["viaje", "pop-1", -13, "la maleta"],
    ["claro", "campanilla", -15, "¡claro!"],
    ["mete1", "pop-1", -11, "tarjeta"],
    ["bote", "pop-2", -14, "fila bote"],
    ["rutina", "pop-2", -14, "fila rutina"],
    ["tres", "pop-2", -14, "fila 3 g"],
    ["desayuno", "pop-2", -14, "fila desayuno"],
    ["eso", "whoosh-3", -17, "a la maleta"],
    ["ropa", "boing", -13, "¿y la ropa?"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
