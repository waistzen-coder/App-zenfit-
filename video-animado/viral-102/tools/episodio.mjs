// Vídeo viral 102: «El Armario · cap. 20: abren la puerta… y es la vecina» (lo pidió la llamada del cap. 19: «¿Quién
// será?», con el ejemplo «¡la vecina, seguro!»). Anteriormente: fiesta oficial y llaman a la puerta. El flaco abre y es
// la vecina. El pre-entreno: «¿Viene a quejarse del ruido?». No: ¡trae su propio altavoz! Eso sí: la música, a volumen
// de buen vecino. Y la fiesta sigue… bajito. Sin promesas de salud.
// Los botes y el altavoz del suelo llevan «fondo: true»: se pintan detrás de las personas.
const OM_X = 5380, CR_X = 5600, NV_X = 5850, PR_X = 6080, WH_X = 6380, VUELVE = 6580;
const PUERTA = 6880, ATRAS = 6480, VEC = 6800, FUERA_V = 7500;
const G0 = [6040, 1170, 0.7]; // anteriormente: se ven todos
const PU = [6700, 1300, 1.0]; // la puerta
const PR = [PR_X, 1300, 1.3]; // el pre-entreno, asustado
const PV = [6640, 1300, 1.1]; // la vecina y su altavoz
const PB = [6150, 1230, 0.72]; // la fiesta, bajito
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const R = [0, 0, 8]; // el recuerdo de la fiesta, hasta que llaman
const T = ["trae", 0.4, 7]; // el altavoz de la vecina, a tope
const B = ["volumen", 0, 8]; // la fiesta, bajito
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (P, a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const brinca = (P, alto) => golpes(P).flatMap(([w, o]) => [[[w, o], 1800], [[w, o + 0.18], 1800 - alto, "o"]]);
const vaiven = (amp) => [
  ...golpes(R).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]), [["llaman", 0.05], 0, "o"],
  [["volumen", 0], 0], ...golpes(B).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp / 2 : amp / 2, "io"]), [["que", 0], 0, "o"],
];
const tramo = (P, fase, nivel) => golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]);
const luz = (fase, nivel) => [
  ...tramo(R, fase, nivel), [["llaman", 0], 0, "step"], ...tramo(T, fase, nivel), ...tramo(B, fase, nivel * 0.4), [["que", -0.3], 0, "step"],
];
const CR_I = 4; // índice de la creatina en «objetos»
const congela = [[0, 0], [["llaman", 0], 0], [["llaman", 0.1], 0.5], [["flaco", -0.1], 0.5], ["flaco", 0]];
const mira = (antes) => [[0, ...antes], ["llaman", 1, 0], ["fiesta2", 0, 0.2], ["que", 0, 0.2]];

export default {
  numero: 102,
  palabras: {
    anteriormente: ["Anteriormente"], fiesta: ["fiesta"], llaman: ["llaman"], flaco: ["flaco"], abre: ["abre"], es: ["es"], vecina: ["vecina"],
    viene: ["Viene"], no: ["No"], trae: ["trae"], altavoz: ["altavoz"], eso: ["Eso"], volumen: ["volumen"], fiesta2: ["fiesta", 2],
    bajito: ["bajito"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "fiesta", "oficial", "llaman", "puerta", "flaco", "abre", "vecina", "quejarse", "ruido", "trae", "altavoz", "musica", "volumen",
    "vecino", "sigue", "bajito", "veintiuno", "comenta"],

  cam: [
    ...plano(0, ["flaco", -0.01], G0, true),
    ...plano("flaco", ["viene", -0.01], PU),
    ...plano("viene", ["no", -0.01], PR),
    ...plano("no", ["fiesta2", -0.01], PV),
    ...plano("fiesta2", ["que", -0.3], PB),
    [["que", 0.1], 6150, 1053, 0.98, "io3"],
    [["fin", 0.5], 6150, 1052, 0.99, "s"],
  ],
  sacudidas: [["llaman", 0.05, 3], ["trae", 0.45, 3]],
  musica: {
    curva: [[0, -21], [["llaman", -0.02], -21], [["llaman", 0.08], -40], [["trae", 0.35], -40], [["trae", 0.45], -20], [["volumen", 0], -20],
      [["volumen", 0.5], -30], [["que", 0], -30], [["que", 0.4], -25]],
  },

  actores: {
    flaco: {
      m: 0,
      x: [[0, VUELVE], [["flaco", 0], VUELVE], [["abre", 0.05], PUERTA, "io"], [["es", 0], PUERTA], [["vecina", 0.3], ATRAS, "io"], [["volumen", 0], ATRAS], [["volumen", 0.5], 6430, "io"]],
      y: [[0, 1800], ...brinca(R, 18), [["llaman", 0], 1800], ...brinca(B, 10), [["que", 0], 1800]],
      face: [[0, -1], ["flaco", 1]],
      pose: [[0, "arriba"], ...baile(R, "arriba", "flex"), [["llaman", 0], "miedo", "back"], [["flaco", 0], "miedo"], [["flaco", 0.2], "reposo", "io"],
        [["trae", 0.4], "reposo"], [["trae", 0.6], "arriba", "back"], [["eso", 0], "arriba"], [["eso", 0.2], "reposo", "io"],
        ...baile(B, "arriba", "flex"), [["que", 0], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["llaman", "wow"], ["flaco", "ceja"], ["vecina", "sonrisa"], ["viene", "miedo"], ["trae", "orgullo"], ["eso", "sonrisa"],
        ["volumen", "orgullo"]],
      mira: [[0, 0.5, 0], ["llaman", -0.9, 0], ["flaco", 0.6, 0], ["vecina", 0.6, 0], ["trae", 0.5, -0.3], ["fiesta2", 0.4, 0.1], ["que", 0.3, 0.1]],
      temblor: congela,
    },
    vec: {
      x: [[0, FUERA_V], [["es", 0], FUERA_V], [["vecina", 0.5], VEC, "io"], [["volumen", 0], VEC], [["volumen", 0.5], 6720, "io"]],
      y: [[0, 1800], ...brinca(B, 10), [["que", 0], 1800]],
      face: [[0, -1]],
      pose: [[0, "bolsa"], [["trae", 0], "bolsa"], [["trae", 0.3], "arriba", "back"], [["eso", -0.02], "arriba"], [["eso", 0.2], "dedo", "back"],
        [["volumen", 0], "dedo"], [["volumen", 0.2], "reposo", "io"], ...baile(B, "arriba", "flex").slice(1), [["que", 0], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["viene", "serio"], ["trae", "orgullo"], ["eso", "ceja"], ["volumen", "sonrisa"]],
      mira: [[0, 0.6, 0], ["trae", 0.5, -0.3], ["eso", 0.6, 0], ["fiesta2", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1,
      nivel: [[0, 0.5], [["llaman", -0.01], 0.5], ["llaman", 0, "step"], [["trae", 0.35], 0], [["trae", 0.45], 0.5, "o"], [["volumen", 0], 0.5],
        [["volumen", 0.5], 0.3, "io"], [["que", -0.3], 0.3], [["que", 0.2], 0, "io"]],
    },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.2) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.18) },
    {
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6, 7],
      emo: [[0, "feliz"], ["llaman", "sorpresa"], ["vecina", "alegre"], ["trae", "feliz"], ["eso", "alegre"], ["fiesta2", "feliz"], ["que", "alegre"]],
      brazos: [[0, "arriba"], ...baile(R, "arriba", "jarras"), ["llaman", "abiertos"], ["abre", "abajo"], ["vecina", "saludo"], ["viene", "abajo"],
        ["trae", "arriba"], ["eso", "dedo"], ...baile(B, "posa", "arriba"), ["que", "saludo"]],
      saltos: [["trae", 0.45]],
      saluda: [[["que", 0.2], "fin"]],
      rot: vaiven(6),
      temblor: congela,
      mira: mira([0, 0.2]),
    },
    {
      tipo: "botevivo", fondo: true, x: NV_X, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, diseno: { sub: "REPUESTO", subColor: "#F59E0B" },
      emo: [[0, "feliz"], ["llaman", "sorpresa"], ["trae", "feliz"], ["que", "alegre"]],
      brazos: [[0, "arriba"], ...baile(R, "izq", "abiertos"), ["llaman", "abajo"], ["trae", "arriba"], ["eso", "abajo"], ...baile(B, "izq", "abiertos"),
        ["que", "saludo"]],
      saltos: [["trae", 0.5]],
      rot: vaiven(-6),
      temblor: congela,
      mira: mira([1, 0]),
    },
    {
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3], diseno: PRE,
      emo: [[0, "feliz"], ["llaman", "sorpresa"], ["viene", "triste"], ["no", "sorpresa"], ["trae", "feliz"], ["que", "alegre"]],
      brazos: [[0, "arriba"], ...baile(R, "arriba", "abiertos"), ["llaman", "abajo"], ["viene", "abiertos"], ["trae", "arriba"], ["eso", "abajo"],
        ...baile(B, "arriba", "abiertos")],
      saltos: [["trae", 0.45], ["trae", 1.0]],
      rot: vaiven(8),
      temblor: [[0, 0], [["llaman", 0], 0], [["llaman", 0.1], 0.5], [["flaco", -0.1], 0.5], ["flaco", 0], [["viene", 0], 0], [["viene", 0.1], 0.7],
        [["no", -0.05], 0.7], ["no", 0]],
      mira: [[0, 0, 0.2], ["llaman", 1, 0], ["viene", 1, 0.1], ["fiesta2", 0, 0.2]],
    },
    {
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY,
      emo: [[0, "feliz"], ["llaman", "sorpresa"], ["trae", "feliz"], ["que", "alegre"]],
      brazos: [[0, "dedo"], ...baile(R, "dedo", "senala"), ["llaman", "arriba"], ["abre", "abajo"], ["trae", "arriba"], ["eso", "abajo"],
        ...baile(B, "dedo", "senala"), ["que", "saludo"]],
      rot: vaiven(4),
      temblor: congela,
      mira: mira([1, 0]),
    },
    {
      tipo: "botevivo", fondo: true, x: OM_X, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA,
      emo: [[0, "feliz"], ["llaman", "sorpresa"], ["trae", "feliz"], ["que", "alegre"]],
      brazos: [[0, "posa"], ...baile(R, "posa", "arriba"), ["llaman", "abajo"], ["trae", "arriba"], ["eso", "abajo"], ...baile(B, "posa", "arriba")],
      rot: vaiven(9),
      temblor: congela,
      mira: mira([1, 0]),
    },
    { tipo: "prop", fondo: true, que: "altavoz", x: 6690, y: 1683, s: 0.9, t0: -1 },
    { tipo: "prop", que: "altavoz", quien: "vec", t0: -1, t1: "eso" },
    { tipo: "prop", fondo: true, que: "altavoz", x: 6960, y: 1683, s: 0.9, t0: "eso" },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: -1, t1: "llaman" },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: "volumen", t1: "que" },
    { tipo: "icono", x: 5800, y: 730, icono: "disco-ball", color: "#E5E7EB", size: 250, late: true, deco: true, t0: "fiesta2", t1: ["que", -0.3] },
    { tipo: "pildora", x: G0[0], y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["llaman", -0.05], size: 66, w: 830 },
    { tipo: "pildora", x: G0[0], y: 800, texto: "¡LLAMAN A LA PUERTA!", icono: "bell-ringing", color: "#EF4444", t0: "llaman", t1: ["flaco", -0.05], size: 66, w: 1000 },
    { tipo: "icono", x: 7060, y: 1380, icono: "door-open", color: "#B45309", size: 140, deco: true, t0: "abre", t1: ["viene", -0.05] },
    { tipo: "pildora", x: PU[0], y: 1000, texto: "¡ES LA VECINA!", icono: "hand-waving", color: "#8E5BD9", t0: "es", t1: ["viene", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: PR_X, y: 1000, texto: "¿VIENE A QUEJARSE?", icono: "warning", color: "#D62828", t0: "viene", t1: ["no", -0.05], size: 38, w: 620 },
    { tipo: "pildora", x: PV[0], y: 1000, texto: "¡TRAE SU ALTAVOZ!", icono: "speaker-high", color: "#8E5BD9", t0: "trae", t1: ["eso", -0.05], size: 46, w: 690 },
    { tipo: "pildora", x: PV[0], y: 1000, texto: "ESO SÍ…", icono: "hand-palm", color: "#6B7280", t0: "eso", t1: ["volumen", -0.05], size: 46, w: 380 },
    { tipo: "pildora", x: PV[0], y: 1000, texto: "A VOLUMEN DE BUEN VECINO", icono: "speaker-low", color: "#16A34A", t0: "volumen", t1: ["fiesta2", -0.05], size: 42, w: 800 },
    { tipo: "pildora", x: PB[0], y: 930, texto: "LA FIESTA SIGUE… BAJITO", icono: "music-notes", color: "#EC4899", t0: "fiesta2", t1: ["que", -0.1], size: 65, w: 1100 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: 6150, y: 800, titulo: "¿Y EN EL CAP. 21?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡que baile el whey!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ["llaman", "campanilla", -10, "el timbre (ding)"],
    [["llaman", 0.28], "campanilla", -12, "el timbre (dong)"],
    [["llaman", 0.05], "rebobinado", -15, "se corta la música", 0.5],
    ...["flaco", "viene", "no", "fiesta2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["abre", "portazo", -16, "abre la puerta"],
    ["es", "pop-1", -14, "¡es la vecina!"],
    ["viene", "boing", -17, "¿viene a quejarse?"],
    [["trae", 0.4], "golpe-climax", -14, "el altavoz, a tope", 1.0],
    ["eso", "pop-2", -15, "eso sí"],
    ["volumen", "click-1", -12, "baja el volumen"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
