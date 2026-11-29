// Vídeo viral 4: «La creatina responde: ¿daña los riñones?». Formato de responder a un comentario.
// Datos: la creatina se convierte en creatinina, que puede subir un poco en un análisis sin que haya
// daño; los ensayos en adultos sanos no ven daño renal (filtrado sin cambios). Con enfermedad renal,
// consultar antes. Metaanálisis de 2019 y de 2025; revisión narrativa de 2023 (Nutrients).
export default {
  numero: 4,
  palabras: {
    que1: ["Que"], rinones: ["riñones"], ver: ["ver"], la: ["La"], creatinina: ["creatinina"], analisis1: ["análisis", 1],
    alta: ["alta"], asustarte: ["asustarte"], pero: ["Pero"], estudios: ["estudios"], sana: ["sana"], eso: ["Eso"],
    avisa: ["avisa"], medico: ["médico"], y2: ["Y", 2], preguntale: ["pregúntale"], otra: ["Otra"],
    comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["rinones", "creatinina", "analisis", "asustarte", "sana", "medico", "preguntale", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["la", -0.15], 6022, 1168, 1.27, "s"],
    [["la", 0.35], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1040, 0.91, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["asustarte", 0.1, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "telefono"], [["asustarte", -0.1], "telefono"], [["asustarte", 0.15], "miedo", "back"], [["sana", -0.1], "miedo"], [["sana", 0.2], "reposo", "io"], [["avisa", -0.1], "reposo"], [["avisa", 0.2], "dedo", "back"], [["otra", -0.1], "dedo"], [["otra", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["alta", "ceja"], ["asustarte", "miedo"], ["sana", "sonrisa"], ["avisa", "serio"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.6], ["asustarte", 0.3, 0], ["sana", 0.8, 0.2], ["otra", 0.3, 0.1]],
      temblor: [[0, 0], [["asustarte", 0], 0], [["asustarte", 0.1], 0.7], [["sana", 0], 0.7], [["sana", 0.2], 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["sana"],
      emo: [[0, "sorpresa"], ["ver", "seria"], ["asustarte", "sorpresa"], ["sana", "feliz"], ["eso", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["la", "dedo"], ["asustarte", "abiertos"], ["sana", "arriba"], ["eso", "dedo"], ["y2", "senala"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["asustarte", 1, -0.2], ["sana", 0, 0.2], ["y2", 1, -0.2], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["la", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La creatina daña", "los riñones?"], size: 54, w: 660 },
    { tipo: "prop", que: "movil", quien: "flaco", t0: -1, t1: ["asustarte", 0.05] },
    { tipo: "pildora", quien: "flaco", dx: 0, dy: -200, texto: "CREATININA ALTA", icono: "warning", color: "#EF4444", t0: "alta", t1: ["sana", -0.1], size: 46 },
    { tipo: "gotas", quien: "flaco", t0: "asustarte", t1: ["sana", 0] },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "la", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE DICEN LOS ESTUDIOS", iconoTitulo: "magnifying-glass",
    filas: [
      { t: "creatinina", icono: "flask", color: "#1D6BFF", texto: "CREATINA → CREATININA", size: 54 },
      { t: "analisis1", icono: "warning", color: "#F59E0B", texto: "EL ANÁLISIS SUBE UN POCO", size: 52 },
      { t: "sana", icono: "shield-check", color: "#22C55E", texto: "GENTE SANA: RIÑÓN SIN DAÑO", size: 52 },
      { t: "avisa", icono: "stethoscope", color: "#1D6BFF", texto: "AVISA A TU MÉDICO", size: 54 },
      { t: "preguntale", icono: "first-aid", color: "#EF4444", texto: ["¿YA TIENES ALGO DE RIÑÓN?", "PREGUNTA ANTES DE TOMARLA"], size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si tomo café?" },

  sfx: [
    [["ver", 0], "pop-3", -15, "a ver"],
    ["la", "pop-1", -11, "tarjeta de los estudios"],
    ["creatinina", "pop-2", -14, "fila creatinina"],
    ["analisis1", "pop-3", -14, "fila análisis"],
    ["alta", "pop-2", -13, "creatinina alta"],
    ["asustarte", "boing", -14, "susto"],
    ["sana", "pop-1", -12, "fila gente sana"],
    [["sana", 0.1], "choque-manos", -14, "¡bien!"],
    ["avisa", "pop-3", -14, "fila médico"],
    ["preguntale", "pop-2", -14, "fila riñón"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
