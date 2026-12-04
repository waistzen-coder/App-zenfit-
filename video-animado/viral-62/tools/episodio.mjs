// Vídeo viral 62: «La creatina responde: ¿cómo la guardo en casa?» (era el ejemplo de la llamada del 57). Bien
// cerrada, en un sitio fresco y seco; nada de dejarla al lado de la cafetera ni encima del horno; y el cacito siempre
// seco, porque si le entra agua se hace bloques. Consejos de conservación, sin promesas de salud.
export default {
  numero: 62,
  palabras: {
    casa: ["casa"], facil: ["Fácil"], bien: ["Bien"], cerrada: ["cerrada"], fresco: ["fresco"], nada: ["Nada"], cafetera: ["cafetera"], horno: ["horno"],
    y2: ["Y", 2], cacito: ["cacito"], siempre: ["siempre"], agua: ["agua"], bloques: ["bloques"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["casa", "facil", "cerrada", "fresco", "seco", "cafetera", "horno", "cacito", "agua", "bloques", "comenta"],

  cam: [
    [0, 6130, 1170, 1.15],
    [["bien", -0.15], 6132, 1168, 1.17, "s"],
    [["bien", 0.35], 6050, 1040, 0.9, "io3"],
    [["nada", -0.15], 6050, 1036, 0.93, "s"],
    [["nada", 0.2], 5900, 1290, 1.4, "io3"],
    [["y2", -0.02], 5900, 1286, 1.44, "s"],
    [["y2", 0], 6080, 1230, 1.35, "step"],
    [["otra", -0.3], 6080, 1226, 1.39, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["bloques", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6200]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["facil", 0], "cruzados"], [["facil", 0.3], "reposo", "io"], [["cacito", -0.1], "reposo"], [["cacito", 0.15], "alto", "back"],
        [["otra", 0], "alto"], [["otra", 0.25], "reposo", "io"]],
      gesto: [[0, "ceja"], ["facil", "sonrisa"], ["cacito", "sonrisa"], ["agua", "wow"], ["bloques", "pena"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["cacito", 0.4, -0.7], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["facil"],
      emo: [[0, "alegre"], ["facil", "feliz"], ["nada", "seria"], ["cafetera", "enfadada"], ["horno", "sorpresa"], ["y2", "alegre"], ["agua", "sorpresa"], ["bloques", "triste"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["facil", "dedo"], ["bien", "abajo"], ["nada", "abiertos"], ["horno", "arriba"], ["y2", "abajo"], ["bloques", "triste"], ["otra", "saludo"]],
      temblor: [[0, 0], [["cafetera", 0], 0], [["cafetera", 0.2], 0.6], [["y2", -0.05], 0.6], [["y2", 0], 0]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["nada", 1, 0.2], ["horno", 0, 1], ["y2", 1, 0], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6130, y: 925, t0: -1, t1: ["bien", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Cómo la guardo", "en casa?"], size: 56, w: 680 },
    { tipo: "icono", x: 6045, y: 1440, icono: "coffee", color: "#B7794A", size: 120, tiembla: true, t0: "cafetera", t1: ["y2", -0.05] },
    { tipo: "icono", x: 5820, y: 1575, icono: "fire", color: "#EF4444", size: 110, tiembla: true, t0: "horno", t1: ["y2", -0.05] },
    { tipo: "cacitos", quien: "flaco", n: 1, t0: "cacito", t1: "otra" },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -200, icono: "drop", color: "#3BA4F6", size: 70, tiembla: true, t0: "agua", t1: ["otra", -0.05] },
    { tipo: "pildora", x: 5900, y: 1080, texto: "¡LEJOS DEL CALOR!", icono: "fire", color: "#EF4444", t0: "nada", t1: ["y2", -0.05], size: 44 },
    { tipo: "pildora", x: 6080, y: 955, texto: "CACITO SIEMPRE SECO", icono: "drop", color: "#1D6BFF", t0: "siempre", t1: ["bloques", -0.05], size: 40 },
    { tipo: "pildora", x: 6080, y: 955, texto: "¡BLOQUES!", icono: "cube", color: "#EF4444", t0: "bloques", t1: ["otra", -0.05], size: 52 },
  ],
  tarjeta: {
    x: 5550, y: 496, w: 1000, t0: "bien", hasta: "nada", cierra: ["nada", -0.3], titulo: "¿CÓMO ME GUARDO?", iconoTitulo: "house",
    filas: [
      { t: "cerrada", icono: "lock-simple", color: "#1D6BFF", texto: "BIEN CERRADA", size: 56 },
      { t: "fresco", icono: "thermometer-cold", color: "#3BA4F6", texto: "SITIO FRESCO Y SECO", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿la puedo tomar con zumo?" },

  sfx: [
    ["facil", "campanilla", -15, "¡fácil!"],
    ["bien", "pop-1", -11, "tarjeta"],
    ["cerrada", "pop-2", -14, "fila cerrada"],
    ["fresco", "pop-2", -14, "fila fresco"],
    ["nada", "whoosh-3", -17, "corte"],
    ["cafetera", "pop-3", -14, "la cafetera"],
    ["horno", "boing", -14, "el horno"],
    ["y2", "whoosh-3", -18, "corte"],
    ["cacito", "pop-2", -14, "el cacito"],
    ["agua", "pop-3", -14, "gota"],
    ["bloques", "boing", -13, "¡bloques!"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
