// Vídeo viral 187: «El Armario · cap. 37: ¡concurso de talentos!» (lo pidió la llamada del cap. 36, con el ejemplo
// «¡concurso de talentos!»). Anteriormente: ¡noche de pelis! (los cinco en la encimera, a oscuras, con la tableta). Hoy se
// encienden las luces y en la balda hay un trofeo. El whey: ¡una voltereta! (gira 360° en el aire). El pre-entreno:
// «¡Me toca! ¡Bailo más rápido que nadie!» (baila a toda velocidad)… y se marea. La nueva: «¿Y tú qué sabes hacer?». La
// creatina: «Yo… estar aquí todos los días. Tres gramos, sin fallar». Solo los botes. Sin promesas de salud (solo la
// cantidad de la declaración autorizada).
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5555, wh: 5770, pr: 5985, ca: 6200, nu: 6415 }; // en la encimera (como al final del cap. 36)
const TB = 5985; // la tableta (anteriormente) y el trofeo (hoy), en el centro de la balda
const H = [5985, 1180, 0.83]; // anteriormente y hoy: la balda y la encimera
const WH = [5830, 1290, 1.05]; // el whey
const P = [5985, 1290, 1.12]; // el pre-entreno
const W = [5985, 1180, 0.95]; // la nueva le pregunta a la creatina: todos
const C = [5690, 1225, 1.12]; // la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// el pre-entreno baila a toda velocidad (se balancea de lado a lado) y luego se tambalea, mareado
const baile = (w, d0, n, cada = 0.14, a = 16) => Array.from({ length: n }, (_, k) => [[w, +(d0 + k * cada).toFixed(2)], k % 2 ? -a : a, "io"]);
const mareo = (w, d0, n, cada = 0.42, a = 9) => Array.from({ length: n }, (_, k) => [[w, +(d0 + k * cada).toFixed(2)], k % 2 ? -a : a, "io"]);
// los que miran (sin hablar): aplauden la voltereta, se ríen del baile
const EMO_RESTO = [[0, "feliz"], ["hoy", "alegre"], ["voltereta", "sorpresa"], [["voltereta", 0.7], "feliz"], ["bailo", "alegre"], ["marea", "sorpresa"],
  ["y2", "alegre"], ["yo", "seria"], ["tres", "feliz"]];
const BRAZOS_RESTO = [[0, "jarras"], ["hoy", "arriba"], [["hoy", 0.6], "jarras"], ["voltereta", "abiertos"], [["voltereta", 0.7], "arriba"], ["bailo", "jarras"],
  ["marea", "abiertos"], ["y2", "jarras"], ["tres", "arriba"]];
const mirada = (dx) => [[0, 0, -1], ["hoy", 0, 0.1], ["primero", -1, 0], ["me", dx, 0], ["y2", -1, 0], ["quien", 0, 0.2]];

export default {
  numero: 187,
  palabras: {
    anteriormente: ["Anteriormente"], noche: ["noche"], hoy: ["Hoy"], concurso1: ["concurso", 1], primero: ["Primero"], whey: ["whey"], una: ["una"],
    voltereta: ["voltereta"], me: ["Me"], bailo: ["Bailo"], nadie: ["nadie"], y1: ["y", 1], marea: ["marea"], y2: ["y", 2], sabes: ["sabes"],
    yo: ["Yo"], aqui: ["aquí"], todos: ["todos"], tres: ["Tres"], sin: ["sin"], quien: ["Quién"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "noche", "pelis", "hoy", "concurso", "talentos", "whey", "voltereta", "toca", "bailo", "rapido", "marea", "sabes", "hacer",
    "aqui", "todos", "dias", "tres", "gramos", "fallar", "gana", "comenta"],

  cam: [
    ...plano(0, ["primero", -0.01], H, true),
    ...plano("primero", ["me", -0.01], WH),
    ...plano("me", ["y2", -0.01], P),
    ...plano("y2", ["yo", -0.01], W),
    ...plano("yo", ["quien", -0.01], C),
    [["quien", 0], 5985, 1100 + 160, 0.97, "step"],
    [["quien", 0.35], 5985, 1100, 0.97, "io3"],
    [["fin", 0.5], 5985, 1099, 0.99, "s"],
  ],
  sacudidas: [[["voltereta", 0.75], 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // anteriormente: a oscuras, con la peli; hoy se encienden las luces
    { tipo: "oscuro", fondo: true, x: 4700, w: 2600, color: "#050A18", t0: -1, nivel: [[0, 0.72], [["hoy", -0.05], 0.72], [["hoy", 0.15], 0, "o"]] },
    { tipo: "foco", fondo: true, x: TB, y: ENCIMERA, alto: ENCIMERA - BALDA + 20, ancho: 560, t0: -1, t1: ["hoy", 0] },
    { tipo: "prop", que: "tabletPeli", fondo: true, x: TB, y: BALDA, s: 1.3, t0: -1, t1: ["hoy", 0] },
    { tipo: "icono", x: TB, y: BALDA - 95, icono: "trophy", color: "#F5B700", size: 150, deco: true, t0: "hoy", t1: ["quien", -0.05] },
    {
      // el whey: ¡una voltereta! (salta y gira entero en el aire)
      tipo: "botevivo", fondo: true, x: X.wh, y: ENCIMERA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], centroGiro: 206,
      yk: [[0, ENCIMERA], [["voltereta", -0.05], ENCIMERA], [["voltereta", 0.3], ENCIMERA - 170, "o"], [["voltereta", 0.7], ENCIMERA, "i"]],
      rot: [[0, 0], [["voltereta", 0], 0], [["voltereta", 0.68], -360, "io"], [["voltereta", 0.69], 0, "step"]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["primero", "feliz"], ["voltereta", "sorpresa"], [["voltereta", 0.7], "feliz"], ["bailo", "alegre"],
        ["marea", "sorpresa"], ["y2", "alegre"], ["yo", "seria"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["hoy", "arriba"], [["hoy", 0.6], "jarras"], ["primero", "posa"], ["voltereta", "arriba"], [["voltereta", 0.75], "posa"],
        ["bailo", "jarras"], ["marea", "abiertos"], ["y2", "jarras"], ["tres", "arriba"]],
      mira: mirada(0.6),
    },
    {
      // la crema de cacahuete
      tipo: "botevivo", fondo: true, x: X.ca, y: ENCIMERA, s: 0.7, alto: 100, t0: -1, diseno: CACA, habla: [],
      emo: EMO_RESTO, brazos: BRAZOS_RESTO, mira: mirada(-0.6), saltos: [["voltereta", 0.75]],
    },
    {
      // el pre-entreno: baila a toda velocidad… y se marea
      tipo: "botevivo", fondo: true, x: X.pr, y: ENCIMERA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 120, lineas: [3],
      saltos: [["me", 0]],
      rot: [[0, 0], [["bailo", -0.05], 0], ...baile("bailo", 0.05, 12), [["y1", -0.1], 0, "io"], ...mareo("y1", 0.05, 4), [["y2", 0.2], 0, "io"]],
      xk: [[0, X.pr], [["bailo", 0], X.pr], [["bailo", 0.4], X.pr - 40, "io"], [["bailo", 0.9], X.pr + 40, "io"], [["y1", -0.1], X.pr, "io"]],
      temblor: [[0, 0], [["marea", 0], 0], [["marea", 0.1], 0.4], [["y2", 0], 0.4], [["y2", 0.3], 0]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["voltereta", "sorpresa"], [["voltereta", 0.7], "alegre"], ["me", "feliz"], ["y1", "sorpresa"], ["marea", "aburrida"],
        ["y2", "alegre"], ["yo", "seria"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["hoy", "arriba"], [["hoy", 0.6], "jarras"], ["voltereta", "abiertos"], [["voltereta", 0.7], "arriba"], ["me", "dedo"],
        ["bailo", "arriba"], [["bailo", 0.3], "abiertos"], [["bailo", 0.6], "arriba"], [["bailo", 0.9], "abiertos"], [["bailo", 1.2], "arriba"],
        ["y1", "abajo"], ["y2", "jarras"], ["tres", "arriba"]],
      mira: [[0, 0, -1], ["hoy", 0, 0.1], ["primero", -1, 0], ["me", 0, 0.2], ["marea", 0, -0.6], ["y2", -1, 0], ["quien", 0, 0.2]],
    },
    {
      // la creatina de siempre: narra y su talento es estar ahí todos los días
      tipo: "botevivo", fondo: true, x: X.cr, y: ENCIMERA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 4, 6, 7],
      saltos: [["hoy", 0], ["tres", 0]],
      emo: [[0, "feliz"], ["hoy", "feliz"], ["primero", "alegre"], ["voltereta", "sorpresa"], [["voltereta", 0.7], "feliz"], ["bailo", "alegre"], ["marea", "sorpresa"],
        ["y2", "alegre"], ["yo", "seria"], ["aqui", "alegre"], ["tres", "feliz"], ["quien", "alegre"]],
      brazos: [[0, "jarras"], ["noche", "dedo"], ["hoy", "arriba"], [["hoy", 0.6], "jarras"], ["primero", "senala"], ["voltereta", "arriba"], [["voltereta", 0.7], "jarras"],
        ["me", "abajo"], ["marea", "abiertos"], ["y2", "jarras"], ["yo", "posa"], ["todos", "dedo"], ["tres", "arriba"], ["sin", "jarras"], ["quien", "saludo"]],
      saluda: [[["quien", 0.2], "fin"]],
      mira: [[0, 1, -1], ["hoy", 0, 0.1], ["primero", 1, 0], ["me", 1, 0], ["y2", 1, 0], ["yo", 0, 0.1], ["quien", 0, 0.2]],
    },
    {
      // la nueva: «¿y tú qué sabes hacer?»
      tipo: "botevivo", fondo: true, x: X.nu, y: ENCIMERA, s: 0.72, alto: 100, t0: -1, lineas: [5], saltos: [["voltereta", 0.8]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["voltereta", "sorpresa"], [["voltereta", 0.7], "feliz"], ["bailo", "alegre"], ["marea", "sorpresa"], ["y2", "alegre"],
        ["yo", "seria"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["hoy", "arriba"], [["hoy", 0.6], "jarras"], ["voltereta", "abiertos"], [["voltereta", 0.7], "arriba"], ["bailo", "jarras"],
        ["marea", "abiertos"], ["y2", "senala"], ["yo", "jarras"], ["tres", "arriba"]],
      mira: [[0, 0, -1], ["hoy", 0, 0.1], ["primero", -1, 0], ["me", -1, 0], ["y2", -1, 0], ["quien", 0, 0.2]],
    },
    { tipo: "icono", x: X.wh, y: 1110, icono: "star", color: "#F5B700", size: 80, tiembla: true, deco: true, t0: ["voltereta", 0.7], t1: ["me", -0.05] },
    { tipo: "icono", x: X.pr + 175, y: 1170, icono: "music-notes", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "bailo", t1: ["y1", -0.05] },
    { tipo: "icono", x: X.pr, y: 1150, dy: 0, icono: "spiral", color: "#A78BFA", size: 90, tiembla: true, deco: true, t0: "y1", t1: ["y2", -0.05] },
    { tipo: "icono", x: X.cr - 190, y: 1300, icono: "calendar-check", color: "#16A34A", size: 80, deco: true, t0: "todos", t1: ["quien", -0.05] },
    { tipo: "pildora", x: H[0], y: 630, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["noche", -0.05], size: 56, w: 760 },
    { tipo: "pildora", x: H[0], y: 630, texto: "…¡NOCHE DE PELIS!", icono: "film-slate", color: "#6D28D9", t0: "noche", t1: ["hoy", -0.25], size: 56, w: 800 },
    { tipo: "pildora", x: H[0], y: 630, texto: "HOY: ¡CONCURSO DE TALENTOS!", icono: "trophy", color: "#F59E0B", t0: "hoy", t1: ["primero", -0.25], size: 55, w: 1080 },
    { tipo: "pildora", x: WH[0], y: 900, texto: "PRIMERO, EL WHEY…", icono: "star", color: "#1D6BFF", t0: "primero", t1: ["una", -0.05], size: 50, w: 680 },
    { tipo: "pildora", x: WH[0], y: 900, texto: "…¡UNA VOLTERETA!", icono: "arrows-clockwise", color: "#16A34A", t0: "una", t1: ["me", -0.25], size: 50, w: 680 },
    { tipo: "pildora", x: P[0], y: 1050, texto: "«¡ME TOCA!»", icono: "hand-palm", color: "#EF4444", t0: "me", t1: ["bailo", -0.05], size: 46, w: 460 },
    { tipo: "pildora", x: P[0], y: 1050, texto: "«¡BAILO MÁS RÁPIDO!»", icono: "music-notes", color: "#F59E0B", t0: "bailo", t1: ["y1", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: P[0], y: 1050, texto: "…Y SE MAREA", icono: "spiral", color: "#6D28D9", t0: "y1", t1: ["y2", -0.25], size: 46, w: 520 },
    { tipo: "pildora", x: W[0], y: 690, texto: "«¿Y TÚ QUÉ SABES HACER?»", icono: "question", color: "#DB2777", t0: "y2", t1: ["yo", -0.25], size: 50, w: 900 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "«ESTAR AQUÍ…»", icono: "check-circle", color: "#16A34A", t0: "yo", t1: ["todos", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "…TODOS LOS DÍAS", icono: "calendar-check", color: "#1D6BFF", t0: "todos", t1: ["tres", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "3 g, SIN FALLAR", icono: "scales", color: "#16A34A", t0: "tres", t1: ["quien", -0.25], size: 52, w: 600 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comenta", x: 5985, y: 800, titulo: "¿QUIÉN GANA?", icono: "trophy", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el whey y su voltereta!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ["noche", "pop-2", -16, "¡noche de pelis!"],
    [["hoy", -0.05], "click-2", -10, "se encienden las luces"],
    [["hoy", 0.1], "campanilla", -16, "el trofeo"],
    ...["primero", "me", "y2", "yo"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["voltereta", "whoosh-1", -16, "la voltereta"],
    [["voltereta", 0.7], "golpe-madera", -16, "aterriza"],
    [["voltereta", 0.8], "pop-1", -16, "¡bien!"],
    ["bailo", "boing", -18, "baila"],
    ["marea", "crujido", -18, "se marea"],
    ["tres", "pop-2", -15, "3 gramos"],
    ["sin", "campanilla", -17, "sin fallar"],
    [["quien", -0.05], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
