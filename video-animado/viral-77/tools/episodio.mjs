// Vídeo viral 77: «POV: eres la última mancuerna de 10 kg (todos te quieren a la vez)». Habla la mancuerna: las
// demás están ocupadas y llegan dos a la vez: Laura («¡la he visto yo primero!») y Rubén («¡pero yo la necesito para
// mi serie!»). Tiran de un lado y del otro… y al final la usan por turnos. Consejo: si el material es compartido,
// alterna series y devuélvelo a su sitio. Sin declaraciones de salud.
const MX = 3160;
const ABAJO = { aL: 10, eL: 14, aR: 10, eR: 14 };
const ARRIBA = { aL: 10, eL: 14, aR: 10, eR: 128 };
const curl = (desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? ABAJO : ARRIBA, "io"]);
// agarrando la mancuerna del suelo: los dos brazos hacia delante y abajo
const TIRA = { aL: -40, eL: -8, aR: 40, eR: 8 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [MX, 1600, 1.6];
const B = [MX, 1420, 0.82];
const L = [3040, 1480, 1.3];
const R = [3290, 1480, 1.3];
const T = [MX, 1520, 1.25];
const F = [MX, 1460, 1.1];

export default {
  numero: 77,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], ultima: ["última"], diez: ["diez"], demas: ["demás"], ocupadas: ["ocupadas"], llegan: ["llegan"], dos: ["dos"], vez: ["vez"],
    la3: ["La", 3], primero: ["primero"], pero: ["Pero"], serie1: ["serie", 1], y2: ["Y", 2], medio: ["medio"], tirando: ["tirando"], lado: ["lado"],
    otro: ["otro"], al: ["Al"], turnos: ["turnos"], tu: ["tú"], yo4: ["yo", 4], consejo: ["Consejo"], alterna: ["alterna"], devuelvelo: ["devuélvelo"],
    te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "ultima", "mancuerna", "diez", "kilos", "ocupadas", "dos", "vez", "primero", "serie", "medio", "lado", "otro", "turnos", "consejo", "compartido", "alterna", "sitio", "comenta"],

  cam: [
    ...plano(0, ["demas", -0.01], A, true),
    ...plano("demas", ["la3", -0.01], B),
    ...plano("la3", ["pero", -0.01], L),
    ...plano("pero", ["y2", -0.01], R),
    ...plano("y2", ["al", -0.01], T),
    ...plano("al", ["consejo", -0.25], F),
    [["consejo", 0.2], MX, 1290, 0.95, "io3"],
    [["te", -0.45], MX, 1290, 0.96, "s"],
    [["te", -0.05], MX, 1150, 0.97, "io3"],
    [["fin", 0.5], MX, 1149, 0.99, "s"],
  ],
  sacudidas: [["tirando", 0.05, 5]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 2350], [["llegan", 0], 2350], [["vez", 0.3], 2930, "io"]],
      face: [[0, 1]],
      trota: [[["llegan", 0], ["vez", 0.3]]],
      habla: [["la3", ["primero", 0.5]]],
      pose: [[0, "reposo"], [["la3", -0.05], "reposo"], [["la3", 0.15], "senala", "back"], [["pero", 0], "senala"], [["pero", 0.2], "cruzados", "io"],
        [["y2", -0.05], "cruzados"], [["y2", 0.15], TIRA, "back"], [["al", 0], TIRA], [["al", 0.25], "reposo", "io"], [["tu", -0.05], "reposo"], [["tu", 0.15], "arriba", "back"],
        [["yo4", 0], "arriba"], [["yo4", 0.2], "reposo", "io"], [["te", 0], "reposo"], [["te", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["la3", "serio"], ["pero", "ceja"], ["y2", "esfuerzo"], ["al", "sonrisa"]],
      mira: [[0, 0.9, 0], ["la3", 0.9, 0.5], ["pero", 0.9, 0], ["y2", 0.9, 0.5], ["al", 0.9, 0], ["te", 0.9, 0]],
    },
    ruben: {
      m: 0.45,
      x: [[0, 3950], [["llegan", 0], 3950], [["vez", 0.3], 3410, "io"]],
      face: [[0, -1]],
      trota: [[["llegan", 0], ["vez", 0.3]]],
      habla: [["pero", ["serie1", 0.5]]],
      pose: [[0, "reposo"], [["pero", -0.05], "reposo"], [["pero", 0.15], "dedo", "back"], [["y2", -0.05], "dedo"], [["y2", 0.15], TIRA, "back"], [["al", 0], TIRA],
        [["al", 0.25], "reposo", "io"], [["yo4", -0.05], "reposo"], [["yo4", 0.15], "bicep", "back"], [["consejo", 0], "bicep"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["la3", "ceja"], ["pero", "serio"], ["y2", "esfuerzo"], ["al", "sonrisa"], ["yo4", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["la3", 0.9, 0], ["pero", 0.9, 0.5], ["y2", 0.9, 0.5], ["al", 0.9, 0]],
    },
    marta: { m: 0.1, x: [[0, 2640]], face: [[0, 1]], pose: [[0, ABAJO], ...curl(3.4, 16)], gesto: [[0, "esfuerzo"]], mira: [[0, 0.4, -0.3]] },
    comp: { x: [[0, 3700]], face: [[0, -1]], pose: [[0, ABAJO], ...curl(3.7, 16)], gesto: [[0, "esfuerzo"]], mira: [[0, 0.4, -0.3]] },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "marta", t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "comp", t0: -1 },
    {
      tipo: "mancuernavivo", x: MX, y: 1800, s: 0.6, t0: -1, habla: [[0, ["la3", -0.05]], ["y2", "fin"]],
      mira: [[0, 0], ["la3", -1], ["pero", 1], ["y2", -1], [["y2", 0.6], 1], [["y2", 1.2], -1], [["y2", 1.8], 1], ["al", 0], ["tu", -1], ["yo4", 1], ["consejo", 0]],
      cejas: [[0, 0], ["llegan", -0.6], ["la3", 0], ["y2", -1], ["al", 0]],
      yk: [[0, 0], [["y2", 0], 0], [["y2", 0.3], -120, "io"], [["al", 0], -120], [["al", 0.3], 0, "io"], [["tu", -0.1], 0], [["tu", 0.1], -60, "io"], [["tu", 0.3], 0, "io"],
        [["yo4", -0.1], 0], [["yo4", 0.1], -60, "io"], [["yo4", 0.3], 0, "io"]],
      xk: [[0, 0], [["y2", 0.3], 0], [["y2", 0.7], -45, "io"], [["y2", 1.1], 45, "io"], [["y2", 1.5], -45, "io"], [["y2", 1.9], 45, "io"], [["al", 0], 0, "io"],
        [["tu", -0.1], 0], [["tu", 0.3], -110, "io"], [["yo4", -0.1], -110], [["yo4", 0.3], 110, "io"], [["consejo", 0], 110], [["consejo", 0.4], 0, "io"]],
      rot: [[0, 0], [["y2", 0.3], 0], [["y2", 0.7], -8, "io"], [["y2", 1.1], 8, "io"], [["y2", 1.5], -8, "io"], [["y2", 1.9], 8, "io"], [["al", 0], 0, "io"]],
      temblor: [[0, 0], [["y2", 0.2], 0], [["y2", 0.3], 0.4], [["al", -0.01], 0.4], ["al", 0]],
    },
    { tipo: "brillos", x: MX, y: 1700, t0: "al", t1: "consejo" },
    { tipo: "pildora", x: MX, y: 1370, texto: "POV: LA ÚLTIMA DE 10 KG", icono: "barbell", color: "#1D6BFF", t0: -1, t1: ["demas", -0.02], size: 30, w: 560 },
    { tipo: "pildora", x: MX, y: 1010, texto: "LAS DEMÁS: OCUPADAS", icono: "x-circle", color: "#6B7280", t0: "demas", t1: ["dos", -0.05], size: 57, w: 940 },
    { tipo: "pildora", x: MX, y: 1010, texto: "¡2 A LA VEZ!", icono: "users-three", color: "#EF4444", t0: "dos", t1: ["la3", -0.02], size: 60, w: 600 },
    { tipo: "pildora", x: 3040, y: 1150, texto: "¡YO PRIMERO!", icono: "hand-palm", color: "#D946EF", t0: "la3", t1: ["pero", -0.02], size: 44, w: 520 },
    { tipo: "pildora", x: 3290, y: 1150, texto: "¡PARA MI SERIE!", icono: "barbell", color: "#EF4444", t0: "pero", t1: ["y2", -0.02], size: 42, w: 600 },
    { tipo: "pildora", x: MX, y: 1160, texto: "TIRA Y AFLOJA", icono: "hand-grabbing", color: "#F59E0B", t0: "tirando", t1: ["al", -0.02], size: 44, w: 560 },
    { tipo: "pildora", x: MX, y: 1090, texto: "POR TURNOS", icono: "arrows-clockwise", color: "#22C55E", t0: "turnos", t1: ["consejo", -0.05], size: 48, w: 500 },
  ],
  tarjeta: {
    x: 2660, y: 770, w: 1000, t0: "consejo", hasta: "te", cierra: ["te", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "alterna", icono: "arrows-clockwise", color: "#1D6BFF", texto: "ALTERNA SERIES", size: 54 },
      { t: "devuelvelo", icono: "check-circle", color: "#22C55E", texto: "DEVUÉLVELO A SU SITIO", size: 50 },
    ],
  },
  cta: { t: ["te", -0.25], siguenos: "comenta", x: MX, y: 872, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡todos los lunes!" },

  sfx: [
    ["ultima", "pop-2", -14, "la última"],
    ["demas", "whoosh-3", -18, "corte"],
    ["ocupadas", "click-2", -13, "ocupadas"],
    ["dos", "boing", -14, "dos a la vez"],
    ["la3", "whoosh-3", -18, "corte"],
    ["pero", "whoosh-3", -18, "corte"],
    ["y2", "whoosh-3", -18, "corte"],
    ["tirando", "crujido", -14, "tira y afloja"],
    ["al", "whoosh-3", -18, "corte"],
    ["turnos", "campanilla", -15, "por turnos"],
    ["tu", "pop-2", -14, "serie tú"],
    ["yo4", "pop-2", -14, "serie yo"],
    ["consejo", "pop-1", -11, "consejo"],
    ["alterna", "pop-2", -14, "fila"],
    ["devuelvelo", "pop-2", -14, "fila"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
