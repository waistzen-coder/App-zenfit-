// Vídeo viral 88: «POV: eres el candado de la taquilla». Habla el candado (objeto nuevo «candado», con cara, tres
// ruedas con la combinación y el arco que sube al abrirse) colgado de una taquilla (objeto nuevo «taquillas»).
// El flaco termina de entrenar y se le queda mirando: prueba 1-2-3 (no), su cumpleaños (tampoco), y le mira como si
// fuera culpa suya. Truco: apunta la combinación en el móvil antes de cerrar. Al final el candado se rinde y se abre.
const LX = 3830, LY = 1290; // el candado (arriba del cuerpo)
const FX = 3620; // el flaco, a la izquierda del candado
const RUEDA = { aL: 8, eL: 6, aR: 62, eR: 34 };
const RUEDA2 = { aL: 8, eL: 6, aR: 58, eR: 44 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];
const C = [LX, 1370, 1.6];
const W = [3700, 1390, 0.95];
const T = [3740, 1360, 1.25];

export default {
  numero: 88,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], flaco: ["flaco"], entrenar: ["entrenar"], mirando: ["mirando"], prueba1: ["Prueba", 1], uno: ["uno"], dos: ["dos"], tres: ["tres"],
    no: ["No", 1], prueba2: ["Prueba", 2], cumpleanos: ["cumpleaños"], tampoco: ["Tampoco"], ahora: ["ahora"], culpa: ["culpa"], truco: ["Truco"],
    apunta: ["apunta"], movil: ["móvil"], cerrar: ["cerrar"], te: ["Te"], pasado: ["pasado"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "candado", "taquilla", "flaco", "entrenar", "mirando", "uno", "dos", "tres", "no", "cumpleanos", "tampoco", "culpa", "truco", "combinacion", "movil", "cerrar", "pasado", "comenta"],

  cam: [
    ...plano(0, ["flaco", -0.01], C, true),
    ...plano("flaco", ["prueba1", -0.01], W),
    ...plano("prueba1", ["ahora", -0.01], T),
    ...plano("ahora", ["truco", -0.25], C),
    [["truco", 0.2], 3800, 1290, 0.95, "io3"],
    [["te", -0.45], 3800, 1290, 0.95, "s"],
    [["te", -0.05], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 3150], [["flaco", 0], 3150], [["entrenar", 0.3], FX]],
      face: [[0, 1], [["movil", -0.35], -1], [["pasado", 0], 1]],
      pose: [[0, "toalla"], [["prueba1", 0], "toalla"], [["prueba1", 0.25], RUEDA, "io"], [["dos", 0], RUEDA2, "io"], [["tres", 0], RUEDA, "io"], [["no", 0], "reposo", "io"],
        [["prueba2", 0.1], RUEDA, "io"], [["cumpleanos", 0.3], RUEDA2, "io"], [["tampoco", 0], "reposo", "io"], [["ahora", 0], "cruzados", "back"],
        [["truco", 0], "cruzados"], [["movil", -0.3], "telefono", "back"], [["pasado", 0.1], "telefono"], [["pasado", 0.3], "arriba", "back"]],
      gesto: [[0, "cansado"], ["mirando", "ceja"], ["uno", "serio"], ["no", "pena"], ["cumpleanos", "sonrisa"], ["tampoco", "pena"], ["ahora", "serio"],
        ["truco", "neutro"], ["movil", "sonrisa"], [["pasado", 0.1], "wow"]],
      mira: [[0, 0.6, 0], ["mirando", 0.9, 0.2], ["truco", 0.3, 0.1], ["movil", 0.4, 0.6], [["pasado", 0.1], 0.9, 0.2]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "taquillas", x: 3300, n: 5, w: 200, alto: 900, t0: -1 },
    {
      tipo: "candado", x: LX, y: LY, s: 0.7, t0: -1, abre: "pasado",
      combos: [[0, "000"], ["uno", "100"], ["dos", "120"], ["tres", "123"], ["cumpleanos", "207"]],
      cejas: [[0, 0], ["mirando", -0.5], ["no", 0.5], ["tampoco", 0.7], ["ahora", 1], ["truco", 0], [["pasado", 0.1], -0.4]],
      mira: [[0, 0], ["flaco", -1], ["truco", 0], ["te", -1]],
      temblor: [[0, 0], [["no", 0], 0], [["no", 0.05], 0.8], [["no", 0.4], 0], [["tampoco", 0], 0], [["tampoco", 0.05], 0.8], [["tampoco", 0.45], 0]],
    },
    { tipo: "prop", que: "toalla", quien: "flaco", t0: -1 },
    { tipo: "prop", que: "movil", quien: "flaco", t0: ["movil", -0.1], t1: ["pasado", 0.25] },
    { tipo: "icono", x: LX + 160, y: 1230, icono: "x-circle", color: "#EF4444", size: 110, deco: true, t0: "no", t1: ["prueba2", -0.05] },
    { tipo: "icono", x: LX + 160, y: 1230, icono: "x-circle", color: "#EF4444", size: 110, deco: true, t0: "tampoco", t1: ["ahora", -0.05] },
    { tipo: "brillos", bote: null, quien: "flaco", t0: "pasado", t1: "fin" },
    { tipo: "pildora", x: LX, y: 1150, texto: "POV: ERES EL CANDADO", icono: "lock", color: "#F59E0B", t0: -1, t1: ["flaco", -0.2], size: 30, w: 480 },
    { tipo: "pildora", x: 3700, y: 1000, texto: "¿Y LA COMBINACIÓN?", icono: "question", color: "#6B7280", t0: "mirando", t1: ["prueba1", -0.2], size: 50, w: 700 },
    { tipo: "pildora", x: 3740, y: 1000, texto: "PRUEBA: 1-2-3", icono: "lock-key", color: "#1D6BFF", t0: "uno", t1: ["prueba2", -0.05], size: 38, w: 460 },
    { tipo: "pildora", x: 3740, y: 1000, texto: "SU CUMPLEAÑOS", icono: "cake", color: "#D946EF", t0: "cumpleanos", t1: ["ahora", -0.2], size: 38, w: 480 },
    { tipo: "pildora", x: LX, y: 1150, texto: "¡NO ES CULPA MÍA!", icono: "smiley-angry", color: "#EF4444", t0: "culpa", t1: ["truco", -0.2], size: 30, w: 460 },
  ],
  tarjeta: {
    x: 3300, y: 790, w: 1000, t0: "truco", hasta: "te", cierra: ["te", -0.5], titulo: "TRUCO", iconoTitulo: "lightbulb",
    filas: [
      { t: "apunta", icono: "note-pencil", color: "#1D6BFF", texto: "APUNTA LA COMBINACIÓN", size: 48 },
      { t: "movil", icono: "device-mobile", color: "#7C3AED", texto: "EN EL MÓVIL", size: 52 },
      { t: "cerrar", icono: "lock", color: "#F59E0B", texto: "ANTES DE CERRAR", size: 52 },
    ],
  },
  cta: { t: ["te", -0.25], siguenos: "comenta", x: 3800, y: 872, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡ayer mismo!" },

  sfx: [
    ["pov", "pop-1", -13, "POV"],
    ...["flaco", "prueba1", "ahora"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["mirando", "pop-2", -15, "¿y la combinación?"],
    ["uno", "click-2", -13, "rueda 1"],
    ["dos", "click-2", -13, "rueda 2"],
    ["tres", "click-2", -13, "rueda 3"],
    ["no", "golpe-madera", -14, "no"],
    ["cumpleanos", "click-2", -13, "ruedas"],
    [["cumpleanos", 0.18], "click-2", -15, "ruedas"],
    ["tampoco", "golpe-madera", -14, "tampoco"],
    ["culpa", "boing", -15, "no es culpa mía"],
    ["truco", "pop-1", -11, "truco"],
    ["apunta", "pop-2", -14, "fila"],
    ["movil", "pop-2", -14, "fila"],
    ["cerrar", "pop-2", -14, "fila"],
    [["te", -0.3], "whoosh-3", -13, "llamada"],
    ["pasado", "click-1", -10, "se abre el candado"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
