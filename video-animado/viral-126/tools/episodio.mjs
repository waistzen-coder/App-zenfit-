// Vídeo viral 126: «Tipos de gente del gym · Nº 26: el que carga la barra a tope… y baja dos centímetros». Narración
// de documental. El ejemplar va cargando la barra (un disco, otro disco y otro más) hasta que la barra se dobla y él
// tiembla; respira hondo, se concentra… y baja dos centímetros. Llega Laura: «¿Eso es una sentadilla?». «¡Es una
// sentadilla corta!». Consejo: quita peso y baja hasta donde controles (el ejemplar quita discos y baja de verdad,
// despacio). Sin promesas de salud.
const BX = 3300; // el ejemplar, con la barra
const LX = BX + 430; // donde se para Laura, de cara a la izquierda
const CX = BX + 170;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [BX + 40, 1420, 1.05]; // el ejemplar con la barra cargada
const E = [BX + 20, 1360, 1.05]; // los discos
const S = [BX + 20, 1400, 1.2]; // la sentadilla de dos centímetros
const D = [CX, 1380, 1.0]; // llega Laura

export default {
  numero: 126,
  sinMarcador: true,
  palabras: {
    veintiseis: ["veintiséis"], baja1: ["baja", 1], dos1: ["dos", 1], observen: ["Observen"], un: ["Un"], otro1: ["otro", 1], y2: ["y", 2], respira: ["Respira"],
    concentra: ["concentra"], y3: ["y", 3], baja2: ["baja", 2], dos2: ["dos", 2], centimetros2: ["centímetros", 2], eso: ["Eso"], es2: ["Es", 2],
    corta: ["corta"], consejo: ["Consejo"], quita: ["quita"], baja3: ["baja", 3], controles: ["controles"], conoces: ["Conoces"],
    etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintiseis", "carga", "barra", "tope", "baja", "dos", "centimetros", "ejemplar", "disco", "otro", "mas", "respira", "hondo",
    "concentra", "sentadilla", "corta", "consejo", "quita", "peso", "controles", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["respira", -0.01], E),
    ...plano("respira", ["eso", -0.01], S),
    ...plano("eso", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["y2", 0.05, 2], ["es2", 0.03, 2]],

  actores: {
    gym: {
      x: [[0, BX]],
      face: [[0, 1]],
      habla: [[["es2", -0.05], ["corta", 0.5]]],
      temblor: [[0, 0.6], [["observen", -0.01], 0.6], ["observen", 0, "step"], [["y2", 0], 0], [["y2", 0.3], 0.7, "io"], [["quita", 0], 0.7], [["quita", 0.3], 0, "io"]],
      agacha: [[0, 0], [["baja1", 0], 0], [["baja1", 0.2], 0.07, "io"], [["dos1", 0.5], 0.07], [["dos1", 0.75], 0, "io"],
        [["baja2", 0], 0], [["baja2", 0.25], 0.07, "io"], [["centimetros2", 0.3], 0.07], [["centimetros2", 0.55], 0, "io"],
        [["baja3", 0], 0], [["baja3", 0.6], 0.75, "io"], [["controles", 0.2], 0.75], [["controles", 0.8], 0, "io"]],
      pose: [[0, "cargar"]],
      gesto: [[0, "esfuerzo"], ["observen", "orgullo"], ["y2", "esfuerzo"], ["respira", "serio"], ["baja2", "esfuerzo"], ["centimetros2", "orgullo"],
        ["eso", "sonrisa"], ["es2", "orgullo"], ["consejo", "serio"], ["baja3", "esfuerzo"], ["controles", "sonrisa"]],
      mira: [[0, 0.6, 0], ["eso", 0.9, 0], ["consejo", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4500], [["centimetros2", 0.2], 4500], [["eso", -0.15], LX, "lin"]],
      face: [[0, -1]],
      habla: [[["eso", -0.05], ["es2", -0.25]]],
      pose: [[0, "reposo"], [["eso", 0], "reposo"], [["eso", 0.3], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["eso", "ceja"], ["es2", "wow"], ["corta", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["eso", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    // la barra: cargada a tope en la presentación; vacía al «observen», y luego disco a disco
    { tipo: "barra", quien: "gym", t0: -1, t1: ["observen", -0.01], discos: 6, flex: 0.26 },
    { tipo: "barra", quien: "gym", t0: "observen", t1: ["un", 0], discos: 0, flex: 0.04 },
    { tipo: "barra", quien: "gym", t0: "un", t1: ["otro1", 0], discos: 2, flex: 0.1 },
    { tipo: "barra", quien: "gym", t0: "otro1", t1: ["y2", 0], discos: 4, flex: 0.17 },
    { tipo: "barra", quien: "gym", t0: "y2", t1: ["quita", 0], discos: 6, flex: 0.26 },
    { tipo: "barra", quien: "gym", t0: "quita", t1: 99, discos: 2, flex: 0.1 },
    { tipo: "gotas", quien: "gym", t0: ["y2", 0.2], t1: ["eso", -0.05] },
    { tipo: "icono", x: BX + 330, y: 1560, icono: "ruler", color: "#F59E0B", size: 96, rot: 90, deco: true, t0: "dos2", t1: ["eso", -0.05] },
    { tipo: "pildora", x: W0[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintiseis", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: W0[0], y: 1050, texto: "Nº 26: EL DE LOS 2 CM", icono: "ruler", color: "#EF4444", t0: "veintiseis", t1: ["observen", -0.25], size: 48, w: 800 },
    { tipo: "pildora", x: E[0], y: 1010, texto: "UN DISCO…", icono: "plus-circle", color: "#1D6BFF", t0: "un", t1: ["otro1", -0.05], size: 46, w: 440 },
    { tipo: "pildora", x: E[0], y: 1010, texto: "OTRO DISCO…", icono: "plus-circle", color: "#8B5CF6", t0: "otro1", t1: ["y2", -0.05], size: 46, w: 500 },
    { tipo: "pildora", x: E[0], y: 1010, texto: "…¡Y OTRO MÁS!", icono: "barbell", color: "#EF4444", t0: "y2", t1: ["respira", -0.25], size: 46, w: 560 },
    { tipo: "pildora", x: S[0], y: 1090, texto: "RESPIRA HONDO…", icono: "wind", color: "#0EA5E9", t0: "respira", t1: ["concentra", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: S[0], y: 1090, texto: "SE CONCENTRA…", icono: "target", color: "#8B5CF6", t0: ["concentra", -0.2], t1: ["y3", -0.05], size: 40, w: 520 },
    { tipo: "pildora", x: S[0], y: 1090, texto: "…Y BAJA…", icono: "arrow-down", color: "#6B7280", t0: "y3", t1: ["dos2", -0.05], size: 40, w: 380 },
    { tipo: "pildora", x: S[0], y: 1090, texto: "¡2 CENTÍMETROS!", icono: "ruler", color: "#EF4444", t0: "dos2", t1: ["eso", -0.25], size: 40, w: 560 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¿ESO ES UNA SENTADILLA?»", icono: "question", color: "#DB2777", t0: "eso", t1: ["es2", -0.05], size: 46, w: 900 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "«¡SENTADILLA CORTA!»", icono: "smiley-meh", color: "#EF4444", t0: "es2", t1: ["consejo", 0.1], size: 48, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "quita", icono: "barbell", color: "#EF4444", texto: "QUITA PESO", size: 52 },
      { t: "baja3", icono: "arrow-fat-down", color: "#16A34A", texto: "BAJA CON CONTROL", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_los_2cm" },

  sfx: [
    ["veintiseis", "pop-1", -13, "Nº 26"],
    ...["observen", "respira", "eso"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["un", "disco-metal", -14, "un disco"],
    ["otro1", "disco-metal", -14, "otro disco"],
    ["y2", "disco-metal", -12, "y otro más"],
    [["y2", 0.1], "crujido", -15, "la barra se dobla"],
    ["respira", "whoosh-1", -17, "respira"],
    ["dos2", "boing", -15, "2 cm"],
    ["centimetros2", "campanilla", -16, "¡conseguido!"],
    ["es2", "boing", -15, "¡sentadilla corta!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["quita", "pop-2", -14, "fila"],
    ["baja3", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
