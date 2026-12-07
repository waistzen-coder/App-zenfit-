// Vídeo viral 183: «POV: eres el saco de boxeo (todos te pegan flojito… y se hacen la foto)». Narra el saco («sacovivo»,
// nuevo en el motor común: el saco colgado de su viga, con la cara del cajón del 173). Llega Rubén con guantes nuevos,
// pose de campeón… y un toquecito; luego, la foto para sus historias. «¡Si ni me he movido!». Luego llega Laura: guardia
// arriba, gira la cadera… ¡y pum! (el saco se balancea de verdad). Consejo de técnica: muñeca recta, guardia arriba y
// empezar suave. Sin promesas de salud.
const X = 3700; // el enganche del saco (el saco, de 1008 a 1568)
const RX = X - 330; // delante del saco
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const A = [X, 1250, 1.15]; // el saco, de cerca
const A2 = [X - 20, 1250, 1.2]; // el saco, más cerca
const B = [X - 170, 1380, 1.1]; // quien pega y el saco
const CX = X - 150;
// los brazos (de cara a la derecha: el derecho, positivo hacia delante; el izquierdo, negativo)
const GUARDIA = { aL: 50, eL: 130, aR: 50, eR: 130 }; // los puños delante de la cara (como en el 134)
const ENSENA = { aL: -70, eL: -60, aR: 70, eR: 60 }; // enseña los guantes nuevos
const TOQUE = { aL: 50, eL: 130, aR: 66, eR: 56 }; // el toquecito: el brazo, a medias
const SELFIE = { aL: 10, eL: 8, aR: 128, eR: 46 }; // el móvil en alto
const CARGA = { aL: 50, eL: 130, aR: 26, eR: 110 }; // gira la cadera: el puño atrás
const DIRECTO = { aL: 50, eL: 130, aR: 90, eR: 0 };
const SUAVE = { aL: 50, eL: 130, aR: 84, eR: 22 };
// saltitos de campeón
const SALTITOS = [];
for (let k = 0; k < 3; k++) SALTITOS.push([["pose", 0.15 + 0.24 * k], 1776, "o"], [["pose", 0.27 + 0.24 * k], 1800, "i"]);
// el consejo: tres golpes suaves
const SUAVES = [], SACO_SUAVE = [];
for (const k of ["muneca", "guardia2", "empieza"]) {
  SUAVES.push([[k, 0], GUARDIA], [[k, 0.12], SUAVE, "o"], [[k, 0.36], GUARDIA, "io"]);
  SACO_SUAVE.push([[k, 0.12], 0], [[k, 0.2], -4, "o"], [[k, 0.6], 0, "io"]);
}

export default {
  numero: 183,
  sinMarcador: true,
  ropa: { ruben: { guantes: "#1D6BFF" }, laura: { guantes: "#F59E0B" } },
  palabras: {
    pov: ["POV"], llega1: ["Llega", 1], guantes: ["guantes"], pose: ["pose"], y1: ["y", 1], toc: ["toc"], un: ["Un"], y2: ["Y", 2], foto: ["foto"],
    esta: ["Esta"], historias: ["historias"], si: ["Si"], luego: ["Luego"], otra: ["otra"], guardia1: ["guardia", 1], gira: ["gira"], y3: ["y", 3],
    pum: ["pum"], uf: ["Uf"], eso: ["Eso"], pegar: ["pegar"], consejo: ["Consejo"], muneca: ["muñeca"], guardia2: ["guardia", 2], empieza: ["empieza"],
    tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "saco", "boxeo", "gym", "guantes", "nuevos", "pose", "campeon", "toc", "toquecito", "foto", "historias", "movido", "otra",
    "guardia", "arriba", "gira", "cadera", "pum", "uf", "pegar", "consejo", "muneca", "recta", "suave", "pegas", "posas", "comenta"],

  cam: [
    ...plano(0, ["llega1", -0.01], A, true),
    ...plano("llega1", ["si", -0.01], B),
    ...plano("si", ["luego", -0.01], A2),
    ...plano("luego", ["uf", -0.01], B),
    ...plano("uf", ["consejo", -0.25], A2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", -0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["pum", 0.02], 0.25, 3]],

  actores: {
    ruben: {
      x: [[0, X - 1050], [["llega1", -0.2], X - 1050], [["guantes", 0.1], RX, "lin"], [["luego", 0], RX], [["otra", 0.2], X - 1150, "lin"]],
      y: [[0, 1800], [["pose", 0], 1800], ...SALTITOS],
      face: [[0, 1], [["y2", 0.1], -1, "step"]],
      oculto: [[["otra", 0.25], null]],
      pose: [[0, "reposo"], [["guantes", 0.05], "reposo"], [["guantes", 0.3], ENSENA, "io"], [["pose", 0], ENSENA], [["pose", 0.2], GUARDIA, "io"],
        [["toc", -0.12], GUARDIA], [["toc", 0.02], TOQUE, "o"], [["un", 0.4], GUARDIA, "io"], [["y2", 0], GUARDIA], [["y2", 0.3], SELFIE, "io"],
        [["luego", 0], SELFIE], [["luego", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["pose", "orgullo"], ["toc", "esfuerzo"], ["un", "orgullo"], ["foto", "sonrisa"], ["esta", "wow"], ["si", "sonrisa"]],
      mira: [[0, 0.6, 0], ["y2", 0.6, -0.4]],
      habla: [[["esta", -0.05], ["historias", 0.7]]],
    },
    laura: {
      x: [[0, X - 1300], [["luego", 0.1], X - 1300], [["guardia1", -0.15], RX, "lin"]],
      face: [[0, 1]],
      oculto: [[-1, ["luego", 0.05]]],
      lean: [[0, 0], [["gira", 0], 0], [["gira", 0.3], -6, "io"], [["pum", -0.06], -6], [["pum", 0.02], 12, "o"], [["uf", 0.3], 0, "io"]],
      pose: [[0, "reposo"], [["guardia1", -0.1], "reposo"], [["guardia1", 0.15], GUARDIA, "io"], [["gira", 0], GUARDIA], [["gira", 0.3], CARGA, "io"],
        [["pum", -0.06], CARGA], [["pum", 0.02], DIRECTO, "o"], [["uf", 0], DIRECTO], [["uf", 0.3], GUARDIA, "io"], ...SUAVES,
        [["tu", 0], GUARDIA], [["tu", 0.3], "reposo", "io"]],
      gesto: [[0, "neutro"], ["guardia1", "serio"], ["pum", "esfuerzo"], ["uf", "sonrisa"], ["consejo", "neutro"], ["tu", "sonrisa"]],
      mira: [[0, 0.6, 0], ["tu", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el saco: narra; con el toquecito casi no se mueve, con el golpe de Laura se balancea
      tipo: "sacovivo", fondo: true, x: X, y: 880, t0: -1, habla: [[0, ["esta", -0.05]], [["si", -0.05], 99]],
      rot: [[0, 0], [["toc", 0.02], 0], [["toc", 0.1], -1.5, "o"], [["toc", 0.5], 0, "io"], [["pum", 0.02], 0], [["pum", 0.1], -20, "o"], [["pum", 0.6], 11, "io"],
        [["eso", 0.2], -6, "io"], [["pegar", 0.2], 3, "io"], [["consejo", -0.1], 0, "io"], ...SACO_SUAVE],
      cejas: [[0, 0], ["toc", -0.7], ["foto", 0.4], ["si", 0.9], ["luego", 0], ["guardia1", -0.4], ["uf", -0.2], ["eso", 0.2], ["consejo", 0]],
      mira: [[0, 0], ["llega1", -1], ["si", 0], ["luego", -1], ["uf", 0], ["consejo", -1], ["tu", 0]],
      temblor: [[0, 0], [["pum", 0.05], 0], [["pum", 0.1], 0.6], [["pegar", 0.2], 0]],
    },
    { tipo: "brillos", x: RX + 60, y: 1330, t0: ["guantes", 0.3], t1: ["pose", -0.05] },
    { tipo: "prop", que: "movil", quien: "ruben", s: 1.0, t0: ["y2", 0.25], t1: ["otra", 0.2] },
    { tipo: "flash", quien: "ruben", t0: "foto" },
    { tipo: "icono", x: X + 190, y: 1250, icono: "smiley-sad", color: "#9CA3AF", size: 80, deco: true, t0: "un", t1: ["y2", -0.05] },
    { tipo: "icono", x: X + 200, y: 1150, icono: "star", color: "#FBBF24", size: 90, tiembla: true, deco: true, t0: ["pum", 0.05], t1: ["uf", -0.05] },
    { tipo: "pildora", x: A[0], y: 930, texto: "POV: EL SACO DE BOXEO", icono: "boxing-glove", color: "#1D6BFF", t0: -1, t1: ["llega1", -0.25], size: 44, w: 760 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "GUANTES NUEVOS…", icono: "boxing-glove", color: "#1D6BFF", t0: "guantes", t1: ["pose", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "POSE DE CAMPEÓN…", icono: "trophy", color: "#F59E0B", t0: "pose", t1: ["y1", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "…Y… TOC.", icono: "boxing-glove", color: "#6B7280", t0: "y1", t1: ["un", -0.05], size: 48, w: 420 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "UN TOQUECITO", icono: "smiley-sad", color: "#6B7280", t0: "un", t1: ["y2", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "Y AHORA… ¡LA FOTO!", icono: "camera", color: "#DB2777", t0: "y2", t1: ["esta", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "«¡A MIS HISTORIAS!»", icono: "device-mobile", color: "#DB2777", t0: "esta", t1: ["si", -0.25], size: 48, w: 720 },
    { tipo: "pildora", x: A2[0], y: 930, texto: "«¡SI NI ME HE MOVIDO!»", icono: "warning", color: "#EF4444", t0: "si", t1: ["luego", -0.25], size: 46, w: 760 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "LUEGO LLEGA OTRA…", icono: "arrow-fat-right", color: "#1D6BFF", t0: "luego", t1: ["guardia1", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "GUARDIA ARRIBA…", icono: "shield", color: "#16A34A", t0: "guardia1", t1: ["gira", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "GIRA LA CADERA…", icono: "arrows-clockwise", color: "#1D6BFF", t0: "gira", t1: ["y3", -0.05], size: 48, w: 660 },
    { tipo: "pildora", x: B[0], y: 1000, texto: "…¡Y PUM!", icono: "boxing-glove", color: "#F97316", t0: "y3", t1: ["uf", -0.25], size: 54, w: 420 },
    { tipo: "pildora", x: A2[0], y: 930, texto: "«¡UF! ¡ESO ES PEGAR!»", icono: "seal-check", color: "#16A34A", t0: "uf", t1: ["consejo", -0.25], size: 46, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "muneca", icono: "hand-fist", color: "#1D6BFF", texto: "MUÑECA RECTA", size: 56 },
      { t: "guardia2", icono: "shield", color: "#16A34A", texto: "GUARDIA ARRIBA", size: 56 },
      { t: "empieza", icono: "check-circle", color: "#F59E0B", texto: "EMPIEZA SUAVE", size: 56 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿PEGAS O POSAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo, las dos cosas!" },

  sfx: [
    ["pov", "pop-1", -13, "POV"],
    ...["llega1", "si", "luego", "uf"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["guantes", 0.3], "campanilla", -18, "guantes nuevos"],
    [["toc", 0.02], "click-2", -16, "toc"],
    [["foto", 0.05], "camara", -12, "la foto"],
    [["pum", 0.02], "punch", -9, "¡pum!"],
    [["pum", 0.08], "golpe-climax", -17, "el saco se balancea"],
    ["consejo", "pop-1", -11, "consejo"],
    ...["muneca", "guardia2", "empieza"].map((k) => [[k, 0.12], "punch", -24, "golpe suave"]),
    ...["muneca", "guardia2", "empieza"].map((k) => [k, "pop-2", -15, "fila"]),
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
