// Vídeo viral 97: «El Armario · cap. 19: el flaco se apunta a la fiesta» (lo pidió la llamada del cap. 18). El flaco
// vuelve del gym con un altavoz. El pre-entreno: «¿Fiesta oficial?». El flaco: «¡Fiesta oficial!». Pero primero, lo de
// siempre: sus tres gramos de creatina en el batido. Y ahora sí, que suene la música: luces, baile… y entonces llaman a
// la puerta. Todos se quedan congelados. ¿Quién será? Sin promesas de salud.
// Los botes y el altavoz en la encimera llevan «fondo: true»: se pintan detrás del flaco.
const OM_X = 5380, CR_X = 5600, NV_X = 5850, PR_X = 6080, WH_X = 6380, VUELVE = 6580, FUERA = 7220;
const G0 = [6040, 1170, 0.7];
const FL = [6300, 1250, 0.85];
const PR = [PR_X, 1300, 1.3];
const FC = [6480, 1330, 1.2];
const CB = [CR_X, 1300, 1.3];
const PB = [6110, 1230, 0.8]; // la fiesta: se ven todos
const PU = [6550, 1300, 1.2]; // llaman a la puerta (a la derecha)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CALLA = [[40, 41]];
const GOLPE = 0.36;
const P = ["suene", -0.05, 6]; // la fiesta: de «suene» hasta que llaman a la puerta
const golpes = ([base, desde, n]) => Array.from({ length: n }, (_, k) => [base, desde + k * GOLPE]);
const baile = (a, b) => golpes(P).map(([w, o], k) => [[w, o], k % 2 ? b : a]);
const vaiven = (amp) => [[0, 0], [[P[0], P[1] - 0.01], 0], ...golpes(P).map(([w, o], k) => [[w, o + 0.18], k % 2 ? -amp : amp, "io"]), [["llaman", 0.05], 0, "o"]];
const luz = (fase, nivel) => [[0, 0], ...golpes(P).map(([w, o], k) => [[w, o], (k + fase) % 2 ? 0 : nivel, "step"]), [["llaman", 0], 0, "step"]];
const CR_I = 4; // índice de la creatina en «objetos»
const congela = [[0, 0], [["llaman", 0], 0], [["llaman", 0.1], 0.5], [["quien", -0.1], 0.5], ["quien", 0]];
const mira = (antes) => [[0, ...antes], ["llaman", 1, 0], ["quien", 0, 0.2]];

export default {
  numero: 97,
  palabras: {
    anteriormente: ["Anteriormente"], pillo: ["pilló"], bailar: ["bailar"], hoy: ["Hoy"], vuelve: ["vuelve"], altavoz: ["altavoz"],
    fiesta2: ["Fiesta", 2], fiesta3: ["Fiesta", 3], oficial2: ["oficial", 2], pero: ["Pero"], tres: ["tres"], batido: ["batido"], ahora: ["ahora"],
    suene: ["suene"], entonces: ["entonces"], llaman: ["llaman"], quien: ["Quién"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "flaco", "pillo", "fiesta", "bailar", "gym", "altavoz", "oficial", "siempre", "tres", "gramos", "creatina", "batido", "musica",
    "llaman", "puerta", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], G0, true),
    ...plano("hoy", ["fiesta2", -0.01], FL),
    ...plano("fiesta2", ["fiesta3", -0.01], PR),
    ...plano("fiesta3", ["pero", -0.01], FC),
    ...plano("pero", ["batido", -0.01], CB),
    ...plano("batido", ["ahora", -0.01], FC),
    ...plano("ahora", ["llaman", -0.01], PB),
    ...plano("llaman", ["quien", -0.3], PU),
    [["quien", 0.1], 6150, 1053, 0.98, "io3"],
    [["fin", 0.5], 6150, 1052, 0.99, "s"],
  ],
  sacudidas: [["llaman", 0.05, 3]],
  musica: { curva: [[0, -27], [["suene", -0.07], -27], [["suene", 0.05], -21], [["llaman", -0.02], -21], [["llaman", 0.08], -40], [["quien", 0], -40], [["quien", 0.4], -25]] },

  actores: {
    flaco: {
      m: 0,
      x: [[0, FUERA], ["hoy", FUERA], [["vuelve", 0.6], VUELVE, "io"]],
      y: [[0, 1800], ...golpes(P).flatMap(([w, o]) => [[[w, o], 1800], [[w, o + 0.18], 1782, "o"]]), [["llaman", 0], 1800]],
      face: [[0, -1]],
      pose: [[0, "bolsa"], [["fiesta3", 0], "bolsa"], [["fiesta3", 0.2], "arriba", "back"], [["pero", -0.02], "arriba"], [["pero", 0.15], "reposo", "io"],
        [["batido", 0], "reposo"], [["batido", 0.15], "batido", "back"], [["ahora", -0.02], "batido"], [["ahora", 0.15], "reposo", "io"],
        ...baile("arriba", "flex"), [["llaman", 0], "miedo", "back"], [["quien", 0], "miedo"], [["quien", 0.2], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["fiesta3", "orgullo"], ["pero", "sonrisa"], ["suene", "orgullo"], ["llaman", "wow"], ["quien", "ceja"]],
      mira: [[0, 0.5, 0.1], ["fiesta2", 0.7, 0.2], ["fiesta3", 0.5, 0], ["batido", 0.4, 0.4], ["suene", 0.5, 0], ["llaman", -0.9, 0], ["quien", 0.5, 0.1]],
      habla: [[["fiesta3", 0], ["oficial2", 0.6]]],
      temblor: congela,
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#1B0A33", t0: -1, nivel: [[0, 0], [["suene", -0.07], 0], [["suene", 0.03], 0.5, "o"], [["llaman", -0.01], 0.5], ["llaman", 0, "step"]] },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#FF2E93", t0: -1, nivel: luz(0, 0.2) },
    { tipo: "oscuro", fondo: true, x: 5200, w: 1800, color: "#22D3EE", t0: -1, nivel: luz(1, 0.18) },
    {
      tipo: "botevivo", fondo: true, x: CR_X, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 5, 6, 7, 8],
      emo: [[0, "alegre"], ["pillo", "sorpresa"], ["bailar", "feliz"], ["hoy", "alegre"], ["fiesta3", "feliz"], ["pero", "alegre"], ["tres", "feliz"],
        ["suene", "feliz"], ["llaman", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["pillo", "abiertos"], ["bailar", "arriba"], ["hoy", "abajo"], ["altavoz", "senala"], ["fiesta3", "arriba"], ["pero", "dedo"],
        ["tres", "posa"], ["batido", "senala"], ...baile("arriba", "jarras"), ["llaman", "abiertos"], ["quien", "saludo"]],
      saltos: [["fiesta3", 0.1], ["tres", 0.05]],
      saluda: [[["quien", 0.2], "fin"]],
      rot: vaiven(6),
      temblor: congela,
      mira: mira([0, 0.2]),
    },
    {
      tipo: "botevivo", fondo: true, x: NV_X, y: 1500, s: 0.8, alto: 100, t0: -1, habla: CALLA, diseno: { sub: "REPUESTO", subColor: "#F59E0B" },
      emo: [[0, "alegre"], ["fiesta3", "feliz"], ["llaman", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta3", "arriba"], ["pero", "abajo"], ...baile("izq", "abiertos"), ["llaman", "abajo"], ["quien", "saludo"]],
      saltos: [["fiesta3", 0.15]],
      rot: vaiven(-6),
      temblor: congela,
      mira: mira([1, 0]),
    },
    {
      tipo: "botevivo", fondo: true, x: PR_X, y: 1500, s: 0.62, alto: 90, t0: -1, lineas: [3], diseno: PRE,
      emo: [[0, "alegre"], ["fiesta2", "sorpresa"], ["fiesta3", "feliz"], ["llaman", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta2", "abiertos"], ["fiesta3", "arriba"], ["pero", "abajo"], ...baile("arriba", "abiertos"), ["llaman", "abajo"]],
      saltos: [["fiesta3", 0.05], ["fiesta3", 0.6]],
      rot: vaiven(8),
      temblor: congela,
      mira: mira([1, 0]),
    },
    {
      tipo: "botevivo", fondo: true, x: WH_X, y: 1500, s: 1, alto: 110, t0: -1, habla: CALLA, gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["fiesta3", "feliz"], ["llaman", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta3", "arriba"], ["pero", "abajo"], ...baile("dedo", "senala"), ["llaman", "arriba"], ["quien", "saludo"]],
      rot: vaiven(4),
      temblor: congela,
      mira: mira([1, 0]),
    },
    {
      tipo: "botevivo", fondo: true, x: OM_X, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA,
      emo: [[0, "alegre"], ["fiesta3", "feliz"], ["llaman", "sorpresa"], ["quien", "alegre"]],
      brazos: [[0, "abajo"], ["fiesta3", "arriba"], ["pero", "abajo"], ...baile("posa", "arriba"), ["llaman", "abajo"]],
      saltos: [["fiesta3", 0.2]],
      rot: vaiven(9),
      temblor: congela,
      mira: mira([1, 0]),
    },
    { tipo: "prop", que: "altavoz", quien: "flaco", t0: -1, t1: "pero" },
    { tipo: "prop", fondo: true, que: "altavoz", x: 6690, y: 1683, s: 0.9, t0: "pero" },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "batido", t1: ["ahora", 0.15] },
    { tipo: "icono", x: 6000, y: 640, icono: "disco-ball", color: "#E5E7EB", size: 250, late: true, deco: true, t0: "suene", t1: ["llaman", -0.05] },
    { tipo: "corazones", icono: "music-notes", color: "#C4B5FD", bote: CR_I, dy: -300, t0: "suene", t1: "llaman" },
    { tipo: "brillos", bote: CR_I, t0: "tres", t1: ["batido", -0.05] },
    { tipo: "pildora", x: G0[0], y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["pillo", -0.05], size: 66, w: 830 },
    { tipo: "pildora", x: G0[0], y: 800, texto: "¡NOS PILLÓ DE FIESTA!", icono: "eyes", color: "#EF4444", t0: "pillo", t1: ["hoy", -0.2], size: 66, w: 1000 },
    // «…y se puso a bailar»: notas musicales sobre los botes (dura muy poco para una píldora)
    ...[[5520, 1120, "#EC4899"], [5900, 1060, "#8B5CF6"], [6280, 1120, "#22D3EE"]].map(([x, y, color]) => ({
      tipo: "icono", x, y, icono: "music-notes", color, size: 130, deco: true, t0: "bailar", t1: ["hoy", -0.05],
    })),
    { tipo: "pildora", x: FL[0], y: 920, texto: "VUELVE DEL GYM…", icono: "barbell", color: "#1D6BFF", t0: "vuelve", t1: ["fiesta2", -0.2], size: 56, w: 700 },
    // «…con un altavoz»: el icono sale junto al altavoz
    { tipo: "icono", x: 6360, y: 1660, icono: "speaker-high", color: "#7C3AED", size: 150, deco: true, t0: "altavoz", t1: ["fiesta2", -0.05] },
    { tipo: "pildora", x: PR_X, y: 1000, texto: "¿FIESTA OFICIAL?", icono: "question", color: "#D62828", t0: "fiesta2", t1: ["fiesta3", -0.05], size: 38, w: 540 },
    { tipo: "pildora", x: FC[0], y: 1000, texto: "¡FIESTA OFICIAL!", icono: "confetti", color: "#D946EF", t0: "fiesta3", t1: ["pero", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: CR_X, y: 1000, texto: "PERO PRIMERO…", icono: "pause", color: "#6B7280", t0: "pero", t1: ["tres", -0.05], size: 38, w: 480 },
    { tipo: "pildora", x: CR_X, y: 1000, texto: "SUS 3 g DIARIOS", icono: "flask", color: "#3D7BD9", t0: "tres", t1: ["batido", -0.05], size: 38, w: 520 },
    { tipo: "pildora", x: FC[0], y: 1000, texto: "EN EL BATIDO", icono: "drop", color: "#3D7BD9", t0: "batido", t1: ["ahora", -0.05], size: 40, w: 460 },
    { tipo: "pildora", x: PB[0], y: 900, texto: "¡QUE SUENE LA MÚSICA!", icono: "music-notes", color: "#EC4899", t0: "suene", t1: ["llaman", -0.05], size: 60, w: 900 },
    { tipo: "pildora", x: PU[0], y: 1000, texto: "¡LLAMAN A LA PUERTA!", icono: "bell-ringing", color: "#EF4444", t0: "llaman", t1: ["quien", -0.3], size: 44, w: 760 },
  ],
  cta: { t: ["quien", -0.05], siguenos: "comenta", x: 6150, y: 800, titulo: "¿QUIÉN SERÁ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la vecina, seguro!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["hoy", "fiesta2", "fiesta3", "pero", "batido", "ahora"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["pillo", "boing", -16, "nos pilló"],
    ["bailar", "pop-1", -14, "se puso a bailar"],
    [["vuelve", 0.5], "portazo", -16, "entra en casa"],
    ["altavoz", "pop-2", -15, "el altavoz"],
    [["fiesta2", 0.05], "pop-3", -15, "¿fiesta oficial?"],
    [["fiesta3", 0.05], "campanilla", -15, "¡fiesta oficial!"],
    ["tres", "pop-2", -14, "3 g"],
    ["batido", "pop-3", -15, "el batido"],
    [["suene", -0.05], "golpe-climax", -14, "luces de fiesta", 1.0],
    ["llaman", "campanilla", -10, "el timbre (ding)"],
    [["llaman", 0.28], "campanilla", -12, "el timbre (dong)"],
    [["llaman", 0.05], "rebobinado", -15, "se corta la música", 0.5],
    [["quien", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
