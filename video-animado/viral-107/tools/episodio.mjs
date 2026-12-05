// Vídeo viral 107: «El Armario · cap. 21: ¡que baile el whey!» (lo pidió la llamada del cap. 20: «¿Qué pasa en el
// capítulo veintiuno?», con el ejemplo «¡que baile el whey!»). Anteriormente: llegó la vecina con su altavoz y la fiesta
// siguió, bajito. Hoy todos bailan… menos el whey. El pre-entreno: «¡Que baile el whey!». Pero el whey dice que no sabe
// bailar. La creatina le enseña el paso (un pasito a la izquierda, otro a la derecha, arriba los brazos) y el whey se
// viene arriba: ya no hay quien lo pare. Solo los botes (las personas no salen). Sin promesas de salud.
// Salen la creatina (narra), el whey y el pre-entreno; el repuesto y el omega 3 no, para que los botes se vean grandes.
// Los botes y el altavoz llevan «fondo: true»: se pintan detrás de los textos.
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina, el whey (en medio) y el pre-entreno
const G = [5970, 1250, 0.9]; // el armario entero
const W = [WH_X, 1330, 1.25]; // el whey, de cerca
const T = [5990, 1150, 0.9]; // la clase de baile
const W2 = [WH_X - 60, 1300, 1.1]; // el whey se viene arriba
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const F1 = ["anteriormente", -0.1, 20]; // la fiesta, hasta el «¡que baile el whey!»
const F2 = ["tranquilo", 0, 11]; // la clase de baile
const WB = ["el6", 0, 7]; // el whey se viene arriba (y todos con él)
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (P, a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (P, amp) => golpes(P).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]);
const tramo = (P, fase, nivel) => golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]);
const luz = (fase, nivel) => [
  ...tramo(F1, fase, nivel), [["que1", 0], 0, "step"], ...tramo(F2, fase, nivel * 0.7), ...tramo(WB, fase, nivel * 1.3), [["pasa", -0.3], 0, "step"],
];
// los que bailan: se paran en el «¡que baile el whey!» (señalan al whey) y vuelven a bailar en la clase
const fiesta = (amp) => [[0, 0], ...vaiven(F1, amp), [["que1", 0], 0, "o"], [["tranquilo", 0], 0], ...vaiven(F2, amp), ...vaiven(WB, amp), [["pasa", 0], 0, "o"]];
const brazosFiesta = (a, b) => [[0, a], ...baile(F1, a, b), ["que1", "senala"], ["pero", "abajo"], ...baile(F2, a, b), ...baile(WB, a, b), ["pasa", "saludo"]];

export default {
  numero: 107,
  palabras: {
    anteriormente: ["Anteriormente"], vecina: ["vecina"], fiesta: ["fiesta"], bajito: ["bajito"], hoy: ["Hoy"], todos: ["todos"], menos: ["menos"],
    que1: ["Que", 1], que2: ["Que", 2], pero: ["Pero"], el6: ["El", 6], y2: ["y", 2], no: ["no"], tranquilo: ["Tranquilo"], pasito: ["pasito"], izquierda: ["izquierda"],
    otro: ["otro"], derecha: ["derecha"], arriba1: ["arriba", 1], viene: ["viene"], arriba2: ["arriba", 2], ya: ["ya"], no2: ["no", 2],
    pare: ["pare"], pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "vecina", "altavoz", "fiesta", "bajito", "todos", "bailan", "menos", "whey", "baile", "bailar", "tranquilo", "pasito",
    "izquierda", "derecha", "arriba", "brazos", "pare", "veintidos", "comenta"],

  cam: [
    ...plano(0, ["que1", -0.01], G, true),
    ...plano("que1", ["pero", -0.01], G),
    ...plano("pero", ["tranquilo", -0.01], W),
    ...plano("tranquilo", ["el6", -0.01], T),
    ...plano("el6", ["ya", -0.01], W2),
    ...plano("ya", ["pasa", -0.3], G),
    [["pasa", 0.1], 5970, 1053, 0.98, "io3"],
    [["fin", 0.5], 5970, 1052, 0.99, "s"],
  ],
  sacudidas: [["que2", 0.05, 2], ["el6", 0.05, 3]],
  musica: {
    curva: [[0, -24], [["que1", -0.02], -24], [["que1", 0.1], -34], [["tranquilo", -0.02], -34], [["tranquilo", 0.3], -26], [["el6", -0.02], -26],
      [["el6", 0.1], -20], [["pasa", 0], -20], [["pasa", 0.4], -26]],
  },

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0.45], [["pasa", -0.3], 0.45], [["pasa", 0.2], 0, "io"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.18) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.16) },
    {
      // la creatina: narra y enseña el paso
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6, 7],
      emo: [[0, "feliz"], ["menos", "seria"], ["que1", "alegre"], ["pero", "seria"], ["tranquilo", "alegre"], ["el6", "feliz"], ["pasa", "alegre"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "jarras"), ["que1", "senala"], ["pero", "abajo"], ["tranquilo", "dedo"], ["pasito", "izq"],
        ["derecha", "senala"], ["arriba1", "arriba"], ...baile(WB, "arriba", "posa"), ["pasa", "saludo"]],
      rot: [[0, 0], ...vaiven(F1, 6), [["que1", 0], 0, "o"], [["izquierda", 0], 0], [["izquierda", 0.25], -12, "io"], [["derecha", 0.25], 12, "io"],
        [["arriba1", 0.25], 0, "io"], ...vaiven(WB, 6), [["pasa", 0], 0, "o"]],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["menos", 1, 0], ["que1", 1, 0], ["tranquilo", 1, 0.1], ["el6", 1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: el que pide que baile el whey
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3], diseno: PRE,
      emo: [[0, "feliz"], ["que1", "alegre"], ["pero", "sorpresa"], ["tranquilo", "feliz"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "abiertos"), ["que1", "arriba"], ["que2", "izq"], ["pero", "abajo"], ...baile(F2, "arriba", "abiertos"),
        ...baile(WB, "arriba", "abiertos"), ["pasa", "arriba"]],
      saltos: ["que1", "que2", "el6"],
      rot: fiesta(8),
      mira: [[0, 0, 0.2], ["que1", -1, 0], ["pero", -1, 0.1], ["pasa", 0, 0.2]],
    },
    {
      // el whey: quieto con sus gafas… hasta que aprende el paso
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY,
      emo: [[0, "seria"], ["que1", "sorpresa"], ["pero", "triste"], ["tranquilo", "sorpresa"], ["izquierda", "seria"], ["arriba1", "alegre"], ["el6", "feliz"]],
      brazos: [[0, "jarras"], ["que1", "abiertos"], ["pero", "triste"], [["izquierda", 0.3], "izq"], [["derecha", 0.3], "senala"], [["arriba1", 0.3], "arriba"],
        ...baile(WB, "arriba", "abiertos"), ["pasa", "saludo"]],
      saltos: ["viene", "arriba2", "ya", "pare"],
      rot: [[0, 0], [["izquierda", 0.3], 0], [["izquierda", 0.55], -12, "io"], [["derecha", 0.55], 12, "io"], [["arriba1", 0.55], 0, "io"],
        ...vaiven(WB, 10), [["pasa", 0], 0, "o"]],
      temblor: [[0, 0], [["pero", 0], 0], [["pero", 0.1], 0.4], [["tranquilo", -0.05], 0.4], ["tranquilo", 0]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, -1, 0], ["que1", 1, 0], ["pero", 0, 0.4], ["tranquilo", -1, 0], ["el6", 0, 0.2]],
    },
    { tipo: "prop", fondo: true, que: "altavoz", x: 5700, y: 1683, s: 0.9, t0: -1 },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: 4, dy: -300, t0: -1, t1: "menos" },
    { tipo: "brillos", x: WH_X, y: 1300, t0: "el6", t1: ["pasa", -0.1] },
    { tipo: "icono", x: WH_X - 280, y: 1080, icono: "disco-ball", color: "#E5E7EB", size: 150, late: true, deco: true, t0: "el6", t1: ["ya", -0.05] },
    { tipo: "pildora", x: G[0], y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "TODOS BAILAN…", icono: "music-notes", color: "#EC4899", t0: "todos", t1: ["que1", -0.05], size: 58, w: 680 },
    { tipo: "pildora", x: WH_X, y: 975, texto: "…MENOS EL WHEY", icono: "smiley-meh", color: "#6B7280", t0: "menos", t1: ["que1", -0.05], size: 56, w: 660 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡QUE BAILE EL WHEY!", icono: "megaphone", color: "#D62828", t0: "que1", t1: ["pero", -0.05], size: 58, w: 860 },
    { tipo: "pildora", x: W[0], y: 1010, texto: "PERO… NO SABE BAILAR", icono: "smiley-sad", color: "#6B7280", t0: "pero", t1: ["tranquilo", -0.05], size: 42, w: 720 },
    { tipo: "pildora", x: W2[0], y: 940, texto: "¡EL WHEY SE VIENE ARRIBA!", icono: "fire", color: "#F59E0B", t0: "el6", t1: ["ya", -0.05], size: 44, w: 800 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡YA NO HAY QUIEN LO PARE!", icono: "sneaker-move", color: "#EC4899", t0: "ya", t1: ["pasa", -0.1], size: 58, w: 1000 },
  ],
  tarjeta: {
    x: T[0] - 500, y: 660, w: 1000, t0: "tranquilo", hasta: "el6", cierra: ["el6", 0], titulo: "EL PASO", iconoTitulo: "sneaker-move",
    filas: [
      { t: "pasito", icono: "arrow-fat-left", color: "#1D6BFF", texto: "UN PASITO A LA IZQUIERDA", size: 52 },
      { t: "otro", icono: "arrow-fat-right", color: "#1D6BFF", texto: "OTRO A LA DERECHA", size: 52 },
      { t: "y2", icono: "arrow-fat-up", color: "#16A34A", texto: "¡ARRIBA LOS BRAZOS!", size: 52 },
    ],
  },
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 800, titulo: "¿Y EN EL CAP. 22?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡concurso de baile!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["que1", "pero", "tranquilo", "el6", "ya"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["todos", "pop-2", -15, "todos bailan"],
    ["menos", "pop-3", -16, "menos el whey"],
    [["que1", 0.05], "rebobinado", -14, "se para la música"],
    ["que2", "boing", -15, "¡que baile!"],
    ["pero", "pop-3", -16, "no sabe bailar"],
    ["pasito", "pop-2", -14, "fila"],
    ["otro", "pop-2", -14, "fila"],
    ["arriba1", "pop-2", -14, "fila"],
    [["el6", 0.05], "golpe-climax", -14, "¡se viene arriba!", 1.0],
    ["ya", "campanilla", -15, "no hay quien lo pare"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
