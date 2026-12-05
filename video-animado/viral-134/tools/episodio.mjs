// Vídeo viral 134: «Expectativa vs realidad: tu primera clase de boxeo». Narra Laura (en primera persona, como el flaco
// en el 129). Expectativa: golpea el saco rápido, como en las películas / realidad: le da un golpe y el saco se lo
// devuelve. Expectativa: aguanta la clase entera sin bajar la guardia / realidad: a los tres minutos ya no puede levantar
// los brazos. Consejo: aprende la técnica con calma y ve a tu ritmo. Sin promesas de salud.
// Novedades del motor común: el prop «saco» (saco de boxeo colgado que se balancea con rot) y los guantes de boxeo
// (EP.ropa: { laura: { guantes: "#color" } }). Tinte dorado en las expectativas y azul oscuro en las realidades.
const X = 3700; // el enganche del saco (entre los postes del soporte, dentro del gimnasio)
const LX = X - 340; // Laura, delante del saco
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const T = [X - 150, 1400, 1.0]; // Laura y el saco
const E1 = [X - 150, 1400, 1.1]; // golpeo el saco… como en las películas
const R1 = [X - 250, 1420, 1.1]; // …y el saco me lo devuelve
const E2 = [X - 180, 1420, 1.1]; // sin bajar la guardia
const R2 = [X - 250, 1440, 1.15]; // ya no puedo levantar los brazos
const CX = X - 150;
const GUARDIA = { aL: 50, eL: 130, aR: 50, eR: 130 }; // los puños delante de la cara
const DIRECTO_R = { aL: 50, eL: 130, aR: 90, eR: 0 };
const DIRECTO_L = { aL: 90, eL: 0, aR: 50, eR: 130 };
const MEDIA = { aL: 30, eL: 96, aR: 30, eR: 96 }; // la guardia que se cae
const COLGANDO = { aL: 4, eL: 0, aR: 4, eR: 0 };
const INTENTO = { aL: 34, eL: 60, aR: 34, eR: 60 };
const VUELA = { aL: 128, eL: 34, aR: 118, eR: 40 }; // el golpe del saco: brazos al aire
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];
// expectativa 1: directos rápidos, uno con cada mano (y el saco apenas se mueve)
const RAFAGA = [];
const BAILE = [];
for (let k = 0; k < 13; k++) {
  RAFAGA.push([["golpeo", 0.2 * k], k % 2 ? DIRECTO_L : DIRECTO_R, "o"], [["golpeo", 0.2 * k + 0.1], GUARDIA, "io"]);
  BAILE.push([["golpeo", 0.2 * k + 0.06], k % 2 ? -3 : -4, "o"], [["golpeo", 0.2 * k + 0.18], 1, "io"]);
}
// expectativa 2: saltitos en guardia
const SALTITOS = [];
for (let k = 0; k < 12; k++) SALTITOS.push([["aguanto", 0.26 * k + 0.13], 1776, "o"], [["aguanto", 0.26 * k + 0.26], 1800, "i"]);

export default {
  numero: 134,
  sinMarcador: true,
  ropa: { laura: { guantes: "#2563EB" } },
  palabras: {
    primera: ["primera"], e1: ["Expectativa", 2], golpeo: ["golpeo"], rapido: ["rápido"], como: ["como"], peliculas: ["películas"], r1: ["Realidad", 2],
    le: ["le"], golpe: ["golpe"], y1: ["y", 1], me: ["me"], devuelve: ["devuelve"], e2: ["Expectativa", 3], aguanto: ["aguanto"], clase2: ["clase", 2],
    sin: ["sin"], guardia: ["guardia"], r2: ["Realidad", 3], tres: ["tres"], minutos: ["minutos"], ya: ["ya"], levantar: ["levantar"], brazos: ["brazos"],
    consejo: ["Consejo"], aprende: ["aprende"], con: ["con"], ritmo: ["ritmo"], has: ["Has"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "primera", "clase", "boxeo", "golpeo", "saco", "rapido", "peliculas", "golpe", "devuelve", "aguanto", "entera",
    "guardia", "tres", "minutos", "levantar", "brazos", "consejo", "aprende", "tecnica", "calma", "ritmo", "probado", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["has", -0.3], CX, 1250, 0.96, "s"],
    [["has", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["me", 0.2, 3], ["brazos", 0.35, 1.5]],
  musica: {
    // las películas: la música sube; en la realidad, baja
    curva: [[0, -26], [["como", -0.02], -26], [["como", 0.3], -20], [["r1", -0.02], -20], [["r1", 0.2], -27], [["consejo", 0], -27], [["consejo", 0.4], -26]],
  },

  actores: {
    laura: {
      x: [[0, LX], [["me", 0.12], LX], [["me", 0.5], LX - 190, "o"], [["e2", -0.01], LX - 190], ["e2", LX, "step"]],
      y: [[0, 1800], [["aguanto", 0], 1800], ...SALTITOS, [["r2", -0.01], 1800]],
      face: [[0, 1]],
      sinPasos: [[["me", 0.1], ["me", 0.55]], [["e2", -0.02], ["e2", 0.02]]],
      lean: [[0, 0], [["me", 0.1], 0], [["me", 0.35], -22, "o"], [["devuelve", 0.6], -8, "io"], [["e2", -0.01], -8], ["e2", 0, "step"],
        [["ya", 0], 0], [["ya", 0.5], 18, "io"], [["consejo", -0.01], 18], ["consejo", 0, "step"]],
      temblor: [[0, 0], [["levantar", 0], 0], [["levantar", 0.1], 0.5], [["consejo", -0.01], 0.5], ["consejo", 0]],
      pose: [[0, GUARDIA], [["golpeo", -0.01], GUARDIA], ...RAFAGA, [["r1", -0.01], GUARDIA], [["golpe", -0.12], GUARDIA], [["golpe", 0], DIRECTO_R, "o"],
        [["golpe", 0.3], GUARDIA, "io"], [["me", 0.1], GUARDIA], [["me", 0.3], VUELA, "o"], [["devuelve", 0.6], MEDIA, "io"], [["e2", -0.01], MEDIA],
        ["e2", GUARDIA, "step"], [["r2", -0.01], GUARDIA], [["minutos", 0.1], GUARDIA], [["minutos", 0.5], MEDIA, "io"], [["ya", 0.1], COLGANDO, "i"],
        [["levantar", 0], COLGANDO], [["levantar", 0.4], INTENTO, "io"], [["brazos", 0.3], COLGANDO, "i"], [["consejo", -0.01], COLGANDO], ["consejo", "reposo", "step"],
        [["aprende", 0], "reposo"], [["aprende", 0.35], GUARDIA, "io"], [["has", -0.4], GUARDIA], [["has", 0], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["golpe", "esfuerzo"], [["me", 0.15], "wow"], ["e2", "orgullo"], ["r2", "esfuerzo"],
        ["ya", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["e1", 0.9, 0], ["r1", 0.9, 0], [["me", 0.15], 0.6, -0.5], ["e2", 0.9, 0], ["r2", 0.8, 0.3], ["levantar", 0.6, 0.8], ["consejo", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "prop", que: "saco", x: X, y: 880, t0: -1,
      rot: [[0, 0], [["golpeo", 0], 0], ...BAILE, [["r1", -0.01], 0], [["golpe", 0.05], 0], [["golpe", 0.5], -16, "o"], [["me", 0.15], 12, "i"],
        [["devuelve", 0.5], -6, "io"], [["e2", -0.2], 2, "io"], [["e2", -0.01], 0]],
    },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "brillos", quien: "laura", t0: "como", t1: ["r1", -0.05] },
    { tipo: "icono", x: X + 250, y: 1180, icono: "lightning", color: "#F59E0B", size: 100, tiembla: true, deco: true, t0: "rapido", t1: ["r1", -0.05] },
    { tipo: "icono", x: X + 250, y: 1400, icono: "film-strip", color: "#F59E0B", size: 96, deco: true, t0: "peliculas", t1: ["r1", -0.05] },
    { tipo: "icono", x: LX + 60, y: 1250, icono: "smiley-x-eyes", color: "#EF4444", size: 100, deco: true, t0: "devuelve", t1: ["e2", -0.05] },
    { tipo: "icono", x: X + 230, y: 1220, icono: "timer", color: "#F59E0B", size: 96, deco: true, t0: "clase2", t1: ["r2", -0.05] },
    { tipo: "icono", x: X + 230, y: 1440, icono: "shield", color: "#F59E0B", size: 96, deco: true, t0: "guardia", t1: ["r2", -0.05] },
    { tipo: "icono", x: LX - 60, y: 1200, icono: "drop", color: "#38BDF8", size: 80, deco: true, t0: "minutos", t1: ["consejo", -0.05] },
    { tipo: "icono", x: LX - 200, y: 1260, icono: "battery-empty", color: "#EF4444", size: 110, deco: true, t0: "ya", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1030, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["primera", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: T[0], y: 1030, texto: "1ª CLASE DE BOXEO", icono: "boxing-glove", color: "#2563EB", t0: "primera", t1: ["e1", -0.25], size: 54, w: 760 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "GOLPEO EL SACO… ¡RÁPIDO!", icono: "lightning", color: "#F59E0B", t0: "golpeo", t1: ["como", -0.05], size: 44, w: 800 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "…COMO EN LAS PELÍCULAS", icono: "film-strip", color: "#F59E0B", t0: "como", t1: ["r1", -0.25], size: 44, w: 780 },
    { tipo: "pildora", x: R1[0], y: 1060, texto: "LE DOY UN GOLPE…", icono: "boxing-glove", color: "#6B7280", t0: "le", t1: ["y1", -0.05], size: 46, w: 620 },
    { tipo: "pildora", x: R1[0], y: 1060, texto: "…¡Y ME LO DEVUELVE!", icono: "smiley-x-eyes", color: "#EF4444", t0: "y1", t1: ["e2", -0.25], size: 46, w: 720 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "AGUANTO TODA LA CLASE…", icono: "timer", color: "#F59E0B", t0: "aguanto", t1: ["sin", -0.05], size: 44, w: 780 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "…SIN BAJAR LA GUARDIA", icono: "shield", color: "#F59E0B", t0: "sin", t1: ["r2", -0.25], size: 44, w: 780 },
    { tipo: "pildora", x: R2[0], y: 1090, texto: "A LOS 3 MINUTOS…", icono: "timer", color: "#6B7280", t0: "tres", t1: ["ya", -0.05], size: 42, w: 600 },
    { tipo: "pildora", x: R2[0], y: 1090, texto: "…¡NO LEVANTO LOS BRAZOS!", icono: "battery-empty", color: "#EF4444", t0: "ya", t1: ["consejo", 0.1], size: 42, w: 780 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["has", 0.5], cierra: ["has", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "aprende", icono: "chalkboard-teacher", color: "#1D6BFF", texto: "APRENDE LA TÉCNICA", size: 54 },
      { t: "con", icono: "hourglass-medium", color: "#16A34A", texto: "CON CALMA, A TU RITMO", size: 54 },
    ],
  },
  cta: { t: ["has", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿HAS PROBADO EL BOXEO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el saco ganó!" },

  sfx: [
    ["primera", "pop-1", -13, "primera clase"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...[0, 0.4, 0.8, 1.2, 1.6, 2.0].map((d) => [["golpeo", d], "punch", -21, "golpe rápido"]),
    [["como", 0.05], "campanilla", -14, "como en las películas"],
    [["golpe", 0.02], "punch", -14, "el golpe"],
    [["me", 0.15], "golpe-climax", -13, "el saco se lo devuelve"],
    [["devuelve", 0.1], "boing", -15, "aturdida"],
    ["aguanto", "click-2", -14, "el reloj"],
    ["guardia", "pop-3", -16, "la guardia"],
    ["tres", "click-2", -14, "tres minutos"],
    [["ya", 0.1], "whoosh-2", -18, "caen los brazos"],
    [["levantar", 0.3], "pop-2", -16, "lo intenta"],
    [["brazos", 0.3], "boing", -16, "y vuelven a caer"],
    ["consejo", "pop-1", -11, "consejo"],
    ["aprende", "pop-2", -14, "fila"],
    ["con", "pop-2", -14, "fila"],
    [["has", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
