// Vídeo viral 112: «El Armario · cap. 22: ¡concurso de baile!» (lo pidió la llamada del cap. 21: «¿Qué pasa en el
// capítulo veintidós?», con el ejemplo «¡concurso de baile!»). Anteriormente: el whey aprendió a bailar y ya no había
// quien lo parara. Hoy, concurso de baile, y la jueza es la creatina. El pre-entreno: «¡Me toca! ¡Mirad qué giro!». Da
// vueltas y vueltas… y se marea. Le toca al whey: su paso (izquierda, derecha, arriba los brazos). ¿Quién gana? ¡Empate!
// Aquí bailamos todos. Solo los botes (las personas no salen). Sin promesas de salud.
// El pre-entreno gira sobre su centro con «centroGiro» (motor común) y se eleva un poco para no atravesar la encimera.
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina (la jueza), el whey (en medio) y el pre-entreno
const G = [5970, 1250, 0.9]; // el armario entero
const C = [CR_X, 1330, 1.15]; // la jueza, de cerca
const P = [PR_X - 40, 1330, 1.2]; // el giro del pre-entreno
const W = [WH_X, 1260, 1.0]; // el paso del whey
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const F1 = ["anteriormente", -0.1, 18]; // la fiesta, hasta «Y la jueza»
const F2 = ["me", 0, 12]; // el turno del pre-entreno
const F3 = ["le", 0, 12]; // el turno del whey
const F4 = ["aqui", 0, 4]; // aquí bailamos todos
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (P, a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (P, amp) => golpes(P).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]);
const tramo = (P, fase, nivel) => golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]);
const luz = (fase, nivel) => [
  ...tramo(F1, fase, nivel), [["y2", 0], 0, "step"], ...tramo(F2, fase, nivel * 0.6), ...tramo(F3, fase, nivel * 0.6), [["y6", 0], 0, "step"],
  ...tramo(F4, fase, nivel * 1.3), [["pasa", -0.3], 0, "step"],
];

export default {
  numero: 112,
  palabras: {
    anteriormente: ["Anteriormente"], aprendio: ["aprendió"], hoy: ["Hoy"], concurso: ["concurso"], y2: ["Y", 2], jueza: ["jueza"], yo: ["yo"],
    me: ["Me"], mirad: ["Mirad"], el3: ["El", 3], da: ["da"], vueltas2: ["vueltas", 2], y4: ["y", 4], marea: ["marea"], le: ["Le"], un: ["un"],
    izquierda: ["izquierda"], otro: ["otro"], derecha: ["derecha"], y5: ["y", 5], arriba: ["arriba"], y6: ["Y", 6], quien: ["quién", 2],
    empate: ["Empate"], aqui: ["Aquí"], pasa: ["pasa"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "whey", "bailar", "parara", "concurso", "baile", "jueza", "yo", "toca", "giro", "vueltas", "marea", "pasito", "izquierda",
    "derecha", "arriba", "brazos", "gana", "empate", "todos", "veintitres", "comenta"],

  cam: [
    ...plano(0, ["y2", -0.01], G, true),
    ...plano("y2", ["me", -0.01], C),
    ...plano("me", ["le", -0.01], P),
    ...plano("le", ["y6", -0.01], W),
    ...plano("y6", ["pasa", -0.3], G),
    [["pasa", 0.1], 5970, 1053, 0.98, "io3"],
    [["fin", 0.5], 5970, 1052, 0.99, "s"],
  ],
  sacudidas: [["jueza", 0.05, 2], ["empate", 0.05, 3]],
  musica: {
    curva: [[0, -24], [["y2", -0.02], -24], [["y2", 0.1], -30], [["me", -0.02], -30], [["me", 0.2], -25], [["y6", -0.02], -25], [["y6", 0.1], -31],
      [["empate", -0.02], -31], [["empate", 0.1], -20], [["pasa", 0], -20], [["pasa", 0.4], -26]],
  },

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0.45], [["pasa", -0.3], 0.45], [["pasa", 0.2], 0, "io"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.18) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.16) },
    {
      // la creatina: narra y hace de jueza
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6, 7],
      emo: [[0, "feliz"], ["y2", "seria"], ["yo", "alegre"], ["marea", "sorpresa"], ["le", "alegre"], ["arriba", "feliz"], ["y6", "seria"], ["empate", "feliz"],
        ["pasa", "alegre"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "jarras"), ["y2", "dedo"], ["yo", "jarras"], ["me", "abajo"], ["marea", "abiertos"], ["le", "senala"],
        ["arriba", "arriba"], ["y6", "dedo"], ["empate", "abiertos"], ...baile(F4, "arriba", "posa"), ["pasa", "saludo"]],
      rot: [[0, 0], ...vaiven(F1, 6), [["y2", 0], 0, "o"], [["aqui", 0], 0], ...vaiven(F4, 6), [["pasa", 0], 0, "o"]],
      saltos: ["concurso", "empate"],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["y2", 0, 0.2], ["me", 1, 0], ["le", 1, 0], ["y6", 0, 0.2], ["empate", 1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: gira, gira… y se marea
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [3], diseno: PRE, centroGiro: 206,
      emo: [[0, "feliz"], ["y2", "alegre"], ["me", "feliz"], ["da", "alegre"], ["marea", "aburrida"], ["le", "triste"], ["empate", "sorpresa"], ["aqui", "feliz"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "abiertos"), ["y2", "abajo"], ["me", "dedo"], ["mirad", "arriba"], ["da", "abiertos"], ["marea", "triste"],
        ["le", "abajo"], ["empate", "arriba"], ...baile(F4, "arriba", "abiertos"), ["pasa", "arriba"]],
      saltos: ["me"],
      yk: [[0, 1500], [["da", 0], 1500], [["da", 0.25], 1440, "io"], [["marea", -0.1], 1440], [["marea", 0.15], 1500, "io"]],
      rot: [[0, 0], ...vaiven(F1, 8), [["y2", 0], 0, "o"], [["da", 0], 0], [["marea", -0.1], 1080, "io"], [["marea", 0.2], 1068, "io"], [["marea", 0.45], 1092, "io"],
        [["marea", 0.7], 1072, "io"], [["le", 0], 1080, "io"], [["le", 0.01], 0, "step"], [["aqui", 0], 0], ...vaiven(F4, 8), [["pasa", 0], 0, "o"]],
      temblor: [[0, 0], [["marea", 0], 0], [["marea", 0.1], 0.4], [["le", -0.05], 0.4], ["le", 0]],
      mira: [[0, 0, 0.2], ["y2", -1, 0], ["me", 0, 0.2], ["marea", 0, 0.5], ["le", -1, 0], ["y6", -1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el whey: ahora sí sabe bailar
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY,
      emo: [[0, "feliz"], ["y2", "alegre"], ["marea", "sorpresa"], ["le", "alegre"], ["arriba", "feliz"], ["y6", "seria"], ["empate", "feliz"]],
      brazos: [[0, "arriba"], ...baile(F1, "abiertos", "arriba"), ["y2", "jarras"], ["le", "jarras"], ["izquierda", "izq"], ["derecha", "senala"], ["arriba", "arriba"],
        ["y6", "jarras"], ["empate", "arriba"], ...baile(F4, "abiertos", "arriba"), ["pasa", "saludo"]],
      saltos: ["arriba"],
      xk: [[0, WH_X], [["izquierda", 0], WH_X], [["izquierda", 0.3], WH_X - 70, "io"], [["derecha", 0], WH_X - 70], [["derecha", 0.3], WH_X + 40, "io"],
        [["arriba", 0], WH_X + 40], [["arriba", 0.3], WH_X, "io"]],
      rot: [[0, 0], ...vaiven(F1, 10), [["y2", 0], 0, "o"], [["izquierda", 0], 0], [["izquierda", 0.25], -12, "io"], [["derecha", 0], -12], [["derecha", 0.25], 12, "io"],
        [["arriba", 0], 12], [["arriba", 0.25], 0, "io"], [["aqui", 0], 0], ...vaiven(F4, 10), [["pasa", 0], 0, "o"]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["y2", -1, 0], ["me", 1, 0], ["le", 0, 0.2], ["y6", -1, 0], ["pasa", 0, 0.2]],
    },
    { tipo: "prop", fondo: true, que: "altavoz", x: 5700, y: 1683, s: 0.9, t0: -1 },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: 4, dy: -300, t0: -1, t1: "y2" },
    { tipo: "icono", x: CR_X - 235, y: 1240, icono: "gavel", color: "#F59E0B", size: 100, deco: true, t0: "jueza", t1: ["me", -0.05] },
    { tipo: "icono", x: PR_X, y: 1150, icono: "spiral", color: "#8B5CF6", size: 90, tiembla: true, deco: true, t0: "marea", t1: ["le", -0.05] },
    { tipo: "brillos", x: WH_X, y: 1300, t0: "arriba", t1: ["y6", -0.05] },
    { tipo: "icono", x: PR_X, y: 1100, icono: "trophy", color: "#F59E0B", size: 100, late: true, deco: true, t0: "empate", t1: ["pasa", -0.1] },
    { tipo: "icono", x: WH_X, y: 975, icono: "trophy", color: "#F59E0B", size: 100, late: true, deco: true, t0: "empate", t1: ["pasa", -0.1] },
    { tipo: "icono", x: CR_X, y: 1050, icono: "disco-ball", color: "#E5E7EB", size: 130, late: true, deco: true, t0: "aqui", t1: ["pasa", -0.1] },
    { tipo: "pildora", x: G[0], y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["aprendio", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "EL WHEY YA BAILA", icono: "sneaker-move", color: "#EC4899", t0: "aprendio", t1: ["hoy", -0.05], size: 58, w: 780 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡CONCURSO DE BAILE!", icono: "trophy", color: "#F59E0B", t0: "concurso", t1: ["y2", -0.05], size: 56, w: 920 },
    { tipo: "pildora", x: C[0], y: 1005, texto: "LA JUEZA… ¡SOY YO!", icono: "gavel", color: "#1D6BFF", t0: "jueza", t1: ["me", -0.05], size: 42, w: 680 },
    { tipo: "pildora", x: P[0], y: 985, texto: "«¡ME TOCA!»", icono: "hand-pointing", color: "#D62828", t0: "me", t1: ["el3", -0.05], size: 42, w: 460 },
    { tipo: "pildora", x: P[0], y: 1135, texto: "«¡MIRAD QUÉ GIRO!»", icono: "arrows-clockwise", color: "#D62828", t0: "mirad", t1: ["el3", -0.05], size: 42, w: 640 },
    { tipo: "pildora", x: P[0], y: 1005, texto: "VUELTAS… Y VUELTAS…", icono: "arrows-clockwise", color: "#8B5CF6", t0: "da", t1: ["y4", -0.05], size: 42, w: 660 },
    { tipo: "pildora", x: P[0], y: 1005, texto: "…¡Y SE MAREA!", icono: "spiral", color: "#8B5CF6", t0: "y4", t1: ["le", -0.05], size: 42, w: 520 },
    { tipo: "pildora", x: W[0], y: 880, texto: "LE TOCA AL WHEY", icono: "sneaker-move", color: "#EC4899", t0: "le", t1: ["un", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: W[0], y: 880, texto: "UN PASITO A LA IZQUIERDA", icono: "arrow-fat-left", color: "#1D6BFF", t0: "un", t1: ["otro", -0.05], size: 46, w: 920 },
    { tipo: "pildora", x: W[0], y: 880, texto: "OTRO A LA DERECHA", icono: "arrow-fat-right", color: "#1D6BFF", t0: "otro", t1: ["y5", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: W[0], y: 880, texto: "¡ARRIBA LOS BRAZOS!", icono: "arrow-fat-up", color: "#16A34A", t0: "y5", t1: ["y6", -0.05], size: 48, w: 780 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¿QUIÉN GANA?", icono: "ranking", color: "#6B7280", t0: "quien", t1: ["empate", -0.05], size: 58, w: 620 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡EMPATE!", icono: "handshake", color: "#F59E0B", t0: "empate", t1: ["aqui", -0.05], size: 60, w: 480 },
    { tipo: "pildora", x: G[0], y: 820, texto: "AQUÍ BAILAMOS TODOS", icono: "music-notes", color: "#EC4899", t0: "aqui", t1: ["pasa", -0.1], size: 56, w: 900 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 800, titulo: "¿Y EN EL CAP. 23?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la revancha!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y2", "me", "le", "y6"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["aprendio", "pop-2", -15, "el whey ya baila"],
    ["concurso", "campanilla", -14, "concurso de baile"],
    [["jueza", 0.05], "golpe-madera", -12, "el mazo"],
    ["me", "boing", -15, "¡me toca!"],
    ["mirad", "pop-3", -15, "mirad qué giro"],
    ["da", "whoosh-1", -15, "vueltas"],
    ["vueltas2", "whoosh-1", -15, "y vueltas"],
    ["marea", "boing", -14, "se marea"],
    ["un", "pop-2", -14, "paso"],
    ["otro", "pop-2", -14, "paso"],
    ["y5", "pop-2", -14, "paso"],
    ["arriba", "campanilla", -15, "arriba los brazos"],
    ["quien", "pop-3", -15, "¿quién gana?"],
    [["empate", 0.05], "golpe-climax", -14, "¡empate!", 1.0],
    ["aqui", "campanilla", -15, "bailamos todos"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
