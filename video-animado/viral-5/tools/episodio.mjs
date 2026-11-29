// Vídeo viral 5: «El Armario · capítulo 1: llega la proteína». Microdrama de suplementos que hablan, con
// planos cortos y cortes de reality, confesionario y votación en comentarios (el formato de las series de
// objetos que hablan que más visitas sacan en 2026, con historia y personajes propios).
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.
const G = [5885, 1150, 0.97]; // plano general de la encimera
const C = [5700, 1260, 1.6]; // creatina
const P = [5945, 1320, 1.75]; // pre-entreno
const O = [5480, 1330, 1.8]; // omega 3
const W = [6215, 1240, 1.45]; // Whey
const K = [8300, 1260, 1.6]; // confesionario
// un plano: corte seco al empezar y un acercamiento lento mientras dura
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const tiemblo = (clave, n, cada = 0.22) => Array.from({ length: n }, (_, k) => [[clave, k * cada], k % 2 ? "abiertos" : "arriba"]);

export default {
  numero: 5,
  palabras: {
    armario: ["Armario"], nuevo: ["nuevo"], gusta: ["gusta"], yo1: ["Yo", 1], vivo: ["Vivo"], uno: ["uno"], y2: ["Y", 2],
    hola1: ["Hola", 1], energia: ["energía"], ese: ["Ese"], omega: ["omega"], nadie: ["Nadie"], abierto: ["abierto"],
    y3: ["Y", 3], entonces: ["entonces"], llego: ["llegó"], hola2: ["Hola", 2], whey: ["Whey"], proteina: ["Proteína"],
    chocolate: ["chocolate"], ay: ["Ay"], fuerte: ["fuerte", 1], no: ["No", 2], fio: ["fío"], viene: ["Viene"], sitio: ["sitio"],
    tranquila: ["Tranquila"], batido: ["batido"], y4: ["Y", 4], dias: ["días"], manana: ["Mañana"], flaco: ["flaco"],
    elige: ["elige"], quien: ["quién"], vota: ["Vota"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["armario", "nuevo", "creatina", "preentreno", "omega", "whey", "chocolate", "sitio", "batido", "dias", "flaco", "comentarios"],

  cam: [
    ...plano(0, ["yo1", -0.01], G, true),
    ...plano("yo1", ["y2", -0.01], C),
    ...plano("y2", ["ese", -0.01], P),
    ...plano("ese", ["omega", -0.01], C),
    ...plano("omega", ["y3", -0.01], O),
    ...plano("y3", ["hola2", -0.01], G),
    ...plano("hola2", ["ay", -0.01], W),
    ...plano("ay", ["no", -0.01], P),
    ...plano("no", ["tranquila", -0.01], K),
    ...plano("tranquila", ["y4", -0.01], W),
    ...plano("y4", ["manana", -0.01], C),
    ...plano("manana", ["quien", -0.45], [5958, 1240, 1.1]),
    [["quien", -0.1], 5885, 1139, 0.88, "io3"],
    [["fin", 0.5], 5885, 1138, 0.9, "s"],
  ],
  sacudidas: [["llego", 0.32, 12], ["dias", 0.1, 6]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "confesionario", x: 8300, t0: -1 },
    { tipo: "foco", x: 6215, y: 1500, t0: "nuevo", t1: ["yo1", -0.05] },
    { tipo: "foco", x: 6215, y: 1500, t0: "llego", t1: ["hola2", 0.3] },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, lineas: [],
      diseno: { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" },
      telas: [[0, 1]], polvo: [[0, 0.35]],
      emo: [[0, "triste"], ["omega", "alegre"], ["nadie", "triste"], ["llego", "sorpresa"], [["llego", 0.8], "triste"]],
      brazos: [[0, "triste"], ["omega", "saludo"], [["nadie", 0.6], "triste"]],
      saluda: [[["omega", 0.2], ["nadie", 0.6]]],
      mira: [[0, 0, 0.4], ["llego", 1, -0.2], ["ay", 0, 0.4]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 10, 11, 12],
      saltos: ["dias"],
      emo: [[0, "alegre"], ["gusta", "enfadada"], ["yo1", "alegre"], ["ese", "seria"], ["entonces", "sorpresa"], ["hola2", "seria"], ["tranquila", "aburrida"], ["y4", "enfadada"], ["manana", "seria"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["gusta", "jarras"], ["yo1", "abajo"], ["uno", "dedo"], ["ese", "izq"], ["y3", "abajo"], ["hola2", "jarras"], ["y4", "abiertos"], ["dias", "arriba"], ["manana", "jarras"], ["quien", "saludo"]],
      saluda: [[["quien", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["ese", -1, 0], ["y3", 1, -0.1], ["hola2", 1, -0.2], ["y4", 0, 0.2], ["manana", 1, -0.1], ["quien", 0, 0.2]],
      temblor: [[0, 0], ["y4", 0], [["y4", 0.1], 0.5], [["manana", 0], 0.5], [["manana", 0.2], 0]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3, 7],
      diseno: { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" },
      saltos: ["hola1", "energia", "ay", "fuerte", ["llego", 0.6]],
      emo: [[0, "feliz"], ["ese", "alegre"], ["llego", "sorpresa"], ["ay", "feliz"], ["no", "alegre"]],
      brazos: [[0, "abiertos"], ...tiemblo("y2", 8), ["ese", "abiertos"], ["llego", "arriba"], ...tiemblo("ay", 6), ["no", "abiertos"]],
      mira: [[0, 0.3, 0.2], ["ese", -1, 0], ["llego", 1, -0.3], ["ay", 0, 0.2], ["tranquila", 1, -0.2], ["y4", -1, -0.1]],
      temblor: [[0, 0.35]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [6, 9], gafas: true,
      diseno: { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" },
      yk: [[0, -900], [["llego", -0.02], -900], [["llego", 0.3], 1500, "i"]],
      saltos: [["llego", 0.3], "chocolate"],
      emo: [[0, "alegre"], ["hola2", "feliz"], ["no", "seria"], ["tranquila", "alegre"], ["y4", "sorpresa"], ["manana", "alegre"]],
      brazos: [[0, "posa"], ["hola2", "saludo"], ["chocolate", "posa"], ["ay", "abajo"], ["batido", "dedo"], ["y4", "abiertos"], ["manana", "jarras"]],
      saluda: [[["hola2", 0.1], ["proteina", 0]]],
      mira: [[0, 0, 0.2], ["y4", -1, 0], ["quien", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 8300, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [8],
      emo: [[0, "enfadada"], ["viene", "seria"], ["sitio", "enfadada"]],
      brazos: [[0, "jarras"], ["viene", "abiertos"], ["sitio", "jarras"]],
      mira: [[0, 0, 0.2]],
    },
    { tipo: "pildora", x: 5885, y: 800, texto: "EL ARMARIO", icono: "television", color: "#EF4444", t0: -1, t1: ["yo1", -0.05], size: 64 },
    { tipo: "pildora", x: 5885, y: 945, texto: "CAPÍTULO 1", icono: "video-camera", color: "#1D6BFF", t0: -1, t1: ["yo1", -0.05], size: 44 },
    { tipo: "icono", x: 6215, y: 1330, icono: "question", color: "#FFFFFF", size: 230, t0: "nuevo", t1: ["yo1", -0.05], late: true },
    { tipo: "pildora", x: 5700, y: 1110, texto: "LA VETERANA", icono: "crown", color: "#F2C230", t0: "yo1", t1: ["y2", -0.05], size: 40 },
    { tipo: "pildora", x: 5945, y: 1180, texto: "EL HIPERACTIVO", icono: "lightning", color: "#F59E0B", t0: "y2", t1: ["ese", -0.05], size: 38 },
    { tipo: "pildora", x: 5480, y: 1205, texto: "SIN ABRIR", icono: "prohibit", color: "#EF4444", t0: "nadie", t1: ["y3", -0.05], size: 40 },
    { tipo: "pildora", x: 6215, y: 1020, texto: "EL NUEVO", icono: "sparkle", color: "#F2C230", t0: "hola2", t1: ["ay", -0.05], size: 44 },
    { tipo: "pildora", x: 5958, y: 1060, texto: "¿QUIÉN GANARÁ?", icono: "lightning", color: "#EF4444", t0: "manana", t1: ["quien", -0.3], size: 44 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comentarios", x: 5885, y: 800, titulo: "¿A QUIÉN SE TOMA?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡a la creatina!" },

  sfx: [
    ["armario", "pop-1", -13, "título"],
    ["nuevo", "golpe-climax", -14, "foco vacío", 1.4],
    ["gusta", "boing", -16, "no a todos"],
    ...["yo1", "y2", "ese", "omega", "y3", "hola2", "ay", "tranquila", "y4", "manana"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["no", "click-2", -11, "confesionario"],
    ["hola1", "pop-3", -14, "¡hola!"],
    ["energia", "boing", -15, "salto"],
    ["nadie", "pop-2", -14, "sin abrir"],
    ["llego", "whoosh-1", -10, "cae del cielo"],
    [["llego", 0.3], "golpe-madera", -9, "aterriza"],
    [["llego", 0.3], "golpe-climax", -12, "llega Whey", 1.6],
    ["hola2", "pop-1", -14, "el nuevo"],
    ["fuerte", "boing", -15, "qué fuerte"],
    ["dias", "punch", -13, "todos los días"],
    ["manana", "pop-1", -12, "¿quién ganará?"],
    [["quien", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "VOTAR"],
  ],
};
