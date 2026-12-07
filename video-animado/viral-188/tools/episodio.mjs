// Vídeo viral 188: «POV: eres el balón medicinal (todos te lanzan contra la pared… y nadie te coge)». Habla el balón (el
// «fitball» del motor común, pequeño y de cuero marrón). Llega Rubén, lo coge, hace la sentadilla y lo lanza a la diana de
// la pared: ¡pum! Rebota… y Rubén se aparta («¡Uy! ¡Perdona!»). El balón acaba rodando por todo el gym. Consejo: lánzalo a
// una altura que controles y cógelo con las dos manos (y Rubén lo hace así). Sin promesas de salud: solo técnica.
const SUELO = 1800;
const BX = 3500; // el balón, en el suelo
const R = 62; // radio del balón
const RX = BX - 95; // Rubén, detrás del balón (de cara a la derecha)
const DIANA = [BX - 40, 960];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const A = [BX, 1660, 1.35]; // el balón, de cerca
const W0 = [BX + 100, 1380, 0.92]; // Rubén, el balón y la diana
const CX = BX + 60; // el consejo
const RUEDA = 780; // cuánto rueda por el gym
// ancho de las píldoras (con sitio para el icono)
const pw = (t, s) => Math.round(t.length * s * 0.62 + s * 2.6 + 40);
// brazos
const MANOS = { aL: -60, eL: -20, aR: 60, eR: 20 }; // las manos abajo, hacia el balón
const PECHO = { aL: -35, eL: -105, aR: 35, eR: 105 }; // el balón en el pecho
// dónde suelta el balón (desplazamiento desde su sitio en el suelo, con los brazos arriba)
const SUELTA = [-55, -560];
const LANDX = -40; // dónde cae

export default {
  numero: 188,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], llega: ["Llega"], uno: ["uno"], me1: ["me", 1], coge1: ["coge", 1], sentadilla: ["sentadilla"], y1: ["y", 1], lanza: ["lanza"],
    pared: ["pared"], pum: ["Pum"], reboto: ["Reboto"], y2: ["y", 2], nadie: ["nadie"], coge2: ["coge", 2], uy: ["Uy"], perdona: ["Perdona"],
    y3: ["y", 3], rodando: ["rodando"], todo: ["todo"], otra: ["otra"], consejo: ["Consejo"], lanzalo: ["lánzalo"], altura: ["altura"],
    y4: ["y", 4], cogelo: ["cógelo"], dos: ["dos"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "balon", "medicinal", "gym", "llega", "coge", "sentadilla", "lanza", "pared", "pum", "reboto", "nadie", "uy", "perdona",
    "rodando", "gym", "consejo", "lanzalo", "altura", "controles", "cogelo", "dos", "manos", "coges", "esquivas", "comenta"],

  cam: [
    ...plano(0, ["llega", -0.01], A, true),
    ...plano("llega", ["y3", -0.01], W0),
    [["y3", 0], BX + 280, 1450, 0.86, "step"],
    [["consejo", -0.01], BX + 300, 1446, 0.89, "s"],
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", 0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["pum", 0], 0.05, 2], [["coge2", -0.25], 0.04, 2]],

  actores: {
    ruben: {
      x: [[0, BX - 760], [["llega", 0], BX - 760], [["uno", 0.25], RX, "io"], [["y2", 0], RX], [["y2", 0.35], RX - 150, "o"],
        [["consejo", -0.01], RX - 150], ["consejo", RX, "step"]],
      face: [[0, 1]],
      agacha: [[0, 0], [["me1", 0], 0], [["coge1", 0.1], 0.85, "io"], [["y1", 0], 0.85], [["lanza", 0.1], 0, "o"],
        [["lanzalo", 0], 0], [["lanzalo", 0.35], 0.7, "io"], [["altura", 0], 0.7], [["altura", 0.3], 0, "o"]],
      lean: [[0, 0], [["y2", 0], 0], [["y2", 0.3], -12, "o"], [["uy", 0.3], 0, "io"]],
      pose: [[0, "reposo"], [["me1", -0.05], "reposo"], [["coge1", 0.1], MANOS, "io"], [["sentadilla", 0.15], PECHO, "io"], [["y1", 0], PECHO],
        [["lanza", 0.12], "arriba", "o"], [["reboto", 0], "arriba"], [["reboto", 0.3], "reposo", "io"], [["y2", 0], "reposo"],
        [["y2", 0.2], "miedo", "io"], [["uy", 0.3], "miedo"], [["perdona", 0.1], "suplica", "io"], [["rodando", 0.3], "suplica"],
        [["rodando", 0.6], "reposo", "io"], [["consejo", -0.01], "reposo"], ["consejo", PECHO, "step"], [["lanzalo", 0.35], PECHO],
        [["altura", 0.3], "arriba", "o"], [["y4", 0], "arriba"], [["cogelo", 0.25], PECHO, "io"]],
      gesto: [[0, "neutro"], ["coge1", "esfuerzo"], ["lanza", "orgullo"], ["y2", "miedo"], ["perdona", "pena"], ["consejo", "neutro"], ["cogelo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["coge1", 0.6, 0.6], ["lanza", 0.5, -1], ["y2", 0.6, -0.6], ["coge2", 0.6, 0.6], ["rodando", 0.8, 0.3], ["consejo", 0.6, 0]],
      habla: [[["uy", -0.05], ["perdona", 0.6]]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "icono", x: DIANA[0], y: DIANA[1], icono: "target", color: "#EF4444", size: 170, deco: true, t0: -1, t1: ["y3", -0.01] },
    {
      // el balón medicinal: habla; lo cogen, lo lanzan a la diana, rebota… y acaba rodando por el gym
      tipo: "fitball", fondo: true, x: BX, y: SUELO, r: R, color: "#8B5A2B", colorOscuro: "#4A2E14", t0: -1, t1: ["consejo", -0.01],
      quien: "ruben", agarra: [[["coge1", 0.15], ["lanza", 0.2]]],
      habla: [[0, ["uy", -0.1]], [["y3", -0.05], 99]],
      cejas: [[0, 0], ["llega", 0.4], ["coge1", -0.5], ["lanza", -0.8], ["pum", 1], ["nadie", -0.8], ["y3", -1], ["otra", -0.6]],
      mira: [[0, 0], ["llega", -1], ["coge1", -0.6], ["pum", 0], ["nadie", -1], ["rodando", 1]],
      xk: [[0, 0], [["coge1", 0.1], 0], [["lanza", 0.2], SUELTA[0], "step"], [["pum", 0], DIANA[0] - BX + 5, "o"], [["coge2", -0.3], LANDX, "i"],
        [["rodando", 0], LANDX], [["otra", 0.5], LANDX + RUEDA, "io"]],
      yk: [[0, 0], [["coge1", 0.1], 0], [["lanza", 0.2], SUELTA[1], "step"], [["pum", 0], DIANA[1] - SUELO + R, "o"], [["reboto", 0], DIANA[1] - SUELO + R + 10],
        [["coge2", -0.3], 0, "i"], [["coge2", -0.08], -90, "o"], [["coge2", 0.14], 0, "i"], [["coge2", 0.3], -30, "o"], [["coge2", 0.45], 0, "i"]],
      rot: [[0, 0], [["rodando", 0], 0], [["otra", 0.5], (RUEDA / R) * 57.3, "io"]],
      temblor: [[0, 0], [["pum", 0], 0], [["pum", 0.05], 0.7], [["reboto", 0], 0], [["otra", 0.5], 0], [["otra", 0.6], 0.5], [["consejo", -0.05], 0.5]],
    },
    {
      // otro balón (el del consejo), en las manos de Rubén
      tipo: "fitball", fondo: true, x: BX, y: SUELO, r: R, color: "#8B5A2B", colorOscuro: "#4A2E14", t0: "consejo",
      quien: "ruben", agarra: [["consejo", 99]], habla: [[0, 99]], cejas: [[0, 0], ["cogelo", 0.4]], mira: [[0, 0], ["tu", -0.5]],
    },
    { tipo: "icono", x: DIANA[0] + 130, y: DIANA[1] - 60, icono: "star", color: "#F5B700", size: 90, tiembla: true, deco: true, t0: "pum", t1: ["reboto", 0.2] },
    { tipo: "icono", x: BX + LANDX + RUEDA, y: 1570, icono: "spiral", color: "#A78BFA", size: 80, tiembla: true, deco: true, t0: ["otra", 0.6], t1: ["consejo", -0.05] },
    { tipo: "pildora", x: A[0], y: 1450, texto: "POV: EL BALÓN MEDICINAL", icono: "basketball", color: "#8B5A2B", t0: -1, t1: ["llega", -0.25], size: 38, w: pw("POV: EL BALÓN MEDICINAL", 38) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "LLEGA UNO…", icono: "user", color: "#1D6BFF", t0: "llega", t1: ["me1", -0.05], size: 50, w: pw("LLEGA UNO…", 50) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "ME COGE…", icono: "hand-grabbing", color: "#1D6BFF", t0: "me1", t1: ["sentadilla", -0.05], size: 50, w: pw("ME COGE…", 50) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "SENTADILLA…", icono: "arrow-fat-down", color: "#F59E0B", t0: "sentadilla", t1: ["y1", -0.05], size: 50, w: pw("SENTADILLA…", 50) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "…¡Y ME LANZA!", icono: "arrow-fat-up", color: "#EF4444", t0: "y1", t1: ["pum", -0.05], size: 50, w: pw("…¡Y ME LANZA!", 50) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "¡PUM!", icono: "target", color: "#EF4444", t0: "pum", t1: ["reboto", -0.05], size: 56, w: pw("¡PUM!", 56) },
    { tipo: "pildora", x: W0[0] + 170, y: 1080, texto: "REBOTO…", icono: "arrow-fat-down", color: "#6B7280", t0: "reboto", t1: ["y2", -0.05], size: 50, w: pw("REBOTO…", 50) },
    { tipo: "pildora", x: W0[0] + 140, y: 1080, texto: "…¿NADIE ME COGE?", icono: "question", color: "#DB2777", t0: "y2", t1: ["uy", -0.05], size: 51, w: pw("…¿NADIE ME COGE?", 51) },
    { tipo: "pildora", x: W0[0] + 140, y: 1080, texto: "«¡UY! ¡PERDONA!»", icono: "hands-praying", color: "#F59E0B", t0: "uy", t1: ["y3", -0.25], size: 51, w: pw("«¡UY! ¡PERDONA!»", 51) },
    { tipo: "pildora", x: BX + 285, y: 1200, texto: "RODANDO POR TODO EL GYM…", icono: "arrows-clockwise", color: "#6B7280", t0: "rodando", t1: ["otra", -0.05], size: 55, w: pw("RODANDO POR TODO EL GYM…", 55) },
    { tipo: "pildora", x: BX + 285, y: 1200, texto: "…OTRA VEZ", icono: "repeat", color: "#EF4444", t0: "otra", t1: ["consejo", -0.02], size: 56, w: pw("…OTRA VEZ", 56) },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "altura", icono: "target", color: "#EF4444", texto: "A UNA ALTURA QUE CONTROLES", size: 48 },
      { t: "cogelo", icono: "hand-grabbing", color: "#16A34A", texto: "CÓGELO CON LAS DOS MANOS", size: 48 },
    ],
  },
  cta: { t: ["tu", 0.1], siguenos: "comenta", x: CX, y: 872, titulo: "¿LO COGES O LO ESQUIVAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo lo esquivo!" },

  sfx: [
    ["pov", "pop-2", -14, "el balón"],
    ["llega", "whoosh-3", -19, "corte"],
    [["coge1", 0.15], "pop-3", -17, "lo coge"],
    [["lanza", 0.12], "whoosh-1", -15, "lo lanza"],
    ["pum", "punch", -12, "¡pum! en la diana"],
    [["coge2", -0.3], "golpe-madera", -13, "cae al suelo"],
    [["coge2", 0.14], "golpe-madera", -19, "rebota"],
    ["uy", "pop-3", -18, "¡uy!"],
    ["y3", "whoosh-3", -19, "corte"],
    ["rodando", "rebobinado", -20, "rueda"],
    ["consejo", "pop-1", -11, "consejo"],
    ["altura", "pop-2", -14, "fila"],
    ["cogelo", "pop-2", -14, "fila"],
    [["tu", 0.1], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
