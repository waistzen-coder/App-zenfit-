// Vídeo viral 14: «El Armario · capítulo 3: el omega 3 habla por fin».
// Anteriormente…, el pre-entreno sin dormir, el omega 3 habla por primera vez (llevaba un año sin abrir, con
// telarañas) y el flaco por fin lo coge: el omega 3 salta a su mano. Cierra con «¿qué suplemento tienes
// olvidado? Comenta». Sin declaraciones de salud.
const G = [5885, 1150, 0.97];
const P = [5945, 1320, 1.75];
const O = [5480, 1330, 1.8];
const W = [6215, 1240, 1.45];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const BOTE = { omega: 2, creatina: 3, pre: 4, whey: 5 };

export default {
  numero: 14,
  palabras: {
    anteriormente: ["Anteriormente"], nadie: ["nadie"], yo: ["Yo"], dormido: ["dormido"], bien: ["bien"], pero: ["Pero"],
    hablar: ["hablar"], hola: ["Hola"], omega1: ["omega", 1], tu1: ["Tú", 1], llevo: ["Llevo"], pasado: ["pasado"], sin: ["Sin"],
    telaranas: ["telarañas"], y1: ["Y", 1], flaco: ["flaco"], y2: ["Y", 2], coge: ["coge"], omega2: ["omega", 2],
    por1: ["Por", 2], por2: ["Por", 3], y3: ["Y", 3], olvidado: ["olvidado"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "dormir", "dormido", "hablar", "omega", "hablas", "telaranas", "flaco", "fin", "olvidado", "comenta"],

  cam: [
    ...plano(0, ["yo", -0.01], G, true),
    ...plano("yo", ["pero", -0.01], P),
    [["pero", 0], 5885, 1150, 0.97, "step"],
    [["hola", -0.01], 5600, 1250, 1.35, "io"],
    ...plano("hola", ["tu1", -0.01], O),
    ...plano("tu1", ["llevo", -0.01], W),
    ...plano("llevo", ["y1", -0.01], O),
    ...plano("y1", ["y2", -0.01], [6260, 1220, 1.15]),
    ...plano("y2", ["por1", -0.01], [6010, 1200, 0.78]),
    ...plano("por1", ["y3", -0.45], [6400, 1250, 1.45]),
    [["y3", -0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["por1", 0.05, 10], ["tu1", 0.05, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6900], [["y1", 0], 6900], [["y1", 0.7], 6560, "o"]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["coge", -0.1], "reposo"], [["coge", 0.15], "senala", "back"], [["omega2", 0.3], "senala"], [["omega2", 0.55], "batido", "io"]],
      gesto: [[0, "neutro"], ["coge", "sonrisa"], ["omega2", "wow"], ["por1", "sonrisa"]],
      mira: [[0, 0.8, 0], ["coge", 0.9, 0.2], ["por1", 0.4, -0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, lineas: [4, 6, 9],
      diseno: { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" },
      xk: [[0, 5480], [["omega2", 0], 5480], [["omega2", 0.6], 6470, "io"]],
      yk: [[0, 1500], [["omega2", 0], 1500], [["omega2", 0.3], 1150, "o"], [["omega2", 0.6], 1360, "i"]],
      telas: [[0, 1], [["omega2", 0.6], 1], [["omega2", 0.9], 0, "o"]], polvo: [[0, 0.35], [["omega2", 0.6], 0.35], [["omega2", 0.9], 0, "o"]],
      saltos: [["por1", 0], ["por2", 0]],
      emo: [[0, "aburrida"], ["hola", "triste"], ["tu1", "sorpresa"], ["llevo", "triste"], ["coge", "sorpresa"], ["por1", "feliz"]],
      brazos: [[0, "triste"], ["hola", "saludo"], [["hola", 0.8], "triste"], ["omega2", "arriba"], ["por1", "arriba"]],
      saluda: [[["hola", 0.1], ["hola", 0.8]]],
      mira: [[0, 0, 0.4], ["hola", 0, 0.2], ["tu1", 1, -0.1], ["llevo", 0, 0.3], ["coge", 1, -0.2], ["por1", 0, 0.1]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 3, 7, 8, 10],
      emo: [[0, "aburrida"], ["pero", "seria"], ["hola", "sorpresa"], ["llevo", "triste"], ["y1", "seria"], ["coge", "sorpresa"], ["por1", "feliz"], ["y3", "alegre"]],
      brazos: [[0, "triste"], ["pero", "abajo"], ["hola", "abiertos"], ["llevo", "abajo"], ["por1", "arriba"], ["y3", "saludo"]],
      saluda: [[["y3", 0.2], "fin"]],
      mira: [[0, 0, 0.3], ["hola", -1, 0], ["y1", 1, -0.1], ["omega2", 1, -0.4], ["y3", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [2],
      diseno: { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" },
      saltos: ["yo", "bien", "por1"],
      emo: [[0, "sorpresa"], ["yo", "feliz"], ["hola", "sorpresa"], ["por1", "feliz"]],
      brazos: [[0, "abiertos"], ["yo", "arriba"], ["pero", "abiertos"], ["por1", "arriba"]],
      mira: [[0, 0.3, 0.2], ["hola", -1, 0], ["omega2", 1, -0.4]],
      temblor: [[0, 1], [["pero", 0], 1], [["pero", 0.3], 0.35]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [5], gafas: true,
      diseno: { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" },
      saltos: ["tu1", "por1"],
      emo: [[0, "aburrida"], ["pero", "seria"], ["tu1", "sorpresa"], ["llevo", "triste"], ["por1", "feliz"]],
      brazos: [[0, "triste"], ["pero", "abajo"], ["tu1", "abiertos"], ["llevo", "abajo"], ["por1", "arriba"]],
      mira: [[0, -1, 0.2], ["omega2", 1, -0.3]],
    },
    { tipo: "pildora", x: 5885, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["yo", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5945, y: 1180, texto: "0 H DE SUEÑO", icono: "moon", color: "#6D5BD0", t0: "dormido", t1: ["pero", -0.05], size: 40 },
    { tipo: "pildora", x: 5480, y: 1205, texto: "EL OLVIDADO", icono: "eyes", color: "#F59E0B", t0: "hola", t1: ["tu1", -0.05], size: 40 },
    { tipo: "pildora", x: 5480, y: 1205, texto: "SIN ABRIR", icono: "prohibit", color: "#EF4444", t0: "sin", t1: ["y1", -0.05], size: 40 },
    { tipo: "corazones", bote: BOTE.omega, dy: -160, icono: "sparkle", color: "#F2C230", t0: "por1", t1: ["y3", 0] },
  ],
  cta: { t: ["y3", -0.05], siguenos: "comenta", x: 6000, y: 800, titulo: "¿QUÉ TIENES OLVIDADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "mi multivitamínico" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["yo", "pero", "hola", "tu1", "llevo", "y1", "y2", "por1"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["dormido", "pop-2", -14, "0 h de sueño"],
    ["bien", "boing", -15, "¡qué bien!"],
    ["hola", "pop-1", -13, "habla el omega"],
    ["tu1", "boing", -14, "¿tú hablas?"],
    ["sin", "pop-3", -14, "sin abrir"],
    ["flaco", "whoosh-2", -14, "llega el flaco"],
    ["omega2", "whoosh-1", -11, "salta a la mano"],
    [["omega2", 0.6], "golpe-madera", -12, "en la mano"],
    ["por1", "golpe-climax", -13, "¡por fin!", 1.4],
    [["por1", 0.05], "choque-manos", -13, "aplausos"],
    [["y3", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
