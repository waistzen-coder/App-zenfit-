// Vídeo viral 90: «La creatina responde: ¿Es apta para veganos?» (lo pidió la llamada del vídeo 85).
// El monohidrato suele fabricarse sin nada de origen animal; eso sí, ojo con las cápsulas, que algunas llevan
// gelatina. Truco: mira la etiqueta y busca el sello vegano. Y recuerda: no sustituye una dieta variada.
// Sin promesas de salud. Prop nuevo: «capsulas» (bote de cápsulas y tres sueltas en la encimera).
const CAP = 6150; // las cápsulas
const CC = 6110; // la cámara del plano de las cápsulas

export default {
  numero: 90,
  palabras: {
    buena: ["Buena"], monohidrato: ["monohidrato"], sin: ["sin"], eso: ["Eso"], ojo: ["ojo"], capsulas: ["cápsulas"], gelatina: ["gelatina"],
    truco: ["Truco"], mira: ["mira"], etiqueta: ["etiqueta"], sello: ["sello"], vegano: ["vegano"], y2: ["Y", 2], recuerda: ["recuerda"], no: ["no"],
    dieta: ["dieta"], variada: ["variada"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["apta", "veganos", "monohidrato", "origen", "animal", "ojo", "capsulas", "gelatina", "truco", "etiqueta", "sello", "vegano", "recuerda", "sustituyo", "dieta", "variada", "comenta"],

  cam: [
    [0, 6050, 1170, 1.15],
    [["monohidrato", -0.02], 6052, 1166, 1.19, "s"],
    [["monohidrato", 0], 5860, 1290, 1.3, "step"],
    [["eso", -0.02], 5860, 1286, 1.34, "s"],
    [["eso", 0], CC, 1330, 1.35, "step"],
    [["truco", -0.15], CC, 1326, 1.39, "s"],
    [["truco", 0.35], 6050, 1060, 0.95, "io3"],
    [["y2", -0.02], 6050, 1058, 0.955, "s"],
    [["y2", 0], 6050, 1250, 1.0, "step"],
    [["otra", -0.3], 6050, 1246, 1.03, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6360]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["truco", 0], "reposo"], [["truco", 0.2], "explica", "back"], [["y2", -0.02], "explica"], [["y2", 0], "reposo"],
        [["otra", 0], "reposo"], [["otra", 0.2], "dedo", "back"]],
      gesto: [[0, "ceja"], ["buena", "sonrisa"], ["sin", "wow"], ["eso", "ceja"], ["gelatina", "wow"], ["truco", "sonrisa"], ["vegano", "orgullo"],
        ["recuerda", "neutro"], ["dieta", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["eso", 0.4, 0.6], ["truco", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["sin", "vegano"],
      emo: [[0, "sorpresa"], ["buena", "alegre"], ["sin", "feliz"], ["eso", "seria"], ["gelatina", "sorpresa"], ["truco", "alegre"], ["vegano", "feliz"],
        ["recuerda", "seria"], ["dieta", "alegre"]],
      brazos: [[0, "jarras"], ["buena", "abiertos"], ["monohidrato", "posa"], ["sin", "arriba"], ["eso", "dedo"], ["capsulas", "senala"], ["truco", "dedo"],
        ["etiqueta", "posa"], ["vegano", "arriba"], ["recuerda", "dedo"], ["dieta", "abiertos"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["eso", 1, 0.5], ["truco", 0, 0.2]],
    },
    { tipo: "prop", que: "capsulas", x: CAP, y: 1500, s: 1, t0: -1 },
    { tipo: "brillos", bote: 1, t0: "vegano", t1: "y2" },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["monohidrato", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Es apta", "para veganos?"], size: 56, w: 680 },
    { tipo: "pildora", x: 5860, y: 1030, texto: "MONOHIDRATO", icono: "flask", color: "#3D7BD9", t0: "monohidrato", t1: ["sin", -0.05], size: 48, w: 520 },
    { tipo: "pildora", x: 5860, y: 1030, texto: "SIN ORIGEN ANIMAL", icono: "leaf", color: "#16A34A", t0: "sin", t1: ["eso", -0.05], size: 44, w: 640 },
    { tipo: "pildora", x: CC, y: 1080, texto: "¡OJO CON LAS CÁPSULAS!", icono: "warning", color: "#F59E0B", t0: "ojo", t1: ["gelatina", -0.05], size: 38, w: 660 },
    { tipo: "pildora", x: CC, y: 1080, texto: "ALGUNAS: GELATINA", icono: "pill", color: "#EF4444", t0: "gelatina", t1: ["truco", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: 6050, y: 1030, texto: "COME VARIADO", icono: "bowl-food", color: "#16A34A", t0: "no", t1: ["otra", -0.05], size: 52, w: 560 },
    { tipo: "icono", x: 5960, y: 1270, icono: "orange-slice", color: "#F59E0B", size: 80, deco: true, t0: "dieta", t1: ["otra", -0.05] },
    { tipo: "icono", x: 6060, y: 1240, icono: "egg", color: "#E9D8A6", size: 80, deco: true, t0: "dieta", t1: ["otra", -0.05] },
    { tipo: "icono", x: 6170, y: 1270, icono: "grains", color: "#D9A441", size: 80, deco: true, t0: "variada", t1: ["otra", -0.05] },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "truco", hasta: "y2", cierra: ["y2", -0.3], titulo: "TRUCO", iconoTitulo: "lightbulb",
    filas: [
      { t: "mira", icono: "tag", color: "#3D7BD9", texto: "MIRA LA ETIQUETA", size: 52 },
      { t: "sello", icono: "seal-check", color: "#16A34A", texto: "BUSCA EL SELLO VEGANO", size: 48 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿por qué se me apelmaza?" },

  sfx: [
    ["monohidrato", "whoosh-3", -17, "corte"],
    ["sin", "pop-3", -14, "sin origen animal"],
    ["eso", "whoosh-3", -17, "corte"],
    ["ojo", "pop-2", -14, "ojo con las cápsulas"],
    ["gelatina", "boing", -15, "gelatina"],
    [["truco", 0.1], "pop-1", -11, "tarjeta"],
    ["mira", "pop-2", -14, "fila etiqueta"],
    ["sello", "pop-2", -14, "fila sello"],
    ["vegano", "campanilla", -15, "sello vegano"],
    ["y2", "whoosh-3", -18, "corte"],
    ["no", "pop-3", -14, "dieta variada"],
    ["dieta", "pop-2", -16, "comida"],
    ["variada", "pop-2", -17, "comida"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
