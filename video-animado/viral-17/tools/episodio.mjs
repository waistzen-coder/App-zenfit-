// Vídeo viral 17: «El Armario · capítulo 4: llega el multivitamínico».
// El omega 3 ya está abierto; llega el multivitamínico («de la A a la zinc»), que avisa de que no sustituye una
// dieta variada (la advertencia obligatoria de los complementos alimenticios). Gancho: el flaco se va de
// vacaciones… ¿a quién se lleva en la maleta?
const G = [5985, 1170, 0.8];
const P = [5945, 1320, 1.75];
const O = [5480, 1330, 1.8];
const W = [6215, 1240, 1.45];
const M = [6470, 1300, 1.6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };

export default {
  numero: 17,
  palabras: {
    anteriormente: ["Anteriormente"], porfin: ["fin"], y1: ["Y", 1], abrieron: ["abrieron"], pero1: ["Pero", 1], alguien: ["alguien"],
    todo: ["todo"], hola: ["Hola"], multi: ["multivitamínico"], zinc: ["zinc"], y2: ["Y", 2], sirve: ["sirve"], para2: ["Para", 2],
    comida: ["comida"], pero2: ["Pero", 2], variada: ["variada"], ql: ["Qué", 2], lo: ["Lo"], nadie: ["nadie"], flaco: ["flaco"],
    vacaciones: ["vacaciones"], quien: ["quién"], maleta: ["maleta"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["armario", "abrieron", "todo", "multivitaminico", "zinc", "sirve", "comida", "variada", "listo", "vacaciones", "maleta", "comentarios"],

  cam: [
    ...plano(0, ["y1", -0.01], G, true),
    ...plano("y1", ["pero1", -0.01], O),
    ...plano("pero1", ["hola", -0.01], G),
    ...plano("hola", ["y2", -0.01], M),
    ...plano("y2", ["para2", -0.01], W),
    ...plano("para2", ["ql", -0.01], M),
    ...plano("ql", ["lo", -0.01], P),
    ...plano("lo", ["quien", -0.45], [6400, 1220, 1.15]),
    [["quien", -0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["alguien", 0.35, 10]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 7400], [["nadie", 0], 7400], [["flaco", 0], 6700, "o"]],
      face: [[0, -1]],
      pose: [[0, "bolsa"]],
      gesto: [[0, "sonrisa"], ["vacaciones", "orgullo"]],
      mira: [[0, 0.8, 0], ["vacaciones", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    { tipo: "foco", x: 6470, y: 1500, ancho: 200, t0: "alguien", t1: ["hola", 0.3] },
    {
      tipo: "botevivo", x: 5480, y: 1500, s: 0.55, alto: 70, t0: -1, lineas: [2], diseno: OMEGA,
      saltos: ["abrieron"],
      emo: [[0, "alegre"], ["abrieron", "feliz"], ["pero1", "alegre"], ["alguien", "sorpresa"], ["hola", "alegre"]],
      brazos: [[0, "abajo"], ["y1", "arriba"], ["pero1", "abajo"]],
      mira: [[0, 0, 0.2], ["alguien", 1, -0.3]],
    },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 3, 8, 9],
      emo: [[0, "alegre"], ["alguien", "sorpresa"], ["hola", "seria"], ["ql", "aburrida"], ["lo", "seria"], ["vacaciones", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["alguien", "abiertos"], ["hola", "jarras"], ["vacaciones", "abiertos"], ["quien", "saludo"]],
      saluda: [[["quien", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["alguien", 1, -0.2], ["vacaciones", 1, -0.1], ["quien", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [7], diseno: PRE,
      saltos: ["ql", ["ql", 0.5]],
      emo: [[0, "feliz"], ["alguien", "sorpresa"], ["ql", "feliz"]],
      brazos: [[0, "abiertos"], ["ql", "arriba"]],
      mira: [[0, 0.3, 0.2], ["alguien", 1, -0.3], ["ql", 0, 0.2]],
      temblor: [[0, 0.35]],
    },
    {
      tipo: "botevivo", x: 6215, y: 1500, s: 1, alto: 110, t0: -1, lineas: [5], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["alguien", "sorpresa"], ["y2", "seria"], ["para2", "aburrida"]],
      brazos: [[0, "abajo"], ["y2", "jarras"]],
      mira: [[0, -1, 0], ["alguien", 1, -0.2], ["y2", 1, 0]],
    },
    {
      tipo: "botevivo", x: 6470, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [4, 6], diseno: MULTI,
      yk: [[0, -900], [["alguien", 0], -900], [["alguien", 0.3], 1500, "i"]],
      saltos: [["alguien", 0.3], "zinc"],
      emo: [[0, "alegre"], ["hola", "feliz"], ["pero2", "seria"], ["ql", "feliz"]],
      brazos: [[0, "posa"], ["hola", "saludo"], ["zinc", "posa"], ["para2", "dedo"], ["ql", "abajo"]],
      saluda: [[["hola", 0.1], ["multi", 0.5]]],
      mira: [[0, 0, 0.2], ["y2", -1, 0], ["para2", -1, -0.1], ["pero2", 0, 0.2]],
    },
    { tipo: "prop", que: "maleta", quien: "flaco", t0: -1 },
    { tipo: "pildora", x: 5985, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["y1", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 5480, y: 1140, texto: "¡ABIERTO!", icono: "check-circle", color: "#22C55E", t0: "abrieron", t1: ["pero1", -0.05], size: 42 },
    { tipo: "pildora", x: 6470, y: 1140, texto: "EL SABELOTODO", icono: "crown", color: "#F2C230", t0: "multi", t1: ["y2", -0.05], size: 40 },
    { tipo: "pildora", x: 6400, y: 1000, texto: "VACACIONES", icono: "sun", color: "#F59E0B", t0: "vacaciones", t1: ["quien", -0.1], size: 50 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comentarios", x: 6000, y: 800, titulo: "¿A QUIÉN SE LLEVA?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡al omega 3!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y1", "pero1", "hola", "y2", "para2", "ql", "lo"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["abrieron", "pop-1", -13, "¡abierto!"],
    ["alguien", "whoosh-1", -11, "cae el multi"],
    [["alguien", 0.3], "golpe-madera", -10, "aterriza"],
    [["alguien", 0.3], "golpe-climax", -13, "llega el multi", 1.4],
    ["multi", "pop-2", -14, "el sabelotodo"],
    ["zinc", "boing", -16, "zinc"],
    ["ql", "boing", -15, "¡qué listo!"],
    ["flaco", "whoosh-2", -14, "llega el flaco"],
    ["vacaciones", "pop-1", -12, "vacaciones"],
    [["quien", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "VOTAR"],
  ],
};
