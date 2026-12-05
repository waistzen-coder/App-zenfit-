// Vídeo viral 91: «El Armario · cap. 18: el flaco los pilla de fiesta» (lo pidió la llamada del cap. 17: «¡que el
// flaco los pille!»). El flaco se va al gym con su bolsa… y se deja la toalla en la encimera. ¡Fiesta otra vez!: el
// whey pincha, el pre-entreno baila y el omega 3 ya ni se esconde (baila en el suelo, bajo el foco). Y entonces se abre
// la puerta: se apagan las luces de fiesta, se corta la música y todos se quedan congelados a mitad de baile. «Nos ha
// pillado». Silencio… y el flaco deja la bolsa y se pone a bailar con ellos. Sin promesas de salud.
// Los botes, las luces y la toalla llevan «fondo: true»: se pintan detrás del flaco, que está delante de la encimera.
const OM_X = 5380, CR_X = 5600, NV_X = 5850, PR_X = 6080, WH_X = 6380, FL_X = 6700, VUELVE = 6580, FUERA = 7220;
const PISTA = 5640, SUELO_P = 1790; // el omega baja de la encimera al suelo de la cocina
const G0 = [6040, 1170, 0.7];
const FL = [6300, 1250, 0.85];
const PR = [PR_X, 1300, 1.3];
const PA = [6000, 1200, 0.78];
const OM = [PISTA, 1560, 1.4];
const WH = [WH_X, 1300, 1.3];
const FC = [6480, 1330, 1.2];
const PB = [6110, 1230, 0.8]; // el flaco baila: se ven todos
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
// dos fiestas: la primera de «fiesta» hasta que se abre la puerta; la segunda cuando el flaco se pone a bailar
const GOLPE = 0.36;
const P1 = ["fiesta2", -0.05, 14], P2 = ["pone", 0, 11];
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (a, b, v) => golpes(v).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const bailes = (a, b) => [...baile(a, b, P1), ...baile(a, b, P2)];
const vaiven = (amp) => [[0, 0], ...[P1, P2].flatMap((v, i) => [[[v[0], v[1] - 0.01], 0], ...golpes(v).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]), ...(i ? [] : [[["abre", 0.05], 0, "o"]])])];
const luz = (fase, nivel) => [[0, 0], ...[P1, P2].flatMap((v, i) => [...golpes(v).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]), ...(i ? [] : [[["abre", 0], 0, "step"]])])];
const CR_I = 5, OM_I = 9; // índices en «objetos»
const congela = [[0, 0], [["nos", 0], 0], [["nos", 0.1], 0.5], [["silencio", 0.6], 0.5], [["pone", 0], 0]];

export default {
  numero: 91,
  palabras: {
    anteriormente: ["Anteriormente"], fiesta1: ["fiesta", 1], casi: ["casi"], hoy: ["Hoy"], flaco2: ["flaco", 2], gym: ["gym"], toalla: ["toalla"],
    fiesta2: ["Fiesta", 2], otra: ["otra"], whey: ["whey"], pincha: ["pincha"], omega: ["omega"], ya: ["ya"], entonces: ["entonces"], abre: ["abre"], puerta: ["puerta"],
    nos: ["Nos", 2], silencio: ["Silencio"], pone: ["pone"], bailar: ["bailar"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "fiesta", "bienvenida", "pilla", "flaco", "gym", "toalla", "whey", "pincha", "omega", "esconde", "puerta", "pillado", "silencio", "bailar", "capitulo", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G0, true),
    ...plano("hoy", ["fiesta2", -0.01], FL),
    ...plano("fiesta2", ["whey", -0.01], PR),
    ...plano("whey", ["omega", -0.01], PA),
    ...plano("omega", ["entonces", -0.01], OM),
    ...plano("entonces", ["nos", -0.01], G0),
    ...plano("nos", ["silencio", -0.01], WH),
    ...plano("silencio", ["pone", -0.01], FC),
    ...plano("pone", ["que", -0.3], PB),
    [["que", 0.1], 6150, 1053, 0.98, "io3"],
    [["fin", 0.5], 6150, 1052, 0.99, "s"],
  ],
  sacudidas: [["abre", 0.05, 4]],
  musica: { curva: [[0, -27], [["fiesta2", -0.07], -27], [["fiesta2", 0.05], -21], [["abre", -0.02], -21], [["abre", 0.08], -40], [["pone", -0.05], -40], [["pone", 0.08], -21], [["que", 0], -21], [["que", 0.4], -25]] },

  actores: {
    flaco: {
      m: 0,
      x: [[0, FL_X], [["gym", 0.05], FL_X], [["toalla", 0.45], FUERA], [["abre", -0.25], FUERA], [["abre", 0.45], VUELVE]],
      y: [[0, 1800], ...golpes(P2).flatMap(([w, o]) => [[[w, o], 1800], [[w, o + 0.18], 1782, "o"]])],
      face: [[0, -1], [["gym", 0], 1], [["abre", 0], -1]],
      pose: [[0, "bolsa"], [["pone", -0.02], "bolsa"], ...baile("arriba", "flex", P2)],
      gesto: [[0, "sonrisa"], ["abre", "wow"], ["silencio", "serio"], ["pone", "sonrisa"], ["bailar", "orgullo"]],
      mira: [[0, 0.5, 0.1], ["abre", 0.7, 0.2], ["silencio", 0.9, 0.2], ["pone", 0.5, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0], [["fiesta2", -0.07], 0], [["fiesta2", 0.03], 0.5, "o"], [["abre", -0.01], 0.5], ["abre", 0, "step"], [["pone", -0.02], 0], [["pone", 0.08], 0.5, "o"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.2) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.18) },
    { tipo: "foco", fondo: true, x: PISTA, y: 1800, ancho: 140, alto: 760, t0: "omega", t1: "abre" },
    {
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 7, 8],
      emo: [[0, "alegre"], ["casi", "sorpresa"], ["hoy", "alegre"], ["fiesta2", "feliz"], ["abre", "sorpresa"], ["pone", "feliz"]],
      brazos: [[0, "abajo"], ["fiesta1", "arriba"], ["casi", "abajo"], ["toalla", "senala"], ...bailes("arriba", "jarras"), ["que", "saludo"]],
      saluda: [[["que", 0.2], "fin"]],
      rot: vaiven(6),
      temblor: congela,
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["fiesta2", 0, 0.2], ["omega", -1, 0], ["abre", 1, 0], ["pone", 1, 0], ["que", 0, 0.2]],
    },
    {
      tipo: "botevivo", fondo: true, x: NV_X, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, diseno: { sub: "REPUESTO", subColor: "#F59E0B" },
      emo: [[0, "alegre"], ["casi", "sorpresa"], ["hoy", "alegre"], ["fiesta2", "feliz"], ["abre", "sorpresa"], ["pone", "feliz"]],
      brazos: [[0, "abajo"], ...bailes("izq", "abiertos"), ["que", "saludo"]],
      rot: vaiven(-6),
      temblor: congela,
      mira: [[0, 0, 0.2], ["hoy", 1, 0], ["fiesta2", 0, 0.2], ["omega", -1, 0], ["abre", 1, 0], ["pone", 1, 0], ["que", 0, 0.2]],
    },
    {
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3], diseno: PRE,
      emo: [[0, "alegre"], ["fiesta2", "feliz"], ["abre", "sorpresa"], ["pone", "feliz"]],
      brazos: [[0, "abajo"], ["fiesta2", "arriba"], ...baile("arriba", "abiertos", ["whey", 0, 10]), ...baile("arriba", "abiertos", P2)],
      saltos: [["fiesta2", 0.05], ...[0, 0.6, 1.2, 1.8, 2.4].map((o) => ["pincha", o])],
      rot: vaiven(8),
      temblor: congela,
      mira: [[0, 1, 0], ["fiesta2", 0, 0.2], ["abre", 1, 0], ["pone", 1, 0], ["que", 0, 0.2]],
    },
    {
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, lineas: [6], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["casi", "sorpresa"], ["hoy", "alegre"], ["fiesta2", "feliz"], ["abre", "sorpresa"], ["nos", "triste"], ["pone", "feliz"]],
      brazos: [[0, "abajo"], ...baile("dedo", "senala", P1), ["abre", "arriba"], ...baile("dedo", "senala", P2), ["que", "saludo"]],
      rot: vaiven(4),
      temblor: congela,
      mira: [[0, 1, 0], ["fiesta2", 0, 0.2], ["abre", 1, 0], ["nos", 0, 0.2], ["pone", 1, 0], ["que", 0, 0.2]],
    },
    {
      tipo: "botevivo", fondo: true, x: OM_X, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA,
      emo: [[0, "alegre"], ["casi", "sorpresa"], ["hoy", "alegre"], ["fiesta2", "feliz"], ["abre", "sorpresa"], ["pone", "feliz"]],
      brazos: [[0, "abajo"], ...bailes("posa", "arriba")],
      xk: [[0, OM_X], [["otra", 0], OM_X], [["otra", 0.45], PISTA, "io"]],
      yk: [[0, 1500], [["otra", 0], 1500], [["otra", 0.2], 1420, "o"], [["otra", 0.45], SUELO_P, "i"]],
      rot: vaiven(9),
      temblor: congela,
      mira: [[0, 1, 0], ["omega", 0, 0.2], ["abre", 1, 0], ["pone", 1, 0], ["que", 0, 0.2]],
    },
    { tipo: "prop", fondo: true, que: "toallaDoblada", x: 6590, y: 1500, s: 0.85, t0: -1 },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: -1, t1: "pone" },
    { tipo: "icono", x: 6000, y: 800, icono: "disco-ball", color: "#E5E7EB", size: 250, late: true, deco: true, t0: "whey", t1: ["omega", -0.1] },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: ["fiesta2", -0.05], t1: "abre" },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: "pone", t1: ["que", -0.1] },
    { tipo: "brillos", bote: OM_I, t0: "ya", t1: "abre" },
    { tipo: "brillos", quien: "flaco", t0: "bailar", t1: "fin" },
    { tipo: "pildora", x: 6040, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["fiesta1", -0.05], size: 66, w: 830 },
    { tipo: "pildora", x: 6040, y: 800, texto: "FIESTA DE BIENVENIDA", icono: "confetti", color: "#D946EF", t0: "fiesta1", t1: ["casi", -0.05], size: 66, w: 1000 },
    { tipo: "pildora", x: 6040, y: 800, texto: "¡CASI NOS PILLA!", icono: "eyes", color: "#EF4444", t0: "casi", t1: ["hoy", -0.2], size: 66, w: 800 },
    { tipo: "pildora", x: 6300, y: 920, texto: "EL FLACO SE VA AL GYM", icono: "barbell", color: "#1D6BFF", t0: "flaco2", t1: ["toalla", -0.05], size: 56, w: 860 },
    { tipo: "pildora", x: 6300, y: 920, texto: "…Y SE DEJA LA TOALLA", icono: "warning", color: "#F59E0B", t0: "toalla", t1: ["fiesta2", -0.2], size: 56, w: 860 },
    { tipo: "pildora", x: PR_X, y: 1000, texto: "¡FIESTA OTRA VEZ!", icono: "confetti", color: "#D946EF", t0: "fiesta2", t1: ["whey", -0.05], size: 36, w: 540 },
    { tipo: "pildora", x: WH_X, y: 950, texto: "DJ WHEY", icono: "headphones", color: "#7C3AED", t0: "whey", t1: ["omega", -0.2], size: 60, w: 420 },
    { tipo: "pildora", x: PISTA, y: 1860, texto: "EL OMEGA 3", icono: "sparkle", color: "#F59E0B", t0: "omega", t1: ["ya", -0.05], size: 34, w: 380 },
    { tipo: "pildora", x: PISTA, y: 1860, texto: "¡YA NI SE ESCONDE!", icono: "sneaker-move", color: "#F59E0B", t0: "ya", t1: ["entonces", -0.1], size: 34, w: 540 },
    { tipo: "pildora", x: 6040, y: 800, texto: "SE ABRE LA PUERTA", icono: "door-open", color: "#EF4444", t0: "abre", t1: ["nos", -0.1], size: 66, w: 900 },
    { tipo: "pildora", x: WH_X, y: 1000, texto: "NOS HA PILLADO", icono: "eyes", color: "#EF4444", t0: "nos", t1: ["silencio", -0.05], size: 38, w: 520 },
    { tipo: "pildora", x: FC[0], y: 1000, texto: "SILENCIO…", icono: "speaker-slash", color: "#6B7280", t0: "silencio", t1: ["pone", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: PB[0], y: 900, texto: "¡SE PONE A BAILAR!", icono: "music-notes", color: "#EC4899", t0: "pone", t1: ["que", -0.2], size: 60, w: 760 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 6150, y: 800, titulo: "¿QUÉ PASA EN EL CAP. 19?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡fiesta en el gym!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "whey", "omega", "entonces", "nos", "silencio"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["fiesta1", "pop-1", -14, "fiesta de bienvenida"],
    ["casi", "boing", -16, "casi nos pilla"],
    ["flaco2", "pop-2", -15, "el flaco se va"],
    [["toalla", 0.5], "portazo", -15, "se cierra la puerta"],
    ["toalla", "pop-3", -15, "se deja la toalla"],
    [["fiesta2", -0.05], "golpe-climax", -14, "luces de fiesta", 1.0],
    [["pincha", 0.05], "rebobinado", -18, "scratch del DJ", 0.5],
    [["otra", 0.45], "boing", -16, "el omega salta al suelo"],
    ["ya", "campanilla", -16, "ya ni se esconde"],
    ["abre", "portazo", -13, "se abre la puerta"],
    [["abre", 0.05], "rebobinado", -15, "se corta la música", 0.5],
    ["nos", "pop-3", -14, "nos ha pillado"],
    [["pone", 0], "golpe-climax", -14, "vuelve la fiesta", 1.0],
    ["bailar", "pop-2", -15, "a bailar"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
