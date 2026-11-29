// Vídeo viral 21: «Tipos de gente del gym · Nº 4: el que da consejos sin que se los pidan». Narración de documental.
// Marta hace su serie en la polea con los cascos puestos; Rubén la acecha, le suelta «bro, ¿te doy un consejo?» y
// diez minutos después la serie sigue sin empezar. Consejo: si alguien lleva cascos, déjale entrenar.
const reps = (clave, desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);
const explica = (clave, desde, n, cada = 0.7) => Array.from({ length: n }, (_, k) => [[clave, desde + k * cada], ["explica", "dedo", "alto"][k % 3], "io"]);

export default {
  numero: 21,
  sinMarcador: true,
  ropa: { marta: { cascos: "#F7C948" } },
  palabras: {
    gym1: ["gym"], cuatro: ["cuatro"], consejos: ["consejos"], pidan: ["pidan"], aqui: ["Aquí"], acechando: ["acechando"],
    presa: ["presa"], alguien1: ["alguien", 1], cascos1: ["cascos", 1], puestos: ["puestos"], bro: ["Bro"], doy: ["doy"],
    consejo1: ["consejo", 1], nadie: ["Nadie"], dicho: ["dicho"], ya: ["ya"], explicando: ["explicando"], diez: ["Diez"],
    minutos: ["minutos"], despues: ["después"], serie: ["serie"], sigue: ["sigue"], empezar: ["empezar"], consejo2: ["Consejo", 2],
    lleva: ["lleva"], cascos2: ["cascos", 2], dejale: ["déjale"], entrenar: ["entrenar"], conoces: ["Conoces"],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "consejos", "presa", "cascos", "consejo", "nadie", "explicando", "minutos", "empezar", "dejale", "etiquetalo"],

  cam: [
    [0, 3790, 1480, 1.1],
    [["acechando", -0.1], 3790, 1480, 1.11, "s"],
    [["bro", -0.15], 3860, 1470, 1.2, "io"],
    [["bro", 0], 3975, 1400, 1.3, "step"],
    [["diez", -0.02], 3978, 1398, 1.32, "s"],
    [["diez", 0], 3975, 1390, 1.24, "step"],
    [["consejo2", -0.25], 3975, 1388, 1.27, "s"],
    [["consejo2", 0.2], 3800, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3800, 1390, 0.96, "s"],
    [["conoces", 0.15], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],
  sacudidas: [["bro", 0.02, 5], ["diez", 0.02, 4]],

  actores: {
    marta: {
      m: 0.1,
      x: [[0, 4160]],
      face: [[0, 1], ["bro", -1], ["dejale", 1]],
      pose: [[0, "pecho"], ...reps(0.3, 0, 8).map(([k, p, e]) => [0.3 + k[1], p, e]), [["bro", 0], "pecho"], [["bro", 0.2], "brazos", "io"],
        [["nadie", 0], "brazos"], [["nadie", 0.25], "cruzados", "io"], [["dejale", 0.3], "cruzados"], [["dejale", 0.5], "pecho", "io"], ...reps("dejale", 0.8, 2)],
      gesto: [[0, "esfuerzo"], ["bro", "ceja"], ["nadie", "serio"], ["minutos", "cansado"], ["empezar", "dormido"], ["dejale", "sonrisa"], [["dejale", 0.8], "esfuerzo"], ["conoces", "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["bro", 0.9, 0], ["empezar", 0.5, 0.4], ["dejale", 0.6, 0.2]],
    },
    ruben: {
      m: 0.45,
      x: [[0, 3420], [["acechando", 0], 3420], [["bro", -0.15], 3790, "lin"], [["dejale", 0.1], 3790], [["dejale", 1.5], 2950, "io"]],
      face: [[0, 1], ["dejale", -1]],
      pose: [[0, "cruzados"], [["acechando", 0], "cruzados"], [["acechando", 0.25], "suplica", "io"], [["bro", -0.1], "suplica"], [["bro", 0.1], "senala", "back"],
        [["consejo1", 0], "senala"], [["consejo1", 0.15], "dedo", "back"], ...explica("ya", 0, 7), [["dejale", 0.1], "reposo", "io"]],
      gesto: [[0, "ceja"], ["bro", "sonrisa"], ["ya", "orgullo"], ["dejale", "pena"], ["conoces", "sonrisa"]],
      mira: [[0, 0.9, 0], ["dejale", 0.9, 0.1]],
      habla: [["bro", ["consejo1", 0.55]], ["ya", ["empezar", 0.6]]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "pildora", x: 3790, y: 1040, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["consejos", -0.05], size: 38 },
    { tipo: "pildora", x: 3790, y: 1040, texto: "EL QUE DA CONSEJOS", icono: "chat-teardrop-dots", color: "#F59E0B", t0: "consejos", t1: ["aqui", -0.05], size: 40 },
    { tipo: "pildora", x: 3860, y: 1090, texto: "PRESA DETECTADA", icono: "binoculars", color: "#EF4444", t0: "presa", t1: ["cascos1", -0.05], size: 44 },
    { tipo: "pildora", x: 3860, y: 1090, texto: "CASCOS PUESTOS", icono: "headphones", color: "#1D6BFF", t0: "cascos1", t1: ["bro", -0.05], size: 44 },
    { tipo: "bocadillo", quien: "ruben", dx: 130, dy: 60, t0: "bro", t1: ["nadie", -0.1], lineas: ["¿TE DOY UN CONSEJO?"], size: 42 },
    { tipo: "pildora", x: 3975, y: 1120, texto: "NADIE HA DICHO QUE SÍ", icono: "x-circle", color: "#EF4444", t0: "nadie", t1: ["explicando", 0], size: 34 },
    { tipo: "bocadillo", quien: "ruben", dx: 90, dy: 60, t0: "explicando", t1: ["diez", -0.05], lineas: ["BLA, BLA, BLA…"], size: 46 },
    { tipo: "bocadillo", quien: "ruben", dx: -8, dy: 60, t0: "despues", t1: ["consejo2", -0.1], lineas: ["…Y OTRA COSA"], size: 36 },
    { tipo: "reloj", quien: "marta", dx: 0, dy: -195, t0: "diez", t1: ["consejo2", -0.1], desde: 0, sube: true, hasta: 600, velocidad: 450 },
    { tipo: "zzz", quien: "marta", dx: 40, dy: 120, t0: "empezar", t1: ["consejo2", -0.1] },
  ],
  tarjeta: {
    x: 3300, y: 874, w: 1000, t0: "consejo2", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cascos2", icono: "headphones", color: "#1D6BFF", texto: "¿LLEVA CASCOS?", size: 56 },
      { t: "dejale", icono: "check-circle", color: "#16A34A", texto: "DÉJALE ENTRENAR", size: 56 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_los_consejos" },

  sfx: [
    ["consejos", "pop-1", -13, "el que da consejos"],
    ["acechando", "whoosh-1", -16, "acecha"],
    ["presa", "pop-3", -13, "presa detectada"],
    ["cascos1", "pop-2", -13, "cascos puestos"],
    ["bro", "boing", -12, "bro"],
    ["nadie", "punch", -14, "nadie ha dicho que sí"],
    ["explicando", "teclado-1", -20, "bla bla"],
    ["diez", "rebobinado", -14, "diez minutos después"],
    ["consejo2", "pop-1", -11, "consejo"],
    ["dejale", "disco-metal", -15, "vuelve a entrenar"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
