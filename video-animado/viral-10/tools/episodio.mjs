// Vídeo viral 10: «El gimnasio el 2 de enero vs el 19 de enero» (publicar en enero).
// El gimnasio de la serie a reventar con todos los personajes; dos semanas después solo quedan el flaco
// (con su creatina al lado) y el de la polea, que sigue con el móvil. Mensaje: el secreto es no parar.
const reps = (clave, desde, n, cada = 0.55) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);
const corte = (clave, a, b) => [[[clave, -0.01], a], [clave, b, "step"]];

export default {
  numero: 10,
  palabras: {
    d2: ["2"], reventar: ["reventar"], todo: ["Todo"], proposito: ["propósito"], cola1: ["Cola", 1], cinta: ["cinta"],
    cola2: ["Cola", 2], maquina: ["máquina"], cola3: ["Cola", 3], foto: ["foto"], d19: ["19"], solo: ["Solo"],
    siempre: ["siempre"], secreto: ["secreto"], fuerte: ["fuerte"], parar: ["parar"], cuanto: ["Cuánto"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["enero", "reventar", "proposito", "cinta", "maquina", "foto", "siempre", "secreto", "parar", "comenta"],

  cam: [
    [0, 3640, 1224, 0.82],
    [["cola1", -0.01], 3640, 1222, 0.85, "s"],
    [["cola1", 0], 3080, 1330, 1.15, "step"],
    [["cola2", -0.01], 3080, 1328, 1.18, "s"],
    [["cola2", 0], 4130, 1330, 1.15, "step"],
    [["cola3", -0.01], 4130, 1328, 1.18, "s"],
    [["cola3", 0], 3580, 1330, 1.15, "step"],
    [["d19", -0.01], 3580, 1328, 1.18, "s"],
    [["d19", 0], 3640, 1224, 0.82, "step"],
    [["solo", -0.01], 3640, 1222, 0.84, "s"],
    [["solo", 0], 3620, 1330, 0.95, "step"],
    [["secreto", -0.25], 3620, 1330, 0.97, "s"],
    [["secreto", 0.15], 3450, 1330, 1.25, "io3"],
    [["cuanto", -0.25], 3450, 1328, 1.28, "s"],
    [["cuanto", 0.15], 3620, 1150, 0.97, "io3"],
    [["fin", 0.5], 3620, 1149, 0.99, "s"],
  ],
  sacudidas: [["parar", 0.1, 8]],

  actores: {
    laura: { m: 0.1, x: [[0, 3000]], face: [[0, 1]], trota: [[0, "d19"]], pose: [[0, "pecho"]], gesto: [[0, "esfuerzo"]], mira: [[0, 0.9, 0]], oculto: [["d19", null]] },
    comp: { m: 0.25, x: [[0, 3190]], face: [[0, -1]], pose: [[0, "cruzados"]], gesto: [[0, "cansado"]], mira: [[0, 0.9, 0]], oculto: [["d19", null]] },
    antonio: { m: 0.2, x: [[0, 3340]], face: [[0, 1]], pose: [[0, "brazos"]], gesto: [[0, "sonrisa"]], mira: [[0, 0.6, 0]], oculto: [["d19", null]] },
    marta: { m: 0.1, x: [[0, 3500]], face: [[0, 1]], pose: [[0, "telefono"]], gesto: [[0, "sonrisa"], ["foto", "orgullo"]], mira: [[0, 0.5, -0.6]], oculto: [["d19", null]] },
    ruben: { m: 0.45, x: [[0, 3660]], face: [[0, -1]], pose: [[0, "flexR"]], gesto: [[0, "orgullo"]], mira: [[0, 0.3, 0]], oculto: [["d19", null]] },
    vec: { m: 0.15, x: [[0, 3830]], face: [[0, 1]], pose: [[0, "brazos"]], gesto: [[0, "sonrisa"]], mira: [[0, 0.9, 0]], oculto: [["d19", null]] },
    flaco: {
      m: 0,
      x: [[0, 4030], ...corte("d19", 4030, 3450)],
      face: [[0, 1], ["d19", -1]],
      pose: [[0, "cruzados"], [["d19", 0], "reposo", "step"], [["secreto", 0], "reposo"], [["secreto", 0.2], "pecho", "io"], ...reps("secreto", 0.45, 3)],
      gesto: [[0, "cansado"], ["d19", "orgullo"], ["secreto", "esfuerzo"], ["parar", "orgullo"], ["cuanto", "sonrisa"]],
      mira: [[0, 0.9, 0], ["d19", 0.3, 0.1]],
    },
    gym: { m: 0.5, x: [[0, 4260]], face: [[0, 1]], pose: [[0, "telefono"]], gesto: [[0, "sonrisa"]], mira: [[0, 0.5, 0.6]] },
  },

  objetos: [
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "cinta", x: 3000, t0: -1 },
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    {
      tipo: "botevivo", x: 3250, y: 1800, s: 0.62, alto: 90, t0: -1,
      xk: [[0, 2000], ...corte("d19", 2000, 3230)],
      saltos: ["parar", ["parar", 0.5]],
      emo: [[0, "alegre"], ["d19", "alegre"], ["secreto", "seria"], ["parar", "feliz"], ["cuanto", "alegre"]],
      brazos: [[0, "abajo"], ["solo", "jarras"], ["secreto", "dedo"], ["parar", "arriba"], ["cuanto", "saludo"]],
      saluda: [[["cuanto", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["secreto", 1, -0.3], ["cuanto", 0, 0.2]],
    },
    { tipo: "prop", que: "movil", quien: "gym", t0: -1 },
    { tipo: "prop", que: "movil", quien: "marta", t0: -1, t1: "d19" },
    { tipo: "pildora", x: 3650, y: 700, texto: "2 DE ENERO", icono: "calendar-check", color: "#22C55E", t0: -1, t1: ["proposito", -0.05], size: 80 },
    { tipo: "pildora", x: 3650, y: 700, texto: "ESTE AÑO, SÍ", icono: "fire", color: "#EF4444", t0: "proposito", t1: ["cola1", -0.05], size: 72 },
    { tipo: "pildora", quien: "comp", dy: -250, texto: "COLA", icono: "users-three", color: "#F59E0B", t0: "cola1", t1: ["cola2", -0.05], size: 50 },
    { tipo: "pildora", quien: "flaco", dy: -250, texto: "COLA", icono: "users-three", color: "#F59E0B", t0: "cola2", t1: ["cola3", -0.05], size: 50 },
    { tipo: "flash", quien: "marta", t0: "foto" },
    { tipo: "pildora", x: 3650, y: 700, texto: "19 DE ENERO", icono: "calendar-check", color: "#EF4444", t0: "d19", t1: ["solo", -0.05], size: 80 },
    { tipo: "marcador", t0: "d19", desde: 1, hasta: 3 },
    { tipo: "barra", quien: "flaco", t0: ["secreto", 0.15], t1: ["cuanto", 0], discos: 4 },
    { tipo: "pildora", x: 3450, y: 1000, texto: "EL SECRETO: NO PARAR", icono: "check-circle", color: "#22C55E", t0: "parar", t1: ["cuanto", -0.1], size: 46 },
  ],
  cta: { t: ["cuanto", -0.05], siguenos: "comenta", x: 3620, y: 872, titulo: "¿CUÁNTO AGUANTASTE TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡hasta el día 12!" },

  sfx: [
    ["reventar", "pop-1", -13, "a reventar"],
    ["proposito", "pop-2", -14, "este año sí"],
    ["cola1", "click-2", -13, "cola de la cinta"],
    ["cola2", "click-2", -13, "cola de la máquina"],
    ["cola3", "click-2", -13, "cola de la foto"],
    ["foto", "camara", -8, "foto"],
    ["d19", "whoosh-3", -11, "gimnasio vacío"],
    [["secreto", 0.45], "disco-metal", -15, "rep"],
    [["secreto", 1.55], "disco-metal", -15, "rep"],
    ["parar", "golpe-climax", -14, "no parar", 1.4],
    [["cuanto", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
