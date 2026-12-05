// Vídeo viral 115: «La creatina responde: ¿En polvo o en cápsulas?» (la pregunta que ponía de ejemplo la llamada del
// 110). Lo que cuenta no es la forma, son los gramos. En polvo: un cacito, lo mezclas y listo. En cápsulas: cómodas
// para llevar, pero mira cuántas hacen falta para llegar a tres gramos. Tres gramos al día: más rendimiento en esfuerzos
// cortos e intensos (la única declaración de salud, la autorizada en la UE). Sin más promesas.
const BX = 5820; // el bote, en la encimera
const C1 = [6120, 1170, 1.12]; // el comentario
const CT1 = [6050, 1100, 0.95]; // no es la forma, son los gramos
const CP = [6120, 1170, 1.05]; // en polvo: Laura con el cacito y el batido
const CC = [5950, 1200, 1.0]; // en cápsulas
const CT = [6050, 1060, 0.95]; // la tarjeta
// las cápsulas que van saliendo, una por palabra, en fila por encima del bote
const CAPS = ["cuantas", "hacen", "falta", "para2", "llegar", "tres1"];

export default {
  numero: 115,
  palabras: {
    te: ["Te"], lo2: ["Lo", 2], no: ["no"], forma: ["forma"], son: ["son"], gramos: ["gramos", 1], en3: ["En", 3], cacito: ["cacito"], mezclas: ["mezclas"],
    listo: ["listo"], en4: ["En", 4], comodas: ["cómodas"], pero: ["pero"], mira: ["mira"], cuantas: ["cuántas"], hacen: ["hacen"], falta: ["falta"],
    para2: ["para", 2], llegar: ["llegar"], tres1: ["tres", 1], tres2: ["Tres", 2], mas: ["más"], rendimiento: ["rendimiento"], otra: ["Otra"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["polvo", "capsulas", "explico", "cuenta", "forma", "gramos", "cacito", "mezclas", "listo", "comodas", "llevar", "mira", "cuantas",
    "falta", "tres", "dia", "rendimiento", "esfuerzos", "cortos", "intensos", "duda", "comenta"],

  cam: [
    [0, C1[0], C1[1], C1[2]],
    [["lo2", -0.02], C1[0] + 2, C1[1] - 4, C1[2] * 1.035, "s"],
    [["lo2", 0], CT1[0], CT1[1] + 160, 1.0, "step"],
    [["lo2", 0.35], CT1[0], CT1[1], CT1[2], "io3"],
    [["en3", -0.02], CT1[0], CT1[1] - 2, CT1[2] * 1.02, "s"],
    [["en3", 0], CP[0], CP[1], CP[2], "step"],
    [["en4", -0.02], CP[0], CP[1] - 4, CP[2] * 1.03, "s"],
    [["en4", 0], CC[0], CC[1], CC[2], "step"],
    [["tres2", -0.02], CC[0], CC[1] - 4, CC[2] * 1.04, "s"],
    [["tres2", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["tres2", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 6200]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["cacito", 0], "reposo"], [["cacito", 0.2], "explica", "back"], [["mezclas", -0.02], "explica"], ["mezclas", "batido", "step"],
        [["en4", -0.01], "batido"], ["en4", "reposo", "step"], [["comodas", 0], "reposo"], [["comodas", 0.2], "bolsa", "io"], [["cuantas", -0.05], "bolsa"],
        [["cuantas", 0.15], "reposo", "io"], [["tres2", 0], "reposo"], [["tres2", 0.2], "batido", "back"], [["otra", -0.02], "batido"], [["otra", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["lo2", "neutro"], ["cacito", "sonrisa"], ["listo", "orgullo"], ["comodas", "sonrisa"], ["cuantas", "ceja"], ["rendimiento", "orgullo"],
        ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["lo2", 0.4, -0.5], ["cacito", 0.6, 0.2], ["en4", 0.4, 0], ["cuantas", 0.4, -0.6], ["tres2", 0.4, -0.3], ["otra", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["gramos", "rendimiento"],
      emo: [[0, "sorpresa"], ["te", "alegre"], ["no", "seria"], ["son", "feliz"], ["en3", "alegre"], ["listo", "feliz"], ["en4", "alegre"], ["pero", "seria"],
        ["tres2", "seria"], ["rendimiento", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["te", "dedo"], ["no", "abiertos"], ["son", "dedo"], ["en3", "senala"], ["listo", "arriba"], ["en4", "jarras"], ["pero", "dedo"],
        ["cuantas", "posa"], ["tres2", "dedo"], ["rendimiento", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["te", 0.4, 0], ["lo2", 0.4, -0.8], ["en3", 1, 0], ["en4", 0.4, -0.6], ["tres2", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["lo2", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿En polvo o", "en cápsulas?"], size: 54, w: 760 },
    { tipo: "pildora", x: CT1[0], y: 760, texto: "NO ES LA FORMA…", icono: "shapes", color: "#6B7280", t0: "no", t1: ["en3", 0.1], size: 50, w: 640 },
    { tipo: "pildora", x: CT1[0], y: 910, texto: "…SON LOS GRAMOS", icono: "scales", color: "#1D6BFF", t0: "son", t1: ["en3", 0.1], size: 50, w: 660 },
    { tipo: "cacitos", quien: "laura", t0: "cacito", t1: ["mezclas", 0], n: 1, color: "#FFFFFF", dy: -110 },
    { tipo: "prop", que: "batido", quien: "laura", t0: "mezclas", t1: ["en4", -0.01] },
    { tipo: "brillos", quien: "laura", t0: "listo", t1: ["en4", -0.05] },
    { tipo: "pildora", x: CP[0], y: 870, texto: "EN POLVO", icono: "flask", color: "#8B5CF6", t0: "en3", t1: ["en4", -0.05], size: 46, w: 440 },
    { tipo: "pildora", x: CP[0], y: 1010, texto: "1 CACITO, MEZCLAS… ¡Y LISTO!", icono: "check-circle", color: "#16A34A", t0: "cacito", t1: ["en4", -0.05], size: 44, w: 860 },
    { tipo: "pildora", x: CC[0], y: 830, texto: "EN CÁPSULAS", icono: "pill", color: "#1D6BFF", t0: "en4", t1: ["cuantas", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: CC[0], y: 970, texto: "CÓMODAS PARA LLEVAR", icono: "backpack", color: "#16A34A", t0: "comodas", t1: ["cuantas", -0.05], size: 50, w: 800 },
    { tipo: "pildora", x: CC[0], y: 830, texto: "¿CUÁNTAS HACEN FALTA…", icono: "list-numbers", color: "#F59E0B", t0: "cuantas", t1: ["tres2", -0.05], size: 50, w: 860 },
    { tipo: "pildora", x: CC[0], y: 970, texto: "…PARA LLEGAR A 3 g?", icono: "scales", color: "#F59E0B", t0: "tres1", t1: ["tres2", -0.05], size: 50, w: 760 },
    { tipo: "prop", que: "bolsa", quien: "laura", t0: "comodas", t1: ["cuantas", 0.1] },
    ...CAPS.map((k, j) => ({ tipo: "icono", x: 5530 + j * 116, y: 1085, icono: "pill", color: j % 2 ? "#1D6BFF" : "#8B5CF6", size: 112, rot: 35, deco: true, t0: k, t1: ["tres2", -0.05] })),
    { tipo: "prop", que: "batido", quien: "laura", t0: ["tres2", 0.2], t1: ["otra", 0.2] },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "tres2", hasta: "otra", cierra: ["otra", -0.3], titulo: "RECUERDA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "calendar-check", color: "#16A34A", texto: "3 g AL DÍA", size: 54 },
      { t: "mas", icono: "lightning", color: "#F59E0B", texto: ["MÁS RENDIMIENTO EN", "ESFUERZOS CORTOS E INTENSOS"], size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿con agua o con leche?" },

  sfx: [
    ["te", "pop-1", -15, "te lo explico"],
    ...["lo2", "en3", "en4", "tres2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["no", "pop-2", -14, "no es la forma"],
    ["son", "campanilla", -15, "son los gramos"],
    ["cacito", "pop-1", -14, "el cacito"],
    ["mezclas", "pop-3", -15, "lo mezclas"],
    ["listo", "campanilla", -15, "y listo"],
    ["comodas", "pop-2", -14, "cómodas"],
    ...CAPS.map((k) => [k, "pop-1", -17, "cápsula"]),
    [["tres2", 0.05], "pop-1", -12, "tarjeta"],
    ["mas", "campanilla", -15, "rendimiento"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
