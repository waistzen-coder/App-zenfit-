// Vídeo viral 31: «El Armario · capítulo 7: el castigo del pre-entreno» (resuelve la votación del capítulo 6).
// El armario vota y el castigo es una noche en el confesionario: «querido diario: aquí no hay música, ni luces, ni
// fiesta»; el Whey: «ya se le pasará»; el pre: «¿alguien tiene un altavoz?». Gancho: el flaco vuelve de la tienda con
// una bolsa… ¿quién viene dentro?
const G = [5985, 1170, 0.8];
const P = [5945, 1320, 1.75];
const W = [6215, 1240, 1.45];
const K = [8300, 1260, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const CALLA = [[40, 41]];
const vota = (base) => [[0, base], ["votado", "arriba"], [["castigo", 0.3], base]];

export default {
  numero: 31,
  palabras: {
    anteriormente: ["Anteriormente"], fiesta1: ["fiesta", 1], el3: ["El", 3], votado: ["votado"], castigo: ["castigo"], noche: ["noche"],
    confesionario: ["confesionario"], querido: ["Querido"], diario: ["diario"], musica: ["música"], luces: ["luces"], fiesta2: ["fiesta", 2],
    ya: ["Ya"], pasara: ["pasará"], alguien: ["Alguien"], altavoz: ["altavoz"], lo: ["Lo"], nadie: ["nadie"], flaco: ["flaco"],
    tienda: ["tienda"], bolsa: ["bolsa"], quien: ["Quién"], viene: ["viene"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "fiesta", "votado", "castigo", "confesionario", "diario", "musica", "luces", "pasara", "altavoz", "nadie", "bolsa", "dentro", "comenta"],

  cam: [
    ...plano(0, ["castigo", -0.01], G, true),
    ...plano("castigo", ["querido", -0.01], P),
    ...plano("querido", ["ya", -0.01], K),
    ...plano("ya", ["alguien", -0.01], W),
    ...plano("alguien", ["lo", -0.01], K),
    [["lo", 0], 6200, 1180, 0.8, "step"],
    [["quien", -0.3], 6200, 1176, 0.83, "s"],
    [["quien", 0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["castigo", 0.05, 8]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7600], [["flaco", -0.4], 7600], [["bolsa", 0], 6530, "o"]],
      face: [[0, -1]],
      pose: [[0, "bolsa"]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, -0.8, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    { tipo: "confesionario", x: 8300, t0: -1 },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA,
      emo: [[0, "alegre"], ["castigo", "feliz"], ["lo", "sorpresa"]], brazos: vota("abajo"), mira: [[0, 0.5, 0.2], ["lo", 1, -0.1]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 7, 8],
      saltos: ["votado"],
      emo: [[0, "seria"], ["castigo", "alegre"], ["lo", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "jarras"], ["votado", "arriba"], [["castigo", 0.3], "dedo"], ["lo", "abiertos"], ["quien", "saludo"]],
      saluda: [[["quien", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["castigo", 1, 0], ["lo", 1, -0.1], ["quien", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [5], gafas: true, diseno: WHEY,
      emo: [[0, "seria"], ["castigo", "alegre"], ["ya", "aburrida"], ["lo", "sorpresa"]],
      brazos: [[0, "jarras"], ["votado", "arriba"], [["castigo", 0.3], "jarras"], ["lo", "abiertos"]],
      mira: [[0, -1, 0], ["ya", 0, 0.2], ["lo", 1, -0.1]],
    },
    {
      tipo: "botevivo", x: 6470, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI,
      emo: [[0, "seria"], ["castigo", "alegre"], ["lo", "sorpresa"]], brazos: vota("abajo"), mira: [[0, -1, 0], ["lo", 1, -0.1]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, t1: "querido", habla: CALLA, diseno: PRE,
      emo: [[0, "aburrida"], ["votado", "sorpresa"], ["castigo", "triste"]],
      brazos: [[0, "abajo"], ["confesionario", "abiertos"]],
      mira: [[0, 0, 0.2], ["votado", -1, 0], ["castigo", 0, 0.2]],
      temblor: [[0, 0], ["confesionario", 0.6]],
    },
    {
      tipo: "botevivo", x: 8300, y: 1500, s: 0.62, alto: 90, t0: "querido", lineas: [3, 4, 6], diseno: PRE,
      saltos: [["altavoz", 0.2]],
      emo: [[0, "triste"], ["alguien", "feliz"]],
      brazos: [[0, "triste"], ["alguien", "arriba"]],
      mira: [[0, 0, 0.2], ["alguien", 1, -0.2]],
    },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: -1 },
    { tipo: "icono", x: 8480, y: 1230, icono: "speaker-slash", color: "#FFFFFF", size: 120, t0: "musica", t1: ["ya", -0.05], tiembla: true },
    { tipo: "icono", quien: "flaco", mano: "R", dx: 0, dy: -60, icono: "question", color: "#FFFFFF", size: 130, t0: "bolsa", t1: ["quien", -0.05], late: true },
    { tipo: "pildora", x: 5985, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["el3", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5985, y: 800, texto: "VOTACIÓN DEL ARMARIO", icono: "television", color: "#EF4444", t0: "el3", t1: ["castigo", -0.05], size: 46 },
    { tipo: "pildora", x: 5945, y: 1040, texto: "CASTIGO", icono: "lock", color: "#EF4444", t0: "castigo", t1: ["confesionario", -0.05], size: 50 },
    { tipo: "pildora", x: 5945, y: 1040, texto: "1 NOCHE", icono: "moon", color: "#1D6BFF", t0: "confesionario", t1: ["querido", -0.05], size: 52 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comenta", x: 6000, y: 800, titulo: "¿QUIÉN VIENE?", icono: "shopping-bag", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el magnesio!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["castigo", "querido", "ya", "alguien", "lo"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["votado", "pop-1", -12, "votan"],
    ["castigo", "golpe-climax", -12, "¡castigo!", 1.2],
    ["confesionario", "click-2", -11, "confesionario"],
    ["musica", "pop-3", -15, "sin música"],
    ["pasara", "boing", -17, "se le pasará"],
    ["altavoz", "pop-2", -13, "¿un altavoz?"],
    ["flaco", "portazo", -10, "vuelve el flaco"],
    ["bolsa", "pop-1", -12, "la bolsa"],
    [["quien", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
