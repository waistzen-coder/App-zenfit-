// Vídeo viral 11: «La creatina responde: ¿sirve sin entrenar?». Formato de responder a un comentario.
// Contexto: un estudio publicado en septiembre de 2026 (JISSN) se hizo viral en octubre como «la creatina da
// músculo sin entrenar»; parte de la masa magra medida puede ser agua dentro del músculo. Lo autorizado en la UE:
// con 3 g al día, más rendimiento en series sucesivas de ejercicios cortos y de alta intensidad.
const reps = (clave, desde, n, cada = 0.55) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);

export default {
  numero: 11,
  palabras: {
    que1: ["Que", 1], sirvo: ["sirvo"], te: ["Te"], este: ["Este"], viral: ["viral"], estudio: ["estudio"], masa: ["masa"],
    pero: ["Pero"], ojo: ["ojo"], agua: ["agua"], lo2: ["Lo", 2], demostrado: ["demostrado"], entreno: ["entreno"],
    tres: ["Tres"], rendimiento: ["rendimiento"], asi: ["Así"], milagros: ["milagros"], otra: ["Otra"],
    comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["entrenar", "viral", "magra", "agua", "demostrado", "gramos", "intensos", "milagros", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["este", -0.15], 6022, 1168, 1.27, "s"],
    [["este", 0.3], 6080, 1170, 1.15, "io3"],
    [["masa", -0.3], 6080, 1170, 1.16, "s"],
    [["masa", 0.1], 6100, 1060, 0.9, "io3"],
    [["lo2", -0.2], 6100, 1060, 0.91, "s"],
    [["lo2", 0.3], 5990, 1040, 0.9, "io3"],
    [["asi", -0.25], 5990, 1040, 0.91, "s"],
    [["asi", 0.2], 6050, 1170, 1.2, "io3"],
    [["otra", -0.25], 6050, 1170, 1.22, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["milagros", 0.1, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["masa", -0.1], "cruzados"], [["masa", 0.15], "flex", "back"], [["pero", 0.2], "flex"], [["pero", 0.45], "reposo", "io"],
        [["entreno", -0.15], "reposo"], [["entreno", 0.1], "pecho", "io"], ...reps("entreno", 0.35, 3), [["asi", 0.2], "pecho"], [["asi", 0.45], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["masa", "orgullo"], ["ojo", "wow"], ["agua", "pena"], ["entreno", "esfuerzo"], ["asi", "serio"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["masa", 0.3, -0.8], ["ojo", 0.8, 0.2], ["entreno", 0.4, -0.9], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["entreno", "tres"],
      emo: [[0, "seria"], ["este", "alegre"], ["ojo", "seria"], ["entreno", "feliz"], ["asi", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["este", "abajo"], ["ojo", "dedo"], ["entreno", "arriba"], ["asi", "jarras"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["masa", 1, -0.4], ["ojo", 0, 0.2], ["entreno", 1, -0.3], ["asi", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["este", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Sirve la creatina", "sin entrenar?"], size: 54, w: 640 },
    { tipo: "nube", quien: "flaco", mini: "flaco_mini", gag: "gigante", t0: "masa", t1: ["pero", 0.1], dx: 0, dy: -105 },
    { tipo: "pildora", quien: "flaco", dx: -60, dy: -250, texto: "AGUA EN EL MÚSCULO", icono: "drop", color: "#3D8BFF", t0: "agua", t1: ["lo2", -0.05], size: 44 },
    { tipo: "barra", quien: "flaco", t0: ["entreno", 0.1], t1: ["asi", 0.4], discos: 2 },
    { tipo: "pildora", quien: "flaco", dx: -60, dy: -250, texto: "SOLA, NO HACE MILAGROS", icono: "x-circle", color: "#EF4444", t0: "milagros", t1: ["otra", -0.1], size: 42 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "lo2", hasta: "asi", cierra: ["asi", -0.2], titulo: "LO QUE ESTÁ DEMOSTRADO", iconoTitulo: "check-circle",
    filas: [
      { t: "entreno", icono: "barbell", color: "#1D6BFF", texto: "CON ENTRENO", size: 58 },
      { t: "tres", icono: "jar", color: "#1D6BFF", texto: "3 G AL DÍA", size: 58 },
      { t: "rendimiento", icono: "lightning", color: "#F59E0B", texto: ["MÁS RENDIMIENTO EN", "ESFUERZOS CORTOS E INTENSOS"], size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si la mezclo?" },

  sfx: [
    ["viral", "pop-1", -14, "estudio viral"],
    ["masa", "pop-2", -12, "se imagina enorme"],
    [["masa", 0.45], "disco-metal", -13, "gigante"],
    ["ojo", "boing", -15, "pero ojo"],
    ["agua", "pop-3", -14, "agua"],
    ["lo2", "pop-1", -11, "tarjeta"],
    ["entreno", "pop-2", -14, "fila entreno"],
    [["entreno", 0.35], "disco-metal", -15, "rep"],
    ["tres", "pop-3", -14, "fila 3 g"],
    ["rendimiento", "pop-2", -14, "fila rendimiento"],
    ["milagros", "pop-1", -13, "sin milagros"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
