// Vídeo viral 45: «Expectativa vs realidad: el batido de proteínas casero». Lo cuenta el bote de Whey desde la
// encimera. Expectativa: lo agitas tres segundos y queda perfecto / realidad: la tapa no estaba cerrada (salpicón
// de chocolate). Expectativa: sabe a batido de chocolate / realidad: grumos del tamaño de una nuez. Consejo:
// primero el agua, luego el polvo y comprueba la tapa. Sin declaraciones de salud.
const W = [6060, 1183, 1.2];
const F = [6250, 1195, 1.4];
const F2 = [6215, 1150, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const agita = (clave, n, cada = 0.14) => Array.from({ length: n }, (_, k) => [[clave, k * cada], k % 2 ? "batido" : "flexR", "io"]);
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const BOTE = 1;
const CHOCO = "#6B3E26";
const gota = (dx, dy, size, d = 0) => ({ tipo: "icono", quien: "flaco", dx, dy, icono: "drop", color: CHOCO, size, rot: dx > 0 ? 25 : -25, t0: ["tapa1", d], t1: ["e2", -0.02] });

export default {
  numero: 45,
  sinMarcador: true,
  palabras: {
    batido1: ["batido", 1], casero: ["casero"], e1: ["Expectativa", 1], agitas: ["agitas"], tres: ["tres"], perfecto: ["perfecto"],
    r1: ["Realidad", 1], tapa1: ["tapa", 1], cerrada: ["cerrada"], e2: ["Expectativa", 2], sabe: ["sabe"], chocolate: ["chocolate"],
    r2: ["Realidad", 2], grumos: ["grumos"], nuez: ["nuez"], consejo: ["Consejo"], primero: ["primero"], agua: ["agua"], polvo: ["polvo"],
    comprueba: ["comprueba"], te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["batido", "casero", "expectativa", "segundos", "perfecto", "realidad", "tapa", "cerrada", "chocolate", "grumos", "nuez", "consejo", "agua", "polvo", "comprueba", "pasado", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], F),
    ...plano("r1", ["e2", -0.01], W),
    ...plano("e2", ["r2", -0.01], F),
    ...plano("r2", ["consejo", -0.25], F2),
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["te", -0.3], 5990, 1036, 0.93, "s"],
    [["te", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["tapa1", 0.05, 9], ["grumos", 0.1, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6230]],
      face: [[0, -1]],
      pose: [[0, "batido"], ...agita("agitas", 12), [["perfecto", 0], "batido"], [["perfecto", 0.15], "flexR", "back"], [["r1", 0], "batido"],
        ...agita("r1", 6), [["tapa1", 0], "batido"], [["tapa1", 0.12], "miedo", "back"], [["e2", 0], "batido"], [["sabe", 0], "batido"],
        [["sabe", 0.2], "flexR", "back"], [["r2", 0], "flexR"], [["r2", 0.2], "batido", "io"], [["consejo", 0.3], "reposo", "io"], [["te", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["tapa1", "miedo"], ["cerrada", "pena"], ["e2", "orgullo"], ["chocolate", "sonrisa"],
        ["r2", "neutro"], ["grumos", "esfuerzo"], ["nuez", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["e1", 0.3, 0.1], ["tapa1", 0.2, 0.5], ["e2", 0.3, 0.1], ["sabe", 0.3, -0.6], ["r2", 0.3, 0.1], ["consejo", 0.3, 0.1]],
      temblor: [[0, 0], ["agitas", 0.5], [["perfecto", -0.02], 0.5], ["perfecto", 0], ["r1", 0.6], [["tapa1", 0.3], 0.6], [["tapa1", 0.5], 0],
        ["grumos", 0.5], [["consejo", -0.02], 0.5], ["consejo", 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5760, y: 1500, s: 0.85, alto: 110, t0: -1, gafas: true, diseno: WHEY,
      saltos: ["perfecto", "chocolate"],
      emo: [[0, "alegre"], ["r1", "seria"], ["tapa1", "sorpresa"], ["e2", "alegre"], ["chocolate", "feliz"], ["r2", "seria"], ["grumos", "enfadada"], ["consejo", "alegre"]],
      brazos: [[0, "abajo"], ["e1", "abiertos"], ["r1", "jarras"], ["tapa1", "abiertos"], ["e2", "abiertos"], ["r2", "jarras"], ["consejo", "dedo"], ["te", "saludo"]],
      saluda: [[["te", 0.2], "fin"]],
      mira: [[0, 1, 0], ["consejo", 0, 0.2]],
    },
    { tipo: "prop", que: "batido", quien: "flaco", t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: "r1" },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: "r2" },
    { tipo: "flash", x: 6230, y: 1150, t0: "tapa1" },
    gota(-190, -60, 120),
    gota(130, -140, 110),
    gota(-110, 170, 90),
    gota(150, 100, 100),
    gota(20, -230, 95),
    { tipo: "icono", bote: BOTE, dx: 90, dy: -330, icono: "drop", color: CHOCO, size: 80, rot: 25, t0: "tapa1", t1: ["e2", -0.02] },
    { tipo: "icono", quien: "flaco", mano: "R", dx: 0, dy: -190, icono: "lock-open", color: "#EF4444", size: 110, tiembla: true, t0: "cerrada", t1: ["e2", -0.02] },
    { tipo: "corazones", quien: "flaco", t0: "chocolate", t1: ["r2", -0.02] },
    { tipo: "icono", quien: "flaco", dx: -80, dy: 70, icono: "circles-three", color: "#E3C9A0", size: 100, tiembla: true, t0: "grumos", t1: ["consejo", -0.02] },
    { tipo: "pildora", x: 6060, y: 860, texto: "BATIDO CASERO", icono: "drop", color: "#5B3A29", t0: -1, t1: ["e1", -0.02], size: 52 },
    { tipo: "pildora", x: 6250, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e1", t1: ["r1", -0.02], size: 52 },
    { tipo: "pildora", x: 6060, y: 900, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r1", t1: ["e2", -0.02], size: 52 },
    { tipo: "pildora", x: 6250, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e2", t1: ["r2", -0.02], size: 52 },
    { tipo: "pildora", x: 6215, y: 890, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r2", t1: ["nuez", -0.05], size: 50 },
    { tipo: "pildora", x: 6215, y: 890, texto: "GRUMOS XXL", icono: "warning", color: "#F59E0B", t0: "nuez", t1: ["consejo", -0.05], size: 50 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "primero", icono: "drop", color: "#1D6BFF", texto: "1. PRIMERO EL AGUA", size: 54 },
      { t: "polvo", icono: "jar", color: "#F59E0B", texto: "2. LUEGO EL POLVO", size: 54 },
      { t: "comprueba", icono: "lock", color: "#16A34A", texto: "3. COMPRUEBA LA TAPA", size: 50 },
    ],
  },
  cta: { t: ["te", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡lo de la tapa, dos veces!" },

  sfx: [
    ["e1", "campanilla", -15, "expectativa"],
    ["agitas", "whoosh-1", -18, "agita"],
    ["perfecto", "pop-2", -14, "perfecto"],
    ["r1", "rebobinado", -15, "realidad"],
    ["tapa1", "golpe-climax", -12, "salpicón", 1.0],
    ["cerrada", "boing", -15, "tapa abierta"],
    ["e2", "campanilla", -15, "expectativa"],
    ["chocolate", "pop-3", -14, "chocolate"],
    ["r2", "rebobinado", -15, "realidad"],
    ["grumos", "crujido", -12, "grumos"],
    ["nuez", "boing", -14, "nuez"],
    ["consejo", "pop-1", -11, "consejo"],
    ["primero", "pop-2", -14, "fila agua"],
    ["polvo", "pop-2", -14, "fila polvo"],
    ["comprueba", "pop-3", -14, "fila tapa"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
