// Vídeo viral 89: «Expectativa vs realidad: saltar a la comba». Narración en primera persona (el flaco).
// Expectativa: salta rápido y ligero, como en las películas / realidad: un salto… y la comba en los pies.
// Expectativa: cien saltos seguidos / realidad: tres… y ya le falta el aire (se dobla, con gotas).
// Consejo: comba a tu medida, saltos bajitos y series cortas. Sin promesas de salud.
// Objeto nuevo del motor: «comba» (la cuerda entre las manos; dos copias, una detrás y otra delante del personaje).
// La cuerda gira con «vueltas» (0 arriba, ½ en el suelo); el flaco salta cada vez que la cuerda pasa por el suelo.
const X = 3600;
const COMBA = { aL: 26, eL: 22, aR: 26, eR: 22 };
const RODILLAS = { aL: 6, eL: -12, aR: 6, eR: -12 };
const SUELO = 1800, ALTO = 1762;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X, 1390, 0.9];
const E1 = [X, 1330, 1.0];
const R1 = [X, 1420, 1.15];
const E2 = [X, 1330, 1.0];
const R2 = [X, 1420, 1.15];
// La cuerda empieza en el suelo (½ vuelta) y gira hacia delante: detrás (¾), arriba (1), delante (1¼), suelo (1½)…
// Cada vez que pasa por el suelo (k + ½ vueltas) el flaco está en el aire.
// tramo: [palabra, desfase (s), saltos, vueltas por segundo]
const tramo = (w, d, n, f) => ({
  vueltas: [[w, 0.5, "step"], [[w, d], 0.5], [[w, d + (n + (w === "e1" ? 0.5 : 0)) / f], n + 0.5 + (w === "e1" ? 0.5 : 0), "lin"]],
  saltos: Array.from({ length: n }, (_, k) => [w, d + (k + 1) / f]),
});
const E1T = tramo("e1", 0.2, 7, 2.2);
const E2T = tramo("e2", 0.15, 6, 2.97);
const R2T = tramo("r2", 0.05, 3, 2.2);
// realidad 1: un salto (en «salto») y la segunda vuelta se queda en los pies
const R1V = [["r1", 0.5, "step"], [["r1", 0.2], 0.5], ["salto2", 1.5, "lin"], [["comba2", 0.05], 2.42, "o"]];
const VUELTAS = [[0, 0.5], ...E1T.vueltas, ...R1V, ...E2T.vueltas, ...R2T.vueltas];
const SALTOS = [...E1T.saltos, ["salto2", 0], ...E2T.saltos, ...R2T.saltos];

export default {
  numero: 89,
  sinMarcador: true,
  palabras: {
    saltar: ["saltar"], e1: ["Expectativa", 2], rapido: ["rápido"], como: ["como"], r1: ["Realidad", 2], salto2: ["salto", 2], comba2: ["comba", 2],
    pies: ["pies"], e2: ["Expectativa", 3], cien: ["cien"], r2: ["Realidad", 3], tres: ["tres"], aire: ["aire"], consejo: ["Consejo"],
    comba3: ["comba", 3], bajitos: ["bajitos"], series: ["series"], cuantos: ["Cuántos"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "saltar", "comba", "rapido", "ligero", "peliculas", "salto", "pies", "cien", "saltos", "seguidos", "tres", "aire", "consejo", "medida", "bajitos", "series", "cortas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], 3800, 1290, 0.95, "io3"],
    [["cuantos", -0.45], 3800, 1290, 0.95, "s"],
    [["cuantos", -0.05], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],

  actores: {
    flaco: {
      x: [[0, X]],
      face: [[0, 1]],
      y: [[0, SUELO], ...SALTOS.flatMap(([w, o]) => [[[w, o - 0.13], SUELO], [[w, o], ALTO, "o"], [[w, o + 0.13], SUELO, "i"]])],
      pose: [[0, COMBA], [["r2", 1.5], COMBA], [["r2", 1.75], RODILLAS, "io"], [["consejo", -0.02], RODILLAS], [["consejo", 0.2], COMBA, "io"]],
      lean: [[0, 0], [["r2", 1.5], 0], [["r2", 1.75], 12, "o"], [["consejo", -0.02], 12], [["consejo", 0.25], 0, "io"]],
      agacha: [[0, 0], [["r2", 1.5], 0], [["r2", 1.75], 0.3, "o"], [["consejo", -0.02], 0.3], [["consejo", 0.25], 0, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["pies", "pena"], ["e2", "orgullo"], ["r2", "esfuerzo"], ["aire", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.5, 0], ["e1", 0.4, -0.1], ["r1", 0.3, 0.2], ["pies", 0.2, 0.9], ["e2", 0.4, -0.1], ["r2", 0.3, 0.3], ["consejo", 0.5, 0.1]],
      temblor: [[0, 0], [["pies", 0], 0], [["pies", 0.1], 0.5], [["e2", -0.01], 0.5], ["e2", 0], [["aire", 0], 0], [["aire", 0.1], 0.35], [["consejo", -0.01], 0.35], ["consejo", 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.35], [["e2", -0.01], 0.35], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    ...["detras", "delante"].map((lado) => ({
      tipo: "comba", quien: "flaco", lado, fondo: lado === "detras", t0: -1,
      vueltas: VUELTAS,
    })),
    { tipo: "brillos", quien: "flaco", t0: "rapido", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "cien", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "tres", t1: ["consejo", -0.1] },
    { tipo: "pildora", x: X, y: 880, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["saltar", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: X, y: 880, texto: "SALTAR A LA COMBA", icono: "sneaker-move", color: "#D946EF", t0: "saltar", t1: ["e1", -0.25], size: 54, w: 780 },
    { tipo: "pildora", x: X, y: 900, texto: "COMO EN LAS PELIS", icono: "film-slate", color: "#D946EF", t0: "como", t1: ["r1", -0.25], size: 48, w: 700 },
    { tipo: "pildora", x: X, y: 1050, texto: "¡EN LOS PIES!", icono: "warning", color: "#EF4444", t0: "pies", t1: ["e2", -0.25], size: 42, w: 520 },
    { tipo: "pildora", x: X, y: 900, texto: "×100 SEGUIDOS", icono: "lightning", color: "#D946EF", t0: "cien", t1: ["r2", -0.25], size: 48, w: 600 },
    { tipo: "pildora", x: X, y: 1050, texto: "3 SALTOS", icono: "sneaker-move", color: "#EF4444", t0: "tres", t1: ["aire", -0.05], size: 42, w: 400 },
    { tipo: "pildora", x: X, y: 1050, texto: "¡SIN AIRE!", icono: "wind", color: "#6B7280", t0: "aire", t1: ["consejo", -0.25], size: 42, w: 420 },
  ],
  tarjeta: {
    x: 3300, y: 790, w: 1000, t0: "consejo", hasta: "cuantos", cierra: ["cuantos", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "comba3", icono: "ruler", color: "#1D6BFF", texto: "COMBA A TU MEDIDA", size: 52 },
      { t: "bajitos", icono: "arrow-down", color: "#F59E0B", texto: "SALTOS BAJITOS", size: 52 },
      { t: "series", icono: "timer", color: "#22C55E", texto: "SERIES CORTAS", size: 52 },
    ],
  },
  cta: { t: ["cuantos", -0.25], siguenos: "comenta", x: 3800, y: 872, titulo: "¿CUÁNTOS AGUANTAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡veinte y me siento!" },

  sfx: [
    ["saltar", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...SALTOS.map(([w, o]) => [[w, o], "click-2", -22, "la cuerda en el suelo"]),
    ["como", "pop-2", -14, "como en las pelis"],
    [["comba2", 0.05], "golpe-madera", -15, "se engancha"],
    ["pies", "boing", -14, "en los pies"],
    ["cien", "pop-3", -13, "×100"],
    ["tres", "pop-2", -14, "3 saltos"],
    ["aire", "whoosh-1", -16, "sin aire"],
    ["consejo", "pop-1", -11, "consejo"],
    ["comba3", "pop-2", -14, "fila"],
    ["bajitos", "pop-2", -14, "fila"],
    ["series", "pop-2", -14, "fila"],
    [["cuantos", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
