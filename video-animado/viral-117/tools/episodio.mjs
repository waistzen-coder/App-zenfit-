// Vídeo viral 117: «El Armario · cap. 23: ¡la revancha!» (lo pidió la llamada del cap. 22: «¿Y en el cap. 23?», con el
// ejemplo «¡la revancha!»). Anteriormente: concurso de baile y empate. Hoy, la revancha, y el juego lo elige el
// pre-entreno: «¡Estatuas! Cuando pare la música… ¡nadie se mueve!». La música para (se corta de verdad) y todos se
// quedan congelados. El whey estornuda; el pre-entreno se ríe… y también se mueve. Otro empate: este armario no tiene
// remedio. Solo los botes (las personas no salen). Sin promesas de salud.
const CR_X = 5650, WH_X = 5990, PR_X = 6320; // la creatina (la jueza), el whey (en medio) y el pre-entreno
const G = [5970, 1250, 0.9]; // el armario entero
const P = [PR_X - 40, 1290, 1.2]; // el pre-entreno, de cerca
const W = [WH_X, 1260, 1.0]; // el whey
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const F1 = ["anteriormente", -0.1, 10]; // el recuerdo del baile, hasta «Hoy»
const F2 = ["cuando", 0, 7]; // suena la música… hasta que para
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (P, a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (P, amp) => golpes(P).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]);
const tramo = (P, fase, nivel) => golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]);
const luz = (fase, nivel) => [...tramo(F1, fase, nivel), [["hoy", 0], 0, "step"], ...tramo(F2, fase, nivel), [["para", 0], 0, "step"]];

export default {
  numero: 117,
  palabras: {
    anteriormente: ["Anteriormente"], concurso: ["concurso"], hoy: ["Hoy"], revancha: ["revancha"], y2: ["Y", 2], juego: ["juego"],
    estatuas: ["Estatuas"], cuando: ["Cuando"], nadie1: ["nadie", 1], musica2: ["música", 2], para: ["para"], nadie2: ["Nadie", 2],
    nadie3: ["Nadie", 3], y3: ["Y", 3], estornuda: ["estornuda"], el5: ["El", 5], rie: ["ríe"], y4: ["y", 4], mueve3: ["mueve", 3],
    resultado: ["Resultado"], otro: ["Otro"], empate2: ["empate", 2], este: ["Este"], no: ["no"], pasa: ["pasa"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "baile", "empate", "revancha", "juego", "elige", "estatuas", "musica", "nadie", "mueve", "para", "respira", "whey",
    "estornuda", "rie", "tambien", "resultado", "remedio", "veinticuatro", "comenta"],

  cam: [
    ...plano(0, ["y2", -0.01], G, true),
    ...plano("y2", ["cuando", -0.01], P),
    ...plano("cuando", ["y3", -0.01], G),
    ...plano("y3", ["el5", -0.01], W),
    ...plano("el5", ["resultado", -0.01], P),
    ...plano("resultado", ["pasa", -0.3], G),
    [["pasa", 0.1], 5970, 1053, 0.98, "io3"],
    [["fin", 0.5], 5970, 1052, 0.99, "s"],
  ],
  sacudidas: [["revancha", 0.05, 2], ["estornuda", 0.05, 3], ["empate2", 0.05, 2]],
  musica: {
    // la música se corta de verdad en «para» y no vuelve hasta el resultado
    curva: [[0, -24], [["y2", -0.02], -24], [["y2", 0.1], -30], [["cuando", -0.02], -30], [["cuando", 0.15], -21], [["para", -0.02], -21],
      [["para", 0.04], -80], [["resultado", -0.02], -80], [["resultado", 0.4], -28], [["pasa", 0], -28], [["pasa", 0.4], -26]],
  },

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0.45], [["pasa", -0.3], 0.45], [["pasa", 0.2], 0, "io"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.18) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.16) },
    {
      // la creatina: narra y hace de jueza (en las estatuas no juega: vigila)
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6, 7, 8],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["revancha", "sorpresa"], ["juego", "alegre"], ["para", "seria"], ["estornuda", "sorpresa"], ["rie", "enfadada"],
        ["resultado", "seria"], ["empate2", "aburrida"], ["pasa", "alegre"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "jarras"), ["hoy", "dedo"], ["revancha", "abiertos"], ["juego", "senala"], ["cuando", "jarras"],
        ["estornuda", "senala"], ["el5", "senala"], ["resultado", "dedo"], ["empate2", "abiertos"], ["este", "jarras"], ["pasa", "saludo"]],
      rot: [[0, 0], ...vaiven(F1, 6), [["hoy", 0], 0, "o"]],
      saluda: [[["pasa", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hoy", 0, 0.2], ["juego", 1, 0], ["cuando", 0, 0.2], ["nadie2", 1, 0], ["nadie3", 0.4, -0.3], ["y3", 1, 0], ["el5", 1, 0],
        ["resultado", 0, 0.2], ["pasa", 0, 0.2]],
    },
    {
      // el pre-entreno: quiere la revancha, elige el juego… y se ríe
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [3], diseno: PRE, centroGiro: 206,
      emo: [[0, "feliz"], ["hoy", "enfadada"], ["estatuas", "feliz"], ["para", "seria"], ["estornuda", "sorpresa"], ["rie", "feliz"], ["resultado", "triste"],
        ["empate2", "sorpresa"], ["pasa", "alegre"]],
      brazos: [[0, "arriba"], ...baile(F1, "arriba", "abiertos"), ["hoy", "jarras"], ["y2", "dedo"], ["estatuas", "arriba"], ...baile(F2, "abiertos", "arriba"),
        ["rie", "jarras"], ["mueve3", "arriba"], ["resultado", "abajo"], ["empate2", "abiertos"], ["pasa", "arriba"]],
      saltos: ["revancha", "mueve3"],
      rot: [[0, 0], ...vaiven(F1, 8), [["hoy", 0], 0, "o"], [["cuando", 0], 0], ...vaiven(F2, 8), [["para", 0], 8], [["rie", 0], 8], [["rie", 0.3], 0, "io"]],
      temblor: [[0, 0], [["rie", 0], 0], [["rie", 0.1], 0.35], [["mueve3", -0.05], 0.35], ["mueve3", 0]],
      mira: [[0, 0, 0.2], ["hoy", -1, 0], ["y2", 0, 0.2], ["cuando", 0, 0.2], ["estornuda", -1, 0], ["resultado", -1, 0], ["pasa", 0, 0.2]],
    },
    {
      // el whey: se queda congelado… hasta que estornuda
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY,
      emo: [[0, "feliz"], ["hoy", "alegre"], ["para", "seria"], ["estornuda", "sorpresa"], ["el5", "alegre"], ["resultado", "alegre"], ["empate2", "feliz"]],
      brazos: [[0, "arriba"], ...baile(F1, "abiertos", "arriba"), ["hoy", "jarras"], ["y2", "abajo"], ...baile(F2, "posa", "arriba"), ["estornuda", "abiertos"], ["el5", "abajo"],
        ["resultado", "jarras"], ["empate2", "arriba"], ["pasa", "saludo"]],
      saltos: ["estornuda"],
      rot: [[0, 0], ...vaiven(F1, 10), [["hoy", 0], 0, "o"], [["cuando", 0], 0], ...vaiven(F2, 10), [["para", 0], 10], [["estornuda", 0], 10],
        [["estornuda", 0.15], -6, "io"], [["estornuda", 0.4], 0, "io"]],
      temblor: [[0, 0], [["estornuda", 0], 0], [["estornuda", 0.05], 0.5], [["estornuda", 0.4], 0.5], [["estornuda", 0.5], 0]],
      saluda: [[["pasa", 0.3], "fin"]],
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["cuando", 0, 0.2], ["el5", 1, 0], ["resultado", -1, 0], ["pasa", 0, 0.2]],
    },
    { tipo: "prop", fondo: true, que: "altavoz", x: 5700, y: 1683, s: 0.9, t0: -1 },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: 4, dy: -300, t0: -1, t1: "hoy" },
    { tipo: "icono", x: 5700, y: 1540, icono: "music-notes", color: "#C4B5FD", size: 90, tiembla: true, deco: true, t0: "cuando", t1: ["para", -0.02] },
    { tipo: "icono", x: 5700, y: 1540, icono: "speaker-slash", color: "#E5E7EB", size: 90, deco: true, t0: "para", t1: ["resultado", -0.05] },
    { tipo: "icono", x: WH_X - 250, y: 1060, icono: "wind", color: "#BFDBFE", size: 100, tiembla: true, deco: true, t0: "estornuda", t1: ["el5", -0.05] },
    { tipo: "icono", x: WH_X + 250, y: 1060, icono: "wind", color: "#BFDBFE", size: 100, tiembla: true, deco: true, rot: 180, t0: "estornuda", t1: ["el5", -0.05] },
    { tipo: "icono", x: PR_X + 170, y: 1100, icono: "smiley", color: "#FACC15", size: 90, tiembla: true, deco: true, t0: "rie", t1: ["resultado", -0.05] },
    { tipo: "icono", x: PR_X, y: 1100, icono: "trophy", color: "#F59E0B", size: 100, deco: true, t0: "empate2", t1: ["pasa", -0.1] },
    { tipo: "icono", x: WH_X, y: 975, icono: "trophy", color: "#F59E0B", size: 100, deco: true, t0: "empate2", t1: ["pasa", -0.1] },
    { tipo: "pildora", x: G[0], y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["concurso", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: G[0], y: 820, texto: "BAILE… Y EMPATE", icono: "handshake", color: "#EC4899", t0: "concurso", t1: ["hoy", -0.05], size: 58, w: 760 },
    { tipo: "pildora", x: G[0], y: 820, texto: "HOY: ¡LA REVANCHA!", icono: "sword", color: "#D62828", t0: "hoy", t1: ["y2", -0.05], size: 58, w: 860 },
    { tipo: "pildora", x: P[0], y: 985, texto: "EL JUEGO LO ELIGE ÉL", icono: "hand-pointing", color: "#D62828", t0: "juego", t1: ["estatuas", -0.05], size: 42, w: 700 },
    { tipo: "pildora", x: P[0], y: 985, texto: "«¡ESTATUAS!»", icono: "person-simple", color: "#D62828", t0: "estatuas", t1: ["cuando", -0.05], size: 46, w: 500 },
    { tipo: "pildora", x: G[0], y: 820, texto: "«CUANDO PARE LA MÚSICA…»", icono: "music-notes", color: "#8B5CF6", t0: "cuando", t1: ["nadie1", -0.05], size: 52, w: 980 },
    { tipo: "pildora", x: G[0], y: 820, texto: "«…¡NADIE SE MUEVE!»", icono: "hand-palm", color: "#D62828", t0: "nadie1", t1: ["musica2", -0.05], size: 56, w: 860 },
    { tipo: "pildora", x: G[0], y: 820, texto: "LA MÚSICA PARA…", icono: "speaker-slash", color: "#6B7280", t0: "musica2", t1: ["nadie2", -0.05], size: 58, w: 760 },
    { tipo: "pildora", x: G[0], y: 820, texto: "NADIE SE MUEVE…", icono: "pause", color: "#6B7280", t0: "nadie2", t1: ["nadie3", -0.05], size: 58, w: 760 },
    { tipo: "pildora", x: G[0], y: 820, texto: "NADIE RESPIRA…", icono: "pause", color: "#6B7280", t0: "nadie3", t1: ["y3", -0.05], size: 58, w: 720 },
    { tipo: "pildora", x: W[0], y: 880, texto: "Y EL WHEY…", icono: "eyes", color: "#5B3A29", t0: "y3", t1: ["estornuda", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: W[0], y: 880, texto: "…¡ESTORNUDA!", icono: "wind", color: "#1D6BFF", t0: "estornuda", t1: ["el5", -0.05], size: 52, w: 560 },
    { tipo: "pildora", x: P[0], y: 985, texto: "SE RÍE…", icono: "smiley", color: "#F59E0B", t0: "rie", t1: ["y4", -0.05], size: 46, w: 360 },
    { tipo: "pildora", x: P[0], y: 985, texto: "…¡Y TAMBIÉN SE MUEVE!", icono: "x-circle", color: "#D62828", t0: "y4", t1: ["resultado", -0.05], size: 42, w: 740 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¿RESULTADO?", icono: "question", color: "#6B7280", t0: "resultado", t1: ["otro", -0.05], size: 58, w: 600 },
    { tipo: "pildora", x: G[0], y: 820, texto: "¡OTRO EMPATE!", icono: "handshake", color: "#F59E0B", t0: "otro", t1: ["este", -0.05], size: 60, w: 640 },
    { tipo: "pildora", x: G[0], y: 820, texto: "ESTE ARMARIO…", icono: "door", color: "#1D6BFF", t0: "este", t1: ["no", -0.05], size: 58, w: 660 },
    { tipo: "pildora", x: G[0], y: 820, texto: "…NO TIENE REMEDIO", icono: "smiley-meh", color: "#1D6BFF", t0: "no", t1: ["pasa", -0.1], size: 58, w: 820 },
  ],
  cta: { t: ["pasa", -0.05], siguenos: "comenta", x: 5970, y: 800, titulo: "¿Y EN EL CAP. 24?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el karaoke!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y2", "cuando", "y3", "el5", "resultado"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["concurso", "pop-2", -15, "baile y empate"],
    [["revancha", 0.05], "punch", -13, "¡la revancha!"],
    ["juego", "pop-3", -15, "el juego lo elige él"],
    ["estatuas", "boing", -15, "¡estatuas!"],
    ["nadie1", "pop-2", -15, "nadie se mueve"],
    ["para", "rebobinado", -12, "la música para"],
    ["estornuda", "boing", -12, "¡estornuda!"],
    [["estornuda", 0.05], "whoosh-2", -15, "el aire del estornudo"],
    ["rie", "pop-3", -15, "se ríe"],
    ["mueve3", "boing", -14, "y también se mueve"],
    ["otro", "pop-2", -15, "otro"],
    [["empate2", 0.05], "golpe-climax", -14, "¡empate!", 1.0],
    ["no", "pop-1", -15, "no tiene remedio"],
    [["pasa", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
