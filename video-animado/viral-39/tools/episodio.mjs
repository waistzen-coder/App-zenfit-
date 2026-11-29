// Vídeo viral 39: «El calentamiento del flaco: 30 segundos y a por el récord». Dos estiramientos (reloj a 0:30),
// a por el récord, la barra ni se mueve… su espalda, en cambio, sí. Consejo: calienta unos minutos y sube el peso
// poco a poco. Humor físico sin lesiones explícitas ni declaraciones de salud.
export default {
  numero: 39,
  sinMarcador: true,
  palabras: {
    calentamiento: ["calentamiento"], real: ["real"], un: ["Un"], estiramiento: ["estiramiento"], dos: ["dos"], listo: ["listo"],
    treinta: ["Treinta"], record: ["récord"], primera: ["Primera"], barra: ["barra"], mueve: ["mueve"], su5: ["Su", 2], espalda: ["espalda"],
    si: ["sí"], consejo: ["Consejo"], calienta: ["calienta"], minutos: ["minutos"], sube: ["sube"], poco1: ["poco", 1], tu: ["Tú"],
    calientas: ["calientas"], directo: ["directo"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["calentamiento", "estiramiento", "listo", "record", "barra", "mueve", "espalda", "consejo", "minutos", "poco", "comenta"],

  cam: [
    [0, 3440, 1480, 1.25],
    [["primera", -0.02], 3440, 1476, 1.29, "s"],
    [["primera", 0], 3440, 1430, 1.45, "step"],
    [["su5", -0.02], 3440, 1428, 1.48, "s"],
    [["su5", 0], 3440, 1440, 1.55, "step"],
    [["consejo", -0.25], 3440, 1438, 1.58, "s"],
    [["consejo", 0.2], 3440, 1390, 0.95, "io3"],
    [["tu", -0.3], 3440, 1388, 0.96, "s"],
    [["tu", 0.15], 3440, 1150, 0.97, "io3"],
    [["fin", 0.5], 3440, 1149, 0.99, "s"],
  ],
  sacudidas: [["espalda", 0.05, 10]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 3440]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["estiramiento", 0], "reposo"], [["estiramiento", 0.2], "manos", "back"], [["dos", 0], "manos"], [["dos", 0.15], "cruzados", "io"],
        [["listo", 0], "cruzados"], [["listo", 0.15], "flex", "back"], [["record", 0], "flex"], [["record", 0.2], "pecho", "io"],
        [["espalda", 0], "pecho"], [["espalda", 0.15], "miedo", "back"], [["consejo", 0.3], "miedo"], [["consejo", 0.6], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["estiramiento", "sonrisa"], ["record", "orgullo"], ["primera", "esfuerzo"], ["espalda", "miedo"], ["consejo", "pena"], ["tu", "sonrisa"]],
      mira: [[0, 0.3, 0.1], ["primera", 0.3, -0.4], ["espalda", 0.3, 0.3], ["tu", 0.3, 0.1]],
      temblor: [[0, 0], [["barra", 0], 0], [["barra", 0.2], 0.8], [["espalda", 0], 0.8], [["espalda", 0.1], 0]],
      lean: [[0, 0], ["espalda", 0], [["espalda", 0.2], 14, "back"], [["consejo", 0.4], 14], [["consejo", 0.8], 0, "io"]],
    },
    ruben: { m: 0.45, x: [[0, 3060]], face: [[0, 1]], pose: [[0, "cruzados"]], gesto: [[0, "neutro"], ["listo", "ceja"], ["espalda", "wow"], ["consejo", "sonrisa"]], mira: [[0, 0.9, 0]] },
    marta: { m: 0.1, x: [[0, 3830]], face: [[0, -1]], pose: [[0, "brazos"]], gesto: [[0, "neutro"], ["record", "ceja"], ["espalda", "wow"], ["consejo", "sonrisa"]], mira: [[0, 0.9, 0]] },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "reloj", quien: "flaco", dx: 0, dy: -165, t0: "un", t1: ["record", -0.05], desde: 0, sube: true, hasta: 30, velocidad: 24 },
    { tipo: "barra", quien: "flaco", t0: "record", t1: ["espalda", 0.1], discos: 6 },
    { tipo: "icono", quien: "flaco", dx: -70, dy: 240, icono: "lightning", color: "#F2C230", size: 120, tiembla: true, t0: "espalda", t1: ["consejo", 0.3] },
    { tipo: "pildora", x: 3440, y: 1090, texto: "CALENTAMIENTO", icono: "timer", color: "#F59E0B", t0: "calentamiento", t1: ["un", -0.05], size: 46 },
    { tipo: "pildora", x: 3440, y: 1090, texto: "A POR EL RÉCORD", icono: "trophy", color: "#F2C230", t0: "record", t1: ["primera", -0.05], size: 46 },
    { tipo: "pildora", x: 3440, y: 1110, texto: "MOVIMIENTO: 0 CM", icono: "barbell", color: "#EF4444", t0: "mueve", t1: ["su5", -0.05], size: 40 },
  ],
  tarjeta: {
    x: 2940, y: 874, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "minutos", icono: "timer", color: "#F59E0B", texto: "CALIENTA UNOS MINUTOS", size: 52 },
      { t: "poco1", icono: "trend-up", color: "#16A34A", texto: "SUBE EL PESO POCO A POCO", size: 48 },
    ],
  },
  cta: { t: ["tu", -0.05], siguenos: "comenta", x: 3440, y: 872, titulo: "¿CALIENTAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡10 minutos siempre!" },

  sfx: [
    ["calentamiento", "pop-1", -13, "calentamiento"],
    ["estiramiento", "whoosh-1", -16, "estira"],
    ["dos", "whoosh-1", -16, "estira"],
    ["listo", "campanilla", -14, "listo"],
    ["record", "pop-3", -13, "a por el récord"],
    ["primera", "whoosh-3", -19, "corte"],
    ["mueve", "boing", -14, "ni se mueve"],
    ["espalda", "crujido", -9, "la espalda"],
    [["espalda", 0.1], "disco-metal", -12, "suelta la barra"],
    ["consejo", "pop-1", -11, "consejo"],
    ["poco1", "pop-2", -14, "poco a poco"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
