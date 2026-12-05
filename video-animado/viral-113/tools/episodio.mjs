// Vídeo viral 113: «POV: eres el spray de limpiar del gym (todos pasan de largo)». Habla el spray. Está justo al lado
// del banco y todos pasan de largo (uno mirando el móvil, otra corriendo). Rubén termina, deja el banco sudado y se va.
// Laura: «¿Hay algo para limpiar esto?». «¡Yo! ¡Yo! ¡Por fin alguien me usa!»: Laura lo coge y limpia el banco.
// Consejo: cuando termines, limpia la máquina para el siguiente. Sin promesas de salud.
// El spray es un «botevivo» con la opción «spray» del motor común (la cabeza con gatillo en vez de la tapa; «izq»: la
// boquilla mira a la izquierda, hacia el banco).
const BX = 3400; // el banco (acolchado de 3150 a 3650)
const SX = 3790; // el spray, en el suelo, a la derecha del banco
const LP = 3750; // donde se pone Laura para limpiar (de cara a la izquierda, el spray 100 px delante)
const SUJETA = { aL: -70, eL: -30, aR: 70, eR: 30 }; // con las dos manos delante del pecho
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [SX - 20, 1640, 1.6]; // el spray, de cerca
const R = [3600, 1500, 1.0]; // el banco y el spray
const C = [3560, 1450, 1.1]; // Rubén termina
const L = [3250, 1450, 1.1]; // Laura pregunta
const A2 = [SX - 10, 1640, 1.6];
const P = [3600, 1440, 1.05]; // Laura limpia el banco
const CX = 3500;
const SPRAY = { cuerpo: "#BAE6FD", borde: "#7CC4EA", tapa: "#16A34A", raya: "#0F7A35", banda: "#0E7490", texto: "LIMPIADOR", sub: "SPRAY", subColor: "#CFFAFE" };

export default {
  numero: 113,
  sinMarcador: true,
  palabras: {
    spray: ["spray"], estoy: ["Estoy"], justo: ["justo"], y1: ["y", 1], todos: ["todos"], largo: ["largo"], uno: ["Uno"], deja: ["deja"], sudado: ["sudado"],
    y2: ["y", 2], va: ["va"], hay: ["Hay"], yo1: ["Yo", 1], yo2: ["Yo", 2], por: ["Por"], usa: ["usa"], consejo: ["Consejo"], cuando: ["cuando"],
    limpia: ["limpia"], para2: ["para", 2], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "spray", "limpiar", "gym", "banco", "todos", "largo", "termina", "sudado", "va", "limpiar", "yo", "fin", "usa", "consejo",
    "termines", "limpia", "maquina", "siguiente", "limpias", "comenta"],

  cam: [
    ...plano(0, ["estoy", -0.01], A, true),
    ...plano("estoy", ["uno", -0.01], R),
    ...plano("uno", ["hay", -0.01], C),
    ...plano("hay", ["yo1", -0.01], L),
    ...plano("yo1", ["por", -0.01], A2),
    ...plano("por", ["consejo", -0.25], P),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", 0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["yo1", 0.03, 2]],

  actores: {
    flaco: {
      x: [[0, 4400], [["justo", 0], 4400], [["uno", -0.05], 3000, "lin"]],
      face: [[0, -1]],
      oculto: [[0, ["justo", -0.02]], [["uno", -0.02], null]],
      pose: [[0, "telefono"]],
      gesto: [[0, "neutro"]],
      mira: [[0, 0.3, 0.6]],
    },
    marta: {
      x: [[0, 4700], [["y1", 0], 4700], [["uno", -0.05], 3050, "lin"]],
      face: [[0, -1]],
      oculto: [[0, ["y1", -0.02]], [["uno", -0.02], null]],
      trota: [[["y1", 0], ["uno", 0]]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    ruben: {
      x: [[0, 3560], [["y2", 0], 3560], [["va", 0.6], 4700, "lin"]],
      face: [[0, -1], ["y2", 1]],
      oculto: [[0, ["uno", -0.02]], [["hay", -0.02], null]],
      pose: [[0, "toalla"]],
      gesto: [[0, "cansado"], ["deja", "sonrisa"], ["y2", "orgullo"]],
      mira: [[0, 0.6, 0.4], ["y2", 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 3000], [["por", -0.01], 3000], ["por", LP, "step"]],
      face: [[0, 1], ["por", -1]],
      oculto: [[0, ["hay", -0.02]]],
      habla: [["hay", ["yo1", -0.1]]],
      pose: [[0, "reposo"], [["hay", 0], "reposo"], [["hay", 0.2], "senala", "back"], [["yo1", -0.05], "senala"], ["por", SUJETA, "step"]],
      gesto: [[0, "ceja"], ["por", "sonrisa"], ["usa", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.5], ["por", 0.6, 0.4], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "banco", x: BX, y: 1548, t0: -1,
      cejas: [[0, 0], ["sudado", -1], ["usa", 0.6], ["consejo", 0]],
      mira: [[0, 0], ["uno", 1], ["hay", -1], ["por", 1], ["consejo", 0]],
    },
    { tipo: "icono", x: BX - 150, y: 1505, icono: "drop", color: "#8FD3FF", size: 54, deco: true, t0: "sudado", t1: ["usa", 0.25] },
    { tipo: "icono", x: BX - 10, y: 1495, icono: "drop", color: "#8FD3FF", size: 60, deco: true, t0: "sudado", t1: ["usa", 0.25] },
    { tipo: "icono", x: BX + 140, y: 1508, icono: "drop", color: "#8FD3FF", size: 50, deco: true, t0: "sudado", t1: ["usa", 0.25] },
    {
      // el spray: habla, saluda a los que pasan y por fin lo usan
      tipo: "botevivo", x: SX, y: 1800, s: 0.42, alto: 200, t0: -1, spray: "izq", diseno: SPRAY, lineas: [1, 2, 3, 5, 6, 7],
      xk: [[0, SX], [["por", -0.01], SX], ["por", LP - 100, "step"]],
      yk: [[0, 1800], [["por", -0.01], 1800], ["por", 1470, "step"]],
      emo: [[0, "alegre"], ["largo", "triste"], ["uno", "seria"], ["sudado", "enfadada"], ["hay", "sorpresa"], ["yo1", "feliz"], ["consejo", "alegre"]],
      brazos: [[0, "jarras"], ["todos", "saludo"], ["largo", "triste"], ["uno", "jarras"], ["sudado", "senala"], ["va", "abiertos"], ["hay", "abajo"],
        ["yo1", "arriba"], ["por", "abajo"], ["usa", "arriba"], ["consejo", "dedo"], ["tu", "saludo"]],
      saltos: ["yo1", "yo2"],
      saluda: [[["todos", 0], ["largo", 0.3]], [["tu", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["estoy", -1, 0], ["todos", 1, 0], ["uno", -1, 0], ["va", 1, 0], ["hay", -1, 0], ["yo1", 0, 0.2], ["por", -1, 0.4], ["consejo", 0, 0.2]],
    },
    { tipo: "icono", x: LP - 280, y: 1330, icono: "sparkle", color: "#0284C7", size: 76, deco: true, t0: "usa", t1: ["consejo", -0.1] },
    { tipo: "icono", x: LP - 380, y: 1410, icono: "sparkle", color: "#0EA5E9", size: 62, deco: true, t0: "usa", t1: ["consejo", -0.1] },
    { tipo: "brillos", x: BX, y: 1480, t0: ["usa", 0.25], t1: ["consejo", 0.2] },
    { tipo: "pildora", x: A[0], y: 1440, texto: "POV: EL SPRAY DEL GYM", icono: "spray-bottle", color: "#16A34A", t0: -1, t1: ["estoy", -0.02], size: 30, w: 520 },
    { tipo: "pildora", x: R[0], y: 1120, texto: "JUSTO AL LADO DEL BANCO", icono: "map-pin", color: "#1D6BFF", t0: "justo", t1: ["y1", -0.05], size: 48, w: 920 },
    { tipo: "pildora", x: R[0], y: 1120, texto: "…Y TODOS PASAN DE LARGO", icono: "person-simple-walk", color: "#6B7280", t0: "y1", t1: ["uno", -0.05], size: 48, w: 920 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "UNO TERMINA…", icono: "barbell", color: "#6B7280", t0: "uno", t1: ["deja", -0.05], size: 44, w: 540 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "DEJA EL BANCO SUDADO", icono: "drop", color: "#0EA5E9", t0: "deja", t1: ["y2", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "…Y SE VA", icono: "person-simple-walk", color: "#EF4444", t0: "y2", t1: ["hay", -0.05], size: 44, w: 400 },
    { tipo: "pildora", x: L[0], y: 1110, texto: "«¿ALGO PARA LIMPIAR?»", icono: "magnifying-glass", color: "#DB2777", t0: "hay", t1: ["yo1", -0.05], size: 44, w: 780 },
    { tipo: "pildora", x: A2[0], y: 1440, texto: "¡YO! ¡YO!", icono: "hand-waving", color: "#16A34A", t0: "yo1", t1: ["por", -0.05], size: 32, w: 400 },
    { tipo: "pildora", x: P[0], y: 1100, texto: "¡POR FIN ME USAN!", icono: "spray-bottle", color: "#16A34A", t0: "por", t1: ["consejo", 0.1], size: 46, w: 680 },
  ],
  tarjeta: {
    x: CX - 500, y: 750, w: 1000, t0: "consejo", hasta: ["tu", 0.6], cierra: ["tu", 0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cuando", icono: "check-circle", color: "#16A34A", texto: "CUANDO TERMINES…", size: 54 },
      { t: "limpia", icono: "spray-bottle", color: "#0EA5E9", texto: "LIMPIA LA MÁQUINA", size: 54 },
      { t: "para2", icono: "users", color: "#1D6BFF", texto: "PARA EL SIGUIENTE", size: 54 },
    ],
  },
  cta: { t: ["tu", 0.35], siguenos: "comenta", x: CX, y: 892, titulo: "¿LA LIMPIAS SIEMPRE?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡spray y toalla!" },

  sfx: [
    ["spray", "pop-2", -14, "el spray"],
    ...["estoy", "uno", "hay", "yo1", "por"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["justo", "pop-1", -15, "al lado del banco"],
    ["todos", "pop-3", -16, "pasan de largo"],
    ["sudado", "pop-3", -15, "sudado"],
    ["y2", "pop-2", -16, "y se va"],
    ["hay", "pop-1", -15, "¿algo para limpiar?"],
    ["yo1", "boing", -15, "¡yo!"],
    ["yo2", "boing", -16, "¡yo!"],
    ["usa", "whoosh-1", -14, "pssst"],
    [["usa", 0.25], "whoosh-1", -15, "pssst"],
    [["usa", 0.3], "campanilla", -15, "limpio"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cuando", "pop-2", -14, "fila"],
    ["limpia", "pop-2", -14, "fila"],
    ["para2", "pop-2", -14, "fila"],
    [["tu", 0.25], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
