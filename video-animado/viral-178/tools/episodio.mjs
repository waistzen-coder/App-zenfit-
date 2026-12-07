// Vídeo viral 178: «POV: eres la máquina de remo (todos tiran solo con los brazos)». Narra la máquina (objeto nuevo
// del motor común: «removiva», la máquina de remo con su raíl, el asiento que va debajo de la cadera de quien rema, el
// reposapiés y la cara en el volante; la cadena sale del volante hasta el puño, entre las manos). Se sienta Rubén:
// piernas quietas… y tira solo con los brazos, «uno, dos, uno, dos…». «¡Esta máquina no va!». «¡Que no estoy rota!
// ¡Usa las piernas!». Luego viene Laura: empuja con las piernas, se echa atrás y tira con los brazos. ¡Eso es remar!
// Consejo: primero piernas, luego espalda y al final brazos. El consejo es solo de técnica: sin promesas de salud.
const RX = 3500; // el reposapiés (el volante, con la cara, queda en RX + 260)
const PIE = [RX, 1650]; // los pies de quien rema
const YS = 1854; // sentado en el asiento (y del actor)
const FIN = RX - 228, ATAQUE = RX - 112; // la cadera: piernas estiradas / rodillas al pecho
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const A = [RX + 200, 1520, 1.3]; // la máquina, de cerca
const A2 = [RX + 290, 1510, 1.35]; // la máquina, enfadada
const B = [RX - 90, 1500, 1.05]; // Rubén rema
const R = [RX - 170, 1400, 1.3]; // Rubén se queja
const L = [RX - 90, 1500, 1.05]; // Laura rema
const E = [RX - 70, 1490, 1.12]; // ¡eso es remar!
const CX = RX - 80;
// brazos (el izquierdo, con el signo al revés): estirados hacia el puño / tirando hasta la tripa
const ALCANZA = { aL: -80, eL: 0, aR: 80, eR: 0 }; // sin inclinarse (Rubén)
const TIRA = { aL: 35, eL: -125, aR: -35, eR: 125 };
const ATAQUEP = { aL: -86, eL: 0, aR: 86, eR: 0 }; // inclinada hacia delante (Laura)
const ESPALDA = { aL: -68, eL: 0, aR: 68, eR: 0 }; // echada atrás, aún con los brazos estirados
const FINP = { aL: 60, eL: -128, aR: -60, eR: 128 }; // echada atrás, el puño en la tripa
const mas = (a, d) => (typeof a === "string" ? [a, d] : [a[0], a[1] + d]);
// Rubén: tirones solo con los brazos
const TIRONES = [["tirar", 0.1], ["solo1", 0.35], "brazos1", "uno2", "dos1", "uno3", "dos2"];
// Laura: remadas seguidas desde «Eso» + 1 s (1,6 s cada una): piernas, espalda y brazos; y vuelta
const T = 1.6, S0 = 1.0, N = 5;
const REMADAS = { x: [], lean: [], pose: [] };
for (let k = 0; k < N; k++) {
  const a = (u) => ["eso", S0 + k * T + u * T];
  REMADAS.x.push([a(0), ATAQUE], [a(0.25), FIN + 10, "io"], [a(0.38), FIN, "o"], [a(0.68), FIN], [a(1), ATAQUE, "io"]);
  REMADAS.lean.push([a(0), 22], [a(0.25), 18], [a(0.38), -22, "io"], [a(0.68), -22], [a(0.8), 22, "io"]);
  REMADAS.pose.push([a(0), ATAQUEP], [a(0.25), ATAQUEP], [a(0.38), ESPALDA, "io"], [a(0.5), FINP, "io"], [a(0.56), FINP], [a(0.68), ESPALDA, "io"],
    [a(0.8), ATAQUEP, "io"]);
}

export default {
  numero: 178,
  sinMarcador: true,
  // pantalones claros para que se vean bien las piernas
  ropa: { ruben: { pantalon: "#2F5DA8" }, laura: { pantalon: "#7C6BD6" } },
  palabras: {
    pov: ["POV"], remo: ["remo"], se: ["Se"], sienta: ["sienta"], piernas1: ["piernas", 1], quietas: ["quietas"], y1: ["y", 1], tirar: ["tirar"],
    solo1: ["solo", 1], brazos1: ["brazos", 1], uno2: ["uno", 2], dos1: ["dos", 1], uno3: ["uno", 3], dos2: ["dos", 2], esta: ["Esta"],
    va: ["va"], que: ["Que"], rota: ["rota"], usa: ["Usa"], piernas2: ["piernas", 2], luego: ["Luego", 1], viene: ["viene"], otra: ["otra"],
    empuja: ["empuja"], se2: ["se", 2], echa: ["echa"], atras: ["atrás"], y2: ["y", 2], tira: ["tira"], eso: ["Eso"], remar: ["remar"],
    consejo: ["Consejo"], primero: ["primero"], luego2: ["luego", 2], espalda: ["espalda"], final: ["final"], tu: ["Tú"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "maquina", "remo", "sienta", "piernas", "quietas", "solo", "brazos", "uno", "dos", "va", "rota", "usa", "otra", "empuja",
    "atras", "tira", "eso", "remar", "consejo", "primero", "espalda", "final", "remas", "comenta"],

  cam: [
    ...plano(0, ["se", -0.01], A, true),
    ...plano("se", ["esta", -0.01], B),
    ...plano("esta", ["que", -0.01], R),
    ...plano("que", ["luego", -0.01], A2),
    ...plano("luego", ["eso", -0.01], L),
    ...plano("eso", ["consejo", -0.01], E),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", -0.45], CX, 1250, 0.95, "s"],
    [["tu", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["que", 0.05], 0.04, 2], [["usa", 0.05], 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, FIN]],
      y: [[0, 1800], [["se", 0], 1800], [["se", 0.35], YS, "io"]],
      oculto: [[-1, ["se", -0.02]], [["luego", -0.02], 99]],
      sinPasos: [[-1, 99]],
      remo: PIE,
      rema: [[["se", -0.02], 99]],
      face: [[0, 1]],
      lean: [[0, 0], [["se", 0.35], 4], ...TIRONES.flatMap((a) => [[mas(a, -0.16), 6], [mas(a, 0.02), -6, "o"], [mas(a, 0.24), 6, "io"]]),
        [["esta", -0.05], 6], [["esta", 0.2], 0, "io"]],
      pose: [[0, "reposo"], [["se", 0.2], "reposo"], [["sienta", 0.4], ALCANZA, "io"],
        ...TIRONES.flatMap((a) => [[mas(a, -0.16), ALCANZA], [mas(a, 0.02), TIRA, "o"], [mas(a, 0.24), ALCANZA, "io"]]),
        [["esta", -0.05], ALCANZA], [["esta", 0.2], "suplica", "io"]],
      gesto: [[0, "neutro"], ["sienta", "orgullo"], ["tirar", "esfuerzo"], ["esta", "serio"]],
      mira: [[0, 0.6, 0], ["quietas", 0.6, 0.5], ["tirar", 0.6, 0], ["esta", 0.6, 0.2]],
      temblor: [[0, 0], [["uno2", 0], 0], [["uno2", 0.1], 0.5], [["esta", 0], 0.5], [["esta", 0.2], 0]],
      habla: [[["esta", -0.05], ["va", 0.4]]],
    },
    laura: {
      m: 0.1,
      x: [[0, ATAQUE - 12], [["empuja", 0], ATAQUE - 12], [["empuja", 0.55], FIN + 12, "io"], [["se2", 0], FIN + 12], [["atras", 0.25], FIN, "io"],
        [["eso", 0.25], FIN], [["eso", 1.0], ATAQUE, "io"], ...REMADAS.x],
      y: [[0, YS]],
      oculto: [[-1, ["luego", -0.02]]],
      sinPasos: [[-1, 99]],
      remo: PIE,
      rema: [[-1, 99]],
      face: [[0, 1]],
      lean: [[0, 22], [["empuja", 0], 22], [["empuja", 0.55], 18, "io"], [["se2", 0], 18], [["atras", 0.25], -22, "io"],
        [["eso", 0.25], -22], [["eso", 0.5], 22, "io"], ...REMADAS.lean],
      pose: [[0, ATAQUEP], [["se2", 0], ATAQUEP], [["atras", 0.25], ESPALDA, "io"], [["y2", 0], ESPALDA], [["tira", 0.35], FINP, "io"], [["eso", 0], FINP],
        [["eso", 0.25], ESPALDA, "io"], [["eso", 0.5], ATAQUEP, "io"], ...REMADAS.pose],
      gesto: [[0, "sonrisa"], ["empuja", "esfuerzo"], ["eso", "sonrisa"]],
      mira: [[0, 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // la máquina con Rubén: narra; se enfada con «¡que no estoy rota!»
      tipo: "removiva", x: RX, y: 1800, quien: "ruben", fondo: true, t0: -1, t1: ["luego", -0.01], tira: [[["sienta", 0.25], ["esta", 0.1]]],
      habla: [[0, ["esta", -0.1]], [["que", -0.05], 99]],
      cejas: [[0, 0], ["se", 0], ["quietas", -0.6], ["brazos1", -1], ["esta", -1], ["que", 1], ["usa", 0.6]],
      mira: [[0, 0], ["se", -1], ["que", 0], ["usa", -1]],
      temblor: [[0, 0], [["que", 0], 0], [["que", 0.1], 0.6], [["piernas2", 0.3], 0.6], [["piernas2", 0.5], 0]],
    },
    {
      // la misma máquina, ahora con Laura
      tipo: "removiva", x: RX, y: 1800, quien: "laura", fondo: true, t0: ["luego", -0.01], t1: 99, tira: [[-1, 99]], habla: [[0, 99]],
      cejas: [[0, 0.6], ["empuja", 0], ["eso", -0.4], ["consejo", 0], ["tu", 0]],
      mira: [[0, -1], ["eso", 0], ["remar", -1], ["tu", 0]],
    },
    { tipo: "icono", x: RX + 120, y: 1330, icono: "pause", color: "#6B7280", size: 80, deco: true, t0: "quietas", t1: ["y1", -0.05] },
    { tipo: "icono", x: RX + 120, y: 1330, icono: "hand-fist", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "y1", t1: ["esta", -0.25] },
    { tipo: "icono", quien: "ruben", dx: 150, dy: -60, icono: "smiley-angry", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "va", t1: ["que", -0.25] },
    { tipo: "icono", x: RX + 470, y: 1330, icono: "wrench", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "rota", t1: ["usa", -0.05] },
    { tipo: "icono", x: RX + 470, y: 1330, icono: "sneaker-move", color: "#16A34A", size: 80, tiembla: true, deco: true, t0: "usa", t1: ["luego", -0.25] },
    { tipo: "icono", x: RX + 260, y: 1300, icono: "star-four", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "eso", t1: ["consejo", -0.25] },
    { tipo: "pildora", x: A[0], y: 1300, texto: "POV: LA MÁQUINA DE REMO", icono: "eye", color: "#22A06B", t0: -1, t1: ["se", -0.25], size: 37, w: 700 },
    { tipo: "pildora", x: B[0], y: 1140, texto: "SE SIENTA UNO…", icono: "user", color: "#6B7280", t0: "se", t1: ["piernas1", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: B[0], y: 1140, texto: "PIERNAS QUIETAS…", icono: "pause", color: "#6B7280", t0: "piernas1", t1: ["y1", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: B[0], y: 1140, texto: "…¡Y SOLO BRAZOS!", icono: "hand-fist", color: "#EF4444", t0: "y1", t1: ["uno2", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: B[0], y: 1140, texto: "UNO, DOS, UNO, DOS…", icono: "repeat", color: "#EF4444", t0: "uno2", t1: ["esta", -0.25], size: 50, w: 740 },
    { tipo: "pildora", x: R[0], y: 1150, texto: "«¡ESTA MÁQUINA NO VA!»", icono: "smiley-angry", color: "#EF4444", t0: "esta", t1: ["que", -0.25], size: 37, w: 680 },
    { tipo: "pildora", x: A2[0], y: 1300, texto: "¡NO ESTOY ROTA!", icono: "wrench", color: "#EF4444", t0: "que", t1: ["usa", -0.05], size: 36, w: 480 },
    { tipo: "pildora", x: A2[0], y: 1300, texto: "¡USA LAS PIERNAS!", icono: "sneaker-move", color: "#16A34A", t0: "usa", t1: ["luego", -0.25], size: 36, w: 520 },
    { tipo: "pildora", x: L[0], y: 1140, texto: "VIENE OTRA…", icono: "person-simple-walk", color: "#DB2777", t0: "luego", t1: ["empuja", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: L[0], y: 1140, texto: "1 · ¡PIERNAS!", icono: "sneaker-move", color: "#16A34A", t0: "empuja", t1: ["se2", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: L[0], y: 1140, texto: "2 · ¡ESPALDA ATRÁS!", icono: "arrow-fat-left", color: "#1D6BFF", t0: "se2", t1: ["y2", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: L[0], y: 1140, texto: "3 · ¡BRAZOS!", icono: "hand-fist", color: "#F59E0B", t0: "y2", t1: ["eso", -0.25], size: 50, w: 500 },
    { tipo: "pildora", x: E[0], y: 1080, texto: "¡ESO ES REMAR!", icono: "star-four", color: "#16A34A", t0: "eso", t1: ["consejo", -0.25], size: 46, w: 600 },
  ],
  tarjeta: {
    x: CX - 500, y: 700, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "primero", icono: "sneaker-move", color: "#16A34A", texto: "1 · PRIMERO, PIERNAS", size: 52 },
      { t: "luego2", icono: "arrow-fat-left", color: "#1D6BFF", texto: "2 · LUEGO, ESPALDA", size: 52 },
      { t: "final", icono: "hand-fist", color: "#F59E0B", texto: "3 · AL FINAL, BRAZOS", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿PIERNAS O BRAZOS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo, solo brazos!" },

  sfx: [
    ["pov", "pop-1", -14, "la máquina"],
    ...["se", "esta", "que", "luego", "eso"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["se", 0.3], "golpe-madera", -19, "se sienta"],
    ["quietas", "pop-3", -17, "piernas quietas"],
    ...TIRONES.map((a) => [mas(a, 0), "whoosh-2", -22, "tirón con los brazos"]),
    [["esta", 0.15], "disco-metal", -20, "suelta el puño"],
    ["rota", "crujido", -17, "¡no estoy rota!"],
    ["usa", "pop-1", -15, "¡usa las piernas!"],
    ["empuja", "whoosh-1", -18, "piernas"],
    ["se2", "whoosh-2", -19, "espalda"],
    ["y2", "whoosh-2", -19, "brazos"],
    ["eso", "campanilla", -15, "¡eso es remar!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["primero", "pop-2", -14, "fila"],
    ["luego2", "pop-2", -14, "fila"],
    ["final", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
