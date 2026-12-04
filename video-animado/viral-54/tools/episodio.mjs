// Vídeo viral 54: «POV: eres el multivitamínico del armario». El multi cuenta que el flaco lo compró en enero y
// sigue detrás del whey (con telaraña); cada mañana el flaco abre el armario, lo mira… y coge la creatina. Hoy por fin
// lo mueve… para alcanzar el café. Consejo: lo que tomes cada día, déjalo a la vista; y ningún complemento sustituye
// una dieta variada. Sin declaraciones de salud.
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const CALLA = [[40, 41]];
const CREA_I = 2;
const publico = [[0, "alegre"], ["mira", "seria"], ["movido", "sorpresa"], ["consejo", "alegre"]];
const M = [6450, 1330, 1.7];
const M2 = [6330, 1300, 1.25];
const ARM = [6260, 1190, 0.85];
const MOV = [6700, 1300, 1.3];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];

export default {
  numero: 54,
  sinMarcador: true,
  palabras: {
    multivitaminico: ["multivitamínico"], nadie: ["nadie"], enero: ["enero"], detras: ["detrás"], cada1: ["Cada", 1], manana: ["mañana"],
    mira: ["mira"], coge: ["coge"], creatina: ["creatina"], hoy: ["Hoy"], movido: ["movido"], cafe: ["café"], consejo: ["Consejo"],
    vista: ["vista"], recuerda: ["recuerda"], ningun: ["ningún"], dieta: ["dieta"], a2: ["A", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["multivitaminico", "nadie", "recuerda", "enero", "whey", "manana", "armario", "mira", "creatina", "movido", "cafe", "consejo", "vista", "complemento", "dieta", "variada", "comenta"],

  cam: [
    ...plano(0, ["detras", -0.01], M, true),
    ...plano("detras", ["cada1", -0.01], M2),
    ...plano("cada1", ["hoy", -0.01], ARM),
    ...plano("hoy", ["consejo", -0.25], MOV),
    [["consejo", 0.2], 6100, 1040, 0.9, "io3"],
    [["a2", -0.3], 6100, 1036, 0.93, "s"],
    [["a2", 0.1], 6100, 1139, 0.88, "io3"],
    [["fin", 0.5], 6100, 1138, 0.9, "s"],
  ],
  sacudidas: [["movido", 0.05, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7000], [["cada1", 0], 7000], [["cada1", 0.7], 6820, "o"]],
      face: [[0, -1], ["cafe", 1], ["consejo", -1]],
      trota: [[["cada1", 0], ["cada1", 0.7]]],
      pose: [[0, "reposo"], [["coge", 0], "reposo"], [["coge", 0.15], "senala", "back"], [["hoy", 0], "senala"], [["hoy", 0.2], "reposo", "io"],
        [["movido", -0.1], "reposo"], [["movido", 0.1], "cargar", "back"], [["cafe", 0], "cargar"], [["cafe", 0.15], "batido", "back"],
        [["consejo", 0.1], "batido"], [["consejo", 0.35], "reposo", "io"], [["a2", 0], "reposo"], [["a2", 0.2], "senala", "back"]],
      gesto: [[0, "dormido"], ["coge", "sonrisa"], ["hoy", "cansado"], ["cafe", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, -0.9, 0.3], ["coge", -0.9, 0.1], ["movido", -0.9, 0.4], ["cafe", -0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "botevivo", x: 5530, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, saltos: ["creatina"],
      emo: [[0, "alegre"], ["creatina", "feliz"], ["movido", "sorpresa"], ["consejo", "alegre"]],
      brazos: [[0, "abajo"], ["creatina", "arriba"], ["hoy", "abajo"]],
      mira: [[0, 1, 0], ["creatina", 1, -0.2]],
    },
    { tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: publico, mira: [[0, 1, 0]] },
    {
      tipo: "botevivo", x: 6460, y: 1500, s: 0.7, alto: 90, t0: -1, diseno: MULTI,
      xk: [[0, 6460], [["movido", 0], 6460], [["movido", 0.45], 6560, "io"]],
      yk: [[0, 1500], [["movido", 0], 1500], [["movido", 0.22], 1430, "o"], [["movido", 0.45], 1500, "i"]],
      saltos: ["hoy", "movido"],
      emo: [[0, "aburrida"], ["nadie", "triste"], ["enero", "seria"], ["detras", "enfadada"], ["mira", "feliz"], ["creatina", "triste"], ["hoy", "feliz"],
        ["cafe", "enfadada"], ["consejo", "alegre"], ["recuerda", "seria"], ["a2", "alegre"]],
      brazos: [[0, "abajo"], ["detras", "jarras"], ["mira", "abiertos"], ["creatina", "abajo"], ["hoy", "arriba"], ["cafe", "jarras"], ["consejo", "dedo"],
        ["ningun", "abiertos"], ["a2", "saludo"]],
      saluda: [[["a2", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["detras", -1, 0], ["mira", 1, -0.2], ["creatina", -1, 0], ["hoy", 1, -0.2], ["consejo", 0, 0.2]],
    },
    { tipo: "botevivo", x: 6195, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY, emo: publico, mira: [[0, 1, 0], ["creatina", -1, 0], ["hoy", 1, 0]] },
    { tipo: "telarana", x: 6520, y: 1300, r: 80, t0: "enero", t1: ["movido", 0] },
    { tipo: "brillos", bote: CREA_I, t0: "creatina", t1: ["hoy", -0.05] },
    { tipo: "prop", que: "taza", quien: "flaco", t0: "cafe", t1: ["consejo", 0.3] },
    { tipo: "pildora", x: 6450, y: 1080, texto: "EL MULTIVITAMÍNICO", icono: "pill", color: "#22C55E", t0: "multivitaminico", t1: ["enero", -0.05], size: 30 },
    { tipo: "pildora", x: 6450, y: 1080, texto: "DESDE ENERO", icono: "calendar-x", color: "#EF4444", t0: "enero", t1: ["cada1", -0.05], size: 38 },
    { tipo: "pildora", x: 6260, y: 900, texto: "CADA MAÑANA", icono: "sun-horizon", color: "#F59E0B", t0: "manana", t1: ["hoy", -0.05], size: 56 },
    { tipo: "pildora", x: 6620, y: 1030, texto: "¡ME HA MOVIDO!", icono: "confetti", color: "#16A34A", t0: "movido", t1: ["cafe", -0.05], size: 38 },
    { tipo: "pildora", x: 6620, y: 1030, texto: "…PARA EL CAFÉ", icono: "coffee", color: "#B7794A", t0: "cafe", t1: ["consejo", -0.05], size: 38 },
  ],
  tarjeta: {
    x: 5600, y: 496, w: 1000, t0: "consejo", hasta: "a2", cierra: ["a2", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "vista", icono: "eyes", color: "#1D6BFF", texto: "DÉJALO A LA VISTA", size: 54 },
      { t: "dieta", icono: "bowl-food", color: "#16A34A", texto: "DIETA VARIADA, PRIMERO", size: 52 },
    ],
  },
  cta: { t: ["a2", -0.05], siguenos: "comenta", x: 6100, y: 800, titulo: "¿SE TE OLVIDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el mío sigue en el armario!" },

  sfx: [
    ["multivitaminico", "pop-1", -13, "el multi"],
    ["enero", "boing", -15, "telaraña"],
    ...["detras", "cada1", "hoy"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["mira", "pop-3", -15, "me mira"],
    ["creatina", "campanilla", -14, "la creatina"],
    ["movido", "golpe-climax", -13, "¡me ha movido!", 0.8],
    ["cafe", "pop-2", -14, "el café"],
    ["consejo", "pop-1", -11, "consejo"],
    ["vista", "pop-2", -14, "fila vista"],
    ["dieta", "pop-2", -14, "fila dieta"],
    [["a2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
