// Generador común de la serie «Mitos del gimnasio» de IronFuel Nutrition.
// Cada episodio lo llama desde su tools/build.mjs con sus datos (tools/episodio.mjs):
//   node tools/build.mjs
// Escribe index.html, compositions/mundo.html, compositions/subtitulos.html y tools/cues.json.
// El mundo (calle, tienda, gimnasio y personajes) es el de las partes 1 a 9; lo que pasa sale de los datos.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { piezasViral } from "./piezas-viral.mjs";
import { pathToFileURL } from "node:url";

export async function construir(RAIZ, EP) {
  const { cargar } = await import(pathToFileURL(path.join(RAIZ, "tools/tiempos.mjs")).href);
  const rd = (p) => fs.readFileSync(path.join(RAIZ, p), "utf8");
  const rdC = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8");
  const wr = (p, s) => {
    fs.mkdirSync(path.dirname(path.join(RAIZ, p)), { recursive: true });
    fs.writeFileSync(path.join(RAIZ, p), s);
  };
  const V = cargar();
  const { P, E } = V;
  const durVoz = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(RAIZ, "assets/audio/voz.wav")], { encoding: "utf8" }).stdout.trim();
  const FPS = 30;
  const D = Math.round(durVoz * FPS) / FPS;

  // ───────────── momentos clave: cuándo EMPIEZA cada palabra (o acaba, con "fin") ─────────────
  const T = {};
  for (const [k, [w, n = 1, fin]] of Object.entries(EP.palabras)) T[k] = fin ? E(w, n) : P(w, n);
  for (const [k, v] of Object.entries(T)) if (!Number.isFinite(v)) throw new Error("tiempo raro: " + k);
  const tk = (k) => (k == null ? null : typeof k === "number" ? k : Array.isArray(k) ? (typeof k[0] === "number" ? k[0] : T[k[0]]) + (k[1] || 0) : T[k]);
  // comprueba que todo lo que usa el episodio existe en T
  const usadas = JSON.stringify([EP.cam, EP.actores, EP.objetos, EP.tarjeta, EP.producto, EP.veredicto || null, EP.cta, EP.sfx, EP.sacudidas]);
  for (const m of usadas.matchAll(/\["([a-zA-Z0-9]+)"(?=[,\]])/g)) if (!(m[1] in T) && !/^[A-Z]/.test(m[1]) && !["dep", "rep"].includes(m[1]) && EP.actores[m[1]] === undefined && !/^(reposo|brazos|flex|flexR|senala|dedo|explica|suplica|manos|cargar|arriba|choca|pagar|bolsa|baston|bastonArriba|telefono|batido|alto|miedo|cruzados|pecho|toalla|bicep|neutro|sonrisa|esfuerzo|wow|serio|ceja|pena|orgullo|dormido|cansado|s|io|io3|o|o3|i|i3|back|backS|expo|lin|step)$/.test(m[1])) console.log(`  ⚠ ¿«${m[1]}» es una palabra del bloque T?`);

  // ───────────── colores ─────────────
  const C = {
    // marca: Iron Fuel Nutrition (azul eléctrico del logo y gama de acero)
    azul: "#1D6BFF", azulOsc: "#0B3FB3", azulTxt: "#1550D8", azulClaro: "#5AB0FF", acero: "#C9CED6",
    verde: "#22C55E", verdeTxt: "#15803D", rojo: "#EF4444",
    tinta: "#121317", blanco: "#FFFFFF", gris: "#8A8F98",
  };
  // iconos de Phosphor (assets/icons, licencia MIT)
  const icono = (n, x, y, size, fill, extra = "") => {
    const s = rd(`assets/icons/${n}.svg`).replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const k = size / 256;
    return `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${k})" fill="${fill}" ${extra}>${s}</g>`;
  };
  // pseudoaleatorio determinista
  let semilla = 7;
  const rnd = () => ((semilla = (semilla * 16807) % 2147483647) - 1) / 2147483646;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const txt = (x, y, s, size, fill, w = 900, anchor = "middle", extra = "") =>
    `<text x="${x}" y="${y}" font-family="Inter" font-weight="${w}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;

  // ───────────── fondo lejano (paralaje) ─────────────
  function fondoLejano() {
    let s = `<rect x="-4000" y="-5000" width="14000" height="9000" fill="url(#cielo)"/>`;
    semilla = 11;
    for (let x = -2600; x < 6200; ) {
      const w = 160 + rnd() * 260,
        h = 380 + rnd() * 900;
      const top = 1500 - h;
      s += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 2400).toFixed(0)}" fill="${rnd() > 0.5 ? "#141A26" : "#18202E"}"/>`;
      for (let wy = top + 40; wy < 1460; wy += 70)
        for (let wx = x + 24; wx < x + w - 30; wx += 52)
          if (rnd() > 0.72) s += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="22" height="30" fill="#E9B872" opacity="${(0.18 + rnd() * 0.3).toFixed(2)}"/>`;
      x += w + 10 + rnd() * 40;
    }
    return s;
  }

  // ───────────── calle ─────────────
  function calle() {
    let s = "";
    // acera, bordillo, asfalto
    s += `<rect x="-3000" y="1790" width="11000" height="120" fill="#4B4F56"/>`;
    for (let x = -3000; x < 8000; x += 110) s += `<rect x="${x}" y="1790" width="2" height="120" fill="#3E4248"/>`;
    s += `<rect x="-3000" y="1906" width="11000" height="18" fill="#71757C"/>`;
    s += `<rect x="-3000" y="1924" width="11000" height="2600" fill="#1C1F24"/>`;
    for (let x = -3000; x < 8000; x += 260) s += `<rect x="${x}" y="2190" width="140" height="14" rx="7" fill="#C9CCD1" opacity="0.45"/>`;
    s += `<rect x="-3000" y="2460" width="11000" height="40" fill="#2A2E34"/>`;
    // farolas con su charco de luz
    for (const fx of [-420, 2640, 4980]) {
      s += `<ellipse cx="${fx}" cy="1850" rx="260" ry="40" fill="url(#charco)"/>`;
      s += `<rect x="${fx - 9}" y="980" width="18" height="925" fill="#2C3138"/>`;
      s += `<path d="M${fx} 990 Q${fx} 930 ${fx + 70} 930 L${fx + 110} 930" stroke="#2C3138" stroke-width="16" fill="none"/>`;
      s += `<path d="M${fx + 70} 922 h80 l-14 30 h-52 Z" fill="#3A4048"/><rect x="${fx + 82}" y="950" width="56" height="8" rx="4" fill="#FFE3A3"/>`;
    }
    // papelera y banco junto a la tienda
    s += `<rect x="2560" y="1690" width="60" height="100" rx="8" fill="#2F6B45"/><rect x="2552" y="1684" width="76" height="14" rx="6" fill="#255738"/>`;
    return s;
  }

  // ───────────── la tienda (basada en la fachada real de Iron Fuel Nutrition) ─────────────
  // Común a todas las partes: aplicar_marca.py la mete en cada tools/build.mjs.
  const logo = (x, y, r, extra = "") => `<image href="assets/brand/logo.png" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" ${extra}/>`;
  function tienda() {
    let s = "";
    // edificio de ladrillo con balcones blancos y un aire acondicionado
    s += `<rect x="260" y="-340" width="2280" height="900" fill="#7A4A3A"/>`;
    for (let y = -340, f = 0; y < 560; y += 34, f++) {
      s += `<rect x="260" y="${y}" width="2280" height="3" fill="#A08C80" opacity="0.55"/>`;
      for (let x = 260 + (f % 2 ? 45 : 0); x < 2540; x += 90) s += `<rect x="${x}" y="${y}" width="3" height="34" fill="#A08C80" opacity="0.45"/>`;
    }
    for (const y of [-250, 140]) {
      for (let x = 420; x < 2400; x += 520) {
        s += `<rect x="${x}" y="${y}" width="260" height="300" rx="4" fill="#ECEBE7"/><rect x="${x + 16}" y="${y + 16}" width="228" height="268" fill="#1A2230"/>`;
        s += `<rect x="${x + 16}" y="${y + 16}" width="228" height="268" fill="#E9B872" opacity="${(x / 520) % 2 ? 0.35 : 0}"/>`;
        s += `<rect x="${x - 30}" y="${y + 200}" width="320" height="14" fill="#F2F1ED"/>`;
        for (let bx = x - 24; bx < x + 290; bx += 26) s += `<rect x="${bx}" y="${y + 214}" width="6" height="90" fill="#F2F1ED"/>`;
        s += `<rect x="${x - 30}" y="${y + 300}" width="320" height="12" fill="#F2F1ED"/>`;
      }
    }
    // aire acondicionado (como en la foto)
    s += `<g transform="translate(2180 300)"><rect width="260" height="190" rx="12" fill="#E6E7E9"/><circle cx="160" cy="95" r="70" fill="#C9CCD1"/><circle cx="160" cy="95" r="58" fill="none" stroke="#9EA3AA" stroke-width="6"/><circle cx="160" cy="95" r="16" fill="#9EA3AA"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="20" y="${30 + i * 28}" width="56" height="8" rx="4" fill="#B5B9BF"/>`).join("")}</g>`;
    s += `<rect x="240" y="540" width="2320" height="44" fill="#ECEAE4"/>`;
    // interior: pared oscura, luz blanca, estanterías blancas con tira LED azul
    s += `<rect x="300" y="840" width="2200" height="960" fill="url(#pared-tienda)"/>`;
    for (const lx of [600, 1000, 1400, 1800, 2200]) {
      s += `<path d="M${lx - 40} 860 L${lx + 40} 860 L${lx + 220} 1790 L${lx - 220} 1790 Z" fill="url(#cono)" opacity="0.5"/>`;
      s += `<rect x="${lx - 60}" y="848" width="120" height="14" rx="7" fill="#F5F9FF"/>`;
    }
    const colores = [["#0E1013", "#1D6BFF"], ["#F1F2F4", "#1D6BFF"], ["#1B2433", "#C9CED6"], ["#B3261E", "#F1F1F1"], ["#2B2F36", "#5AB0FF"], ["#26834A", "#F1F1F1"], ["#F1F2F4", "#111317"], ["#3A3F47", "#C9CED6"], ["#7B2FBE", "#F1F1F1"]];
    semilla = 21;
    for (const sy of [1080, 1300, 1520]) {
      s += `<rect x="330" y="${sy}" width="2140" height="20" fill="#EEF0F3"/><rect x="330" y="${sy + 20}" width="2140" height="6" fill="#3D8BFF"/><rect x="330" y="${sy + 26}" width="2140" height="14" fill="#3D8BFF" opacity="0.18"/>`;
      for (let x = 350; x < 2440; ) {
        const w = 62 + Math.floor(rnd() * 46),
          h = 96 + Math.floor(rnd() * 70);
        const [cb, cl] = colores[Math.floor(rnd() * colores.length)];
        s += `<g><rect x="${x}" y="${sy - h}" width="${w}" height="${h}" rx="10" fill="${cb}"/><rect x="${x - 3}" y="${sy - h - 12}" width="${w + 6}" height="22" rx="7" fill="${cl}"/><rect x="${x + 8}" y="${sy - h * 0.62}" width="${w - 16}" height="${h * 0.34}" rx="4" fill="${cl}" opacity="0.85"/><rect x="${x + 6}" y="${sy - h + 8}" width="8" height="${h - 20}" rx="4" fill="#FFFFFF" opacity="0.2"/></g>`;
        x += w + 10 + Math.floor(rnd() * 14);
      }
    }
    // suelo de hormigón pulido
    s += `<rect x="300" y="1760" width="2200" height="40" fill="#4A4F57"/>`;
    for (let x = 300; x < 2500; x += 200) s += `<rect x="${x}" y="1760" width="2" height="40" fill="#3C4047"/>`;
    return s;
  }
  function fachada() {
    let s = "";
    // escaparate y su marco gris oscuro
    s += `<rect id="reflejo" x="360" y="860" width="1820" height="930" fill="url(#vidrio)" opacity="0.4"/>`;
    s += `<rect x="340" y="840" width="20" height="960" fill="#24272C"/><rect x="2180" y="840" width="30" height="960" fill="#24272C"/>`;
    s += `<rect x="340" y="840" width="2160" height="22" fill="#24272C"/><rect x="2470" y="840" width="30" height="960" fill="#24272C"/>`;
    s += `<rect x="2500" y="560" width="40" height="1240" fill="#24272C"/><rect x="260" y="560" width="40" height="1240" fill="#24272C"/>`;
    // puerta: transom con el lema y hoja de cristal con marco blanco
    s += `<g id="puerta-marco"><rect x="2210" y="862" width="260" height="290" fill="#14181F"/>${txt(2340, 952, "CONSTRUYE", 40, "#EAF0FA", 900)}${txt(2340, 1004, "TU MEJOR", 40, "#EAF0FA", 900)}${txt(2340, 1056, "VERSIÓN", 40, C.azulClaro, 900)}<rect x="2200" y="1140" width="280" height="22" fill="#24272C"/></g>`;
    s += `<rect x="2212" y="1162" width="256" height="628" fill="#0F1012"/>`;
    s += `<g id="puerta-hoja"><rect x="2216" y="1166" width="250" height="620" rx="4" fill="#B9C6D2" opacity="0.88"/><rect x="2216" y="1166" width="250" height="620" rx="4" fill="none" stroke="#E6E8EB" stroke-width="14"/>${logo(2341, 1400, 74)}<rect x="2240" y="1440" width="16" height="170" rx="8" fill="#1A1C20"/></g>`;
    // cartel: «IF» cromado, IRON FUEL en cursiva, NUTRITION en azul y la raya diagonal
    s += `<g id="cartel-tienda"><rect x="300" y="580" width="2200" height="258" fill="#0E1219"/><rect x="300" y="580" width="2200" height="6" fill="#1D2532"/><rect x="300" y="832" width="2200" height="6" fill="#1D2532"/>`;
    s += `<g transform="translate(330 0) skewX(-14)">${txt(320, 822, "IF", 280, C.azul, 900, "start", "data-layout-ignore")}${txt(306, 812, "IF", 280, "url(#acero)", 900, "start", "data-layout-ignore")}</g>`;
    s += `<g transform="translate(0 0) skewX(-12)">${txt(1040, 746, "IRON FUEL", 150, "url(#acero-claro)", 900, "start")}</g>`;
    s += `<g id="neon-tienda" filter="url(#neon)"><rect x="870" y="790" width="150" height="12" fill="${C.azul}"/><rect x="1680" y="790" width="150" height="12" fill="${C.azul}"/>${txt(1350, 820, "NUTRITION", 62, C.azul, 900, "middle", 'letter-spacing="16"')}<path d="M1880 806 L2010 680 H2470" stroke="${C.azul}" stroke-width="12" fill="none" stroke-linejoin="round"/></g></g>`;
    return s;
  }
  function mostrador() {
    let s = "";
    s += `<rect x="520" y="1470" width="1000" height="330" fill="#121418"/><rect x="520" y="1470" width="1000" height="330" fill="url(#sombra-mostrador)"/>`;
    s += `<rect x="520" y="1496" width="1000" height="10" fill="#3D8BFF"/><rect x="520" y="1506" width="1000" height="22" fill="#3D8BFF" opacity="0.18"/>`;
    s += logo(700, 1650, 96);
    s += `<g transform="skewX(-12)">${txt(1180, 1668, "IRON FUEL", 86, "url(#acero-claro)", 900, "start")}</g>${txt(1100, 1728, "NUTRITION", 40, C.azulClaro, 900, "middle", 'letter-spacing="10"')}`;
    s += `<rect x="500" y="1448" width="1040" height="30" rx="8" fill="#A8AFB8"/><rect x="500" y="1470" width="1040" height="10" fill="#6B727C"/>`;
    return s;
  }

  // bote: origen abajo en el centro
  function bote(id, w, h, cuerpo, tapa, etiqueta, texto, colorTexto, sub, extra = "", texto2 = "") {
    const y0 = -h * 0.72;
    return `<g id="${id}"><ellipse cx="0" cy="0" rx="${w * 0.55}" ry="16" fill="#000" opacity="0.35"/>
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="18" fill="${cuerpo}"/>
    <rect x="${-w / 2 - 6}" y="${-h - 22}" width="${w + 12}" height="38" rx="10" fill="${tapa}"/>
    <rect x="${-w / 2}" y="${y0}" width="${w}" height="${h * 0.5}" fill="${etiqueta}"/>
    ${txt(0, y0 + 32, "IRON FUEL", 22, etiqueta === C.azul ? "#DCE8FF" : etiqueta === "#111317" || etiqueta === "#0E1013" ? C.azulClaro : C.azulTxt, 900, "middle", 'letter-spacing="2" data-layout-ignore')}
    ${txt(0, y0 + (texto2 ? 66 : 72), texto, texto2 ? 32 : 30, colorTexto, 900)}
    ${texto2 ? txt(0, y0 + 92, texto2, 20, colorTexto, 900, "middle", 'letter-spacing="1" data-layout-ignore') : ""}
    <rect id="${sub}" x="${-w / 2 + 16}" y="${y0 + (texto2 ? 100 : 84)}" width="${w - 32}" height="8" rx="4" fill="${C.azul}" transform="scale(0 1)"/>
    <rect x="${-w / 2 + 10}" y="${-h + 12}" width="12" height="${h - 30}" rx="6" fill="#fff" opacity="0.22"/>${extra}</g>`;
  }

  // ───────────── tarjetas por datos ─────────────
  // Cada tarjeta: { id, x, y, w, h0, t0, hasta, filas: [{ id, t, cx, cy, abajo, svg }] }
  //   t / t0: clave del bloque T (o [clave, desfase en s]); la fila aparece cuando EMPIEZA esa palabra.
  //   abajo: hasta dónde llega la fila (la tarjeta crece en su sitio para abarcarla).
  // Ayudas para filas: icono + texto, y pastillas.
  const fila = (x, y, icon, color, texto, size = 40, tinta = C.tinta) => `${icono(icon, x + 46, y, size + 14, color)}${txt(x + 86, y + size * 0.36, texto, size, tinta, 900, "start")}`;
  const pastilla = (x, y, w, texto, fondo = "#E3F5EA", tinta = C.verdeTxt, size = 30) => `<rect x="${x}" y="${y - 26}" width="${w}" height="52" rx="26" fill="${fondo}"/>${txt(x + w / 2, y + size * 0.36, texto, size, tinta, 900)}`;
  function tarjetaSVG(c) {
    return `<g id="${c.id}" opacity="0"><rect id="${c.id}-fondo" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h0}" rx="30" fill="#fff" filter="url(#sombra)"/>${c.filas.map((f) => `<g id="${f.id}" opacity="0">${f.svg}</g>`).join("")}</g>`;
  }
  const sinSVG = (c) => ({ ...c, filas: c.filas.map(({ svg, ...f }) => f) });
  // si una tarjeta usa una palabra que no está en el bloque T, se para aquí
  function validarTarjetas(cards) {
    for (const c of cards)
      for (const k of [c.t0, c.hasta, ...c.filas.map((f) => f.t)]) {
        const n = Array.isArray(k) ? k[0] : k;
        if (!Number.isFinite(T[n])) throw new Error(`tarjeta ${c.id}: no existe T.${n}`);
      }
    return cards;
  }

  // iconos de Lucide (de trazo, ISC)
  const iconoL = (n, x, y, size, color) => {
    const s = rd(`assets/icons/${n}.svg`).replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const k = size / 24;
    return `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${k})" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  };
  const pildora = (id, w, contenido, h = 120) => `<g id="${id}" opacity="0"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" filter="url(#sombra)"/>${contenido}</g>`;

  // ───────────── gimnasio ─────────────
  function gimnasio() {
    let s = "";
    s += `<rect x="2760" y="-120" width="1780" height="700" fill="#222831"/>`;
    for (let y = -100; y < 560; y += 46) s += `<rect x="2760" y="${y}" width="1780" height="2" fill="#1B2028"/>`;
    for (let x = 2860; x < 4460; x += 330) s += `<rect x="${x}" y="40" width="220" height="380" rx="6" fill="#9FD3FF" opacity="0.16"/>`;
    // interior
    s += `<rect x="2800" y="840" width="1700" height="960" fill="url(#pared-gym)"/>`;
    [3050, 3450, 3850, 4250].forEach((lx, i) => (s += `<g id="luz-g${i}"><rect x="${lx - 90}" y="850" width="180" height="16" rx="8" fill="#DDF3FF" opacity="0.9"/><path d="M${lx - 90} 866 h180 l160 920 h-500 Z" fill="url(#cono-frio)" opacity="0.45"/></g>`));
    // espejo
    s += `<rect x="3820" y="930" width="640" height="560" rx="10" fill="#33404E"/><path d="M3880 1490 L4080 930 h50 L3930 1490 Z" fill="#fff" opacity="0.06"/><path d="M4120 1490 L4320 930 h24 L4144 1490 Z" fill="#fff" opacity="0.06"/>`;
    // cuando «se apaga el gimnasio»
    s += `<rect id="gym-oscuro" x="2800" y="840" width="1700" height="960" fill="#030406" opacity="0"/>`;
    // marcador de semanas
    s += `<g${EP.sinMarcador ? ' opacity="0"' : ""}><rect x="3180" y="880" width="540" height="230" rx="18" fill="#08090B" stroke="#2C3138" stroke-width="8"/>${txt(3345, 1018, "SEMANA", 64, C.azul, 900)}
    <clipPath id="clip-marcador"><rect x="3500" y="905" width="200" height="180" rx="10"/></clipPath>
    <g clip-path="url(#clip-marcador)"><rect x="3500" y="905" width="200" height="180" fill="#101317"/>
    <g id="marcador-d">${[0, 1].map((d, i) => txt(3552, 1052 + i * 150, String(d), 150, "#3CFF8F", 900)).join("")}</g>
    <g id="marcador-u">${Array.from({ length: 13 }, (_, i) => txt(3648, 1052 + i * 150, String(i % 10), 150, "#3CFF8F", 900)).join("")}</g></g></g>`;
    // soporte de la barra
    s += `<rect x="3140" y="1180" width="22" height="620" fill="#9AA3AD"/><rect x="3740" y="1180" width="22" height="620" fill="#9AA3AD"/><rect x="3130" y="1270" width="50" height="14" rx="4" fill="#C4CBD2"/><rect x="3722" y="1270" width="50" height="14" rx="4" fill="#C4CBD2"/>`;
    // suelo de caucho
    s += `<rect x="2800" y="1760" width="1700" height="40" fill="#15181C"/>`;
    for (let x = 2800; x < 4500; x += 200) s += `<rect x="${x}" y="1760" width="3" height="40" fill="#0E1013"/>`;
    // mancuernas al fondo
    for (let i = 0; i < 6; i++) s += `<g transform="translate(${3900 + i * 80} 1700)"><rect x="-26" y="-30" width="16" height="60" rx="5" fill="#2A2E34"/><rect x="10" y="-30" width="16" height="60" rx="5" fill="#2A2E34"/><rect x="-14" y="-6" width="28" height="12" fill="#8A929C"/></g>`;
    s += `<rect x="3880" y="1730" width="500" height="12" fill="#3A3F47"/>`;
    return s;
  }
  function fachadaGym() {
    let s = `<rect x="2760" y="560" width="60" height="1240" fill="#1B2028"/><rect x="4480" y="560" width="60" height="1240" fill="#1B2028"/>`;
    s += `<rect x="2760" y="580" width="1780" height="250" rx="18" fill="#0C0E11"/>`;
    s += `<g id="neon-gym-off">${icono("barbell", 3010, 705, 160, "#2E3A33")}${txt(3330, 775, "GYM", 200, "#2E3A33", 900, "middle", 'letter-spacing="12" data-layout-ignore')}</g>`;
    s += `<g id="neon-gym" opacity="0" filter="url(#neon)">${icono("barbell", 3010, 705, 160, "#3CFF8F")}${txt(3330, 775, "GYM", 200, "#3CFF8F", 900, "middle", 'letter-spacing="12"')}</g>`;
    s += txt(4050, 752, EP.rotuloGym ?? "ABIERTO 24 H", 70, "#C9D4DE", 900, "middle", 'letter-spacing="4"');
    return s;
  }


  // ───────────── personajes de la serie (el dependiente y los clientes de cada episodio) ─────────────
  const PJS = {
    dep: { piel: "#C68B5E", ropa: "#17191C", pantalon: "#2F4A6B", tibia: "pantalon", zapato: "#222", pelo: "#2A1C14", m0: 0.78, seed: 2.7, peinado: "dep" },
    flaco: { piel: "#F2C6A0", ropa: "#F7C948", pantalon: "#3A3F47", tibia: "piel", zapato: "#F5F5F5", raya: "#D6453D", pelo: "#5B3A24", m0: 0, seed: 1.3, peinado: "gorra" },
    laura: { piel: "#F1C7A5", ropa: "#E85D75", pantalon: "#2B2F3A", tibia: "pantalon", zapato: "#F5F5F5", raya: "#E85D75", pelo: "#6B3A1E", m0: 0.1, seed: 3.3, genero: "f", coleta: true, peinado: "coleta" },
    antonio: { piel: "#F0C9A8", ropa: "#2F7D5B", pantalon: "#6F7378", tibia: "pantalon", zapato: "#3A2A20", pelo: "#E8E8E8", m0: 0.2, seed: 7.3, peinado: "abuelo" },
    ruben: { piel: "#D9A27A", ropa: "#D64545", pantalon: "#202327", tibia: "piel", zapato: "#F2F2F2", pelo: "#2B1E16", m0: 0.45, seed: 8.8, sinMangas: true, peinado: "cinta", cinta: "#F7C948" },
    marta: { piel: "#8D5A3B", ropa: "#1FA39A", pantalon: "#1F2430", tibia: "pantalon", zapato: "#EEE", raya: "#1FA39A", pelo: "#1C1412", m0: 0.1, seed: 5.9, genero: "f", coleta: true, peinado: "coleta" },
    comp: { piel: "#E8B98F", ropa: "#3D7BD9", pantalon: "#C9B79C", tibia: "pantalon", zapato: "#333", pelo: "#4A3020", m0: 0.25, seed: 4.1, mangaLarga: true, peinado: "gafas" },
    vec: { piel: "#8D5A3B", ropa: "#8E5BD9", pantalon: "#8E5BD9", tibia: "pantalon", zapato: "#EEE", pelo: "#1C1412", m0: 0.15, seed: 5.9, mangaLarga: true, genero: "f", coleta: true, peinado: "coleta" },
    // la abuela (episodios virales): rebeca malva, falda, collar de perlas, gafas y moño
    abuela: { piel: "#F0CBB0", ropa: "#A85FB0", pantalon: "#6A5563", tibia: "pantalon", zapato: "#3A2A20", pelo: "#E4E4EA", m0: 0.2, seed: 6.1, genero: "f", mangaLarga: true, peinado: "abuela", falda: "#3F3561", iris: "#3E7CA8" },
    gym: { piel: "#D9A27A", ropa: "#8C939C", pantalon: "#202327", tibia: "piel", zapato: "#E74C3C", pelo: "#2B1E16", m0: 0.5, seed: 8.8, sinMangas: true, peinado: "cinta", cinta: "#34C759" },
  };
  for (const [id, r] of Object.entries(EP.ropa || {})) PJS[id] = { ...PJS[id], ...r };
  const E3D = EP.estilo === "3d";
  const PJ = {};
  for (const id of Object.keys(EP.actores)) PJ[id] = PJS[EP.actores[id].base || id];
  for (const o of EP.objetos) if (o.tipo === "nube") PJ[o.mini] = PJS[EP.actores[o.quien].base || o.quien];
  for (const [id, p] of Object.entries(PJ)) if (!p) throw new Error("personaje sin dibujo: " + id);
  function cabezaExtras(id, p) {
    const fx = 10;
    let atras = "",
      delante = "";
    if (p.peinado === "gorra") {
      delante += `<path d="M-64 -14 Q-64 -78 0 -80 Q60 -78 64 -18 Z" fill="#D6453D"/><path d="M-60 -24 Q-110 -26 -118 -6 Q-90 -2 -58 -8 Z" fill="#B53A33"/><circle cx="0" cy="-80" r="7" fill="#B53A33"/>`;
    } else if (p.peinado === "dep") {
      delante += `<path d="M-58 0 Q-60 72 0 80 Q60 72 58 0 Q44 46 0 50 Q-44 46 -58 0 Z" fill="${p.pelo}"/><path d="M-14 22 Q${fx * 0.7} 12 ${fx * 0.7 + 30} 22 Q${fx * 0.7} 28 -14 22 Z" fill="${p.pelo}"/><ellipse cx="-14" cy="-44" rx="26" ry="12" fill="#fff" opacity="0.22"/>`;
    } else if (p.peinado === "gafas") {
      delante += `<path d="M-66 -6 Q-72 -84 6 -86 Q74 -84 66 -10 Q50 -50 20 -52 Q30 -40 4 -44 Q-10 -62 -40 -46 Q-56 -40 -66 -6 Z" fill="${p.pelo}"/>`;
      delante += `<circle cx="${fx - 23}" cy="-8" r="21" fill="none" stroke="#141414" stroke-width="6"/><circle cx="${fx + 23}" cy="-8" r="21" fill="none" stroke="#141414" stroke-width="6"/><path d="M${fx - 2} -10 h4" stroke="#141414" stroke-width="6"/>`;
    } else if (p.peinado === "coleta") {
      atras += `<g id="${id}-pelo"><path d="M-40 -40 Q-120 -10 -96 70 Q-70 30 -50 -10 Z" fill="${p.pelo}"/></g>`;
      delante += `<path d="M-66 -4 Q-68 -82 4 -84 Q70 -82 66 -6 Q40 -46 -10 -48 Q-46 -46 -66 -4 Z" fill="${p.pelo}"/><circle cx="-34" cy="-70" r="22" fill="${p.pelo}"/>`;
      delante += `<circle cx="${fx + 56}" cy="22" r="7" fill="#FFD24A"/>`;
    } else if (p.peinado === "abuelo") {
      delante += `<path d="M-62 -10 Q-66 -40 -40 -52 M62 -10 Q66 -40 40 -52" stroke="${p.pelo}" stroke-width="16" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="-58" rx="74" ry="26" fill="#2B2B33"/><circle cx="0" cy="-84" r="9" fill="#2B2B33"/>`;
      delante += `<path d="M${fx * 0.7 - 34} 22 Q${fx * 0.7} 6 ${fx * 0.7 + 34} 22 Q${fx * 0.7} 32 ${fx * 0.7 - 34} 22 Z" fill="${p.pelo}"/>`;
    } else if (p.peinado === "abuela") {
      atras += `<circle cx="-16" cy="-96" r="34" fill="${oscurece(p.pelo, 0.9)}"/>`;
      delante += `<path d="M-68 6 Q-80 -84 2 -86 Q80 -84 68 2 Q62 -26 40 -44 Q18 -54 -4 -46 Q-34 -50 -52 -28 Q-60 -12 -68 6 Z" fill="${p.pelo}"/><path d="M-40 -92 Q-16 -132 10 -92 Q-14 -78 -40 -92 Z" fill="${p.pelo}"/><path d="M-38 -66 Q-6 -84 34 -66" stroke="${oscurece(p.pelo, 0.86)}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      delante += `<circle cx="${fx - 23}" cy="-7" r="24" fill="#fff" fill-opacity="0.1" stroke="#C99A2E" stroke-width="5"/><circle cx="${fx + 23}" cy="-7" r="24" fill="#fff" fill-opacity="0.1" stroke="#C99A2E" stroke-width="5"/>`;
      delante += [-36, -24, -11, 3, 17, 29, 39].map((x, k) => `<circle cx="${x}" cy="${[68, 76, 81, 83, 81, 76, 68][k]}" r="7.5" fill="#FBF7EF"/>`).join("") + `<circle cx="-54" cy="24" r="7" fill="#FBF7EF"/>`;
    } else if (p.peinado === "corto") {
      delante += `<path d="M-64 -16 Q-62 -80 2 -82 Q66 -80 64 -18 Q34 -50 -2 -52 Q-36 -50 -64 -16 Z" fill="${p.pelo}"/>`;
    } else if (p.peinado === "cinta") {
      delante += `<path d="M-64 -16 Q-62 -80 2 -82 Q66 -80 64 -18 Q34 -50 -2 -52 Q-36 -50 -64 -16 Z" fill="${p.pelo}"/><rect x="-66" y="-40" width="132" height="18" rx="9" fill="${p.cinta || "#34C759"}"/>`;
    }
    // capucha de sudadera (EP.ropa: { quien: { capucha: "#color" } }): la parte de atrás va detrás de la cabeza y el borde
    // enmarca la cara, con los cordones; el actor se la quita con «capucha» (claves 1 → 0: se le cae hacia atrás)
    if (p.capucha) {
      const bc = oscurece(p.capucha, 0.72);
      atras = `<g id="${id}-capA"><path d="M-86 50 Q-104 -104 2 -108 Q100 -104 88 44 Q62 74 0 76 Q-62 74 -86 50 Z" fill="${p.capucha}"/></g>` + atras;
      delante += `<g id="${id}-capD"><path d="M-82 34 Q-98 -100 2 -104 Q94 -100 82 28 L64 22 Q70 -64 6 -70 Q-66 -66 -62 30 Z" fill="${p.capucha}"/><path d="M64 22 Q70 -64 6 -70 Q-66 -66 -62 30" stroke="${bc}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M40 60 L44 118 M58 52 L64 112" stroke="#E5E7EB" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="122" r="6" fill="#E5E7EB"/><circle cx="64" cy="116" r="6" fill="#E5E7EB"/></g>`;
    }
    // cascos (EP.ropa: { quien: { cascos: "#color" } }): diadema y dos orejeras
    if (p.cascos) delante += `<path d="M-68 0 Q-74 -104 0 -106 Q74 -104 68 0" stroke="${p.cascos}" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="-90" y="-26" width="34" height="60" rx="14" fill="#111317"/><rect x="56" y="-26" width="34" height="60" rx="14" fill="#111317"/><rect x="-84" y="-14" width="8" height="36" rx="4" fill="${p.cascos}"/><rect x="76" y="-14" width="8" height="36" rx="4" fill="${p.cascos}"/>`;
    // gorro de Navidad (EP.ropa: { quien: { gorroNavidad: true } })
    if (p.gorroNavidad) delante += `<path d="M-62 -46 Q-40 -150 40 -142 Q104 -134 100 -66 Q84 -98 62 -92 Q66 -66 62 -44 Z" fill="#D3262E"/><path d="M44 -122 Q74 -112 62 -92" stroke="#A81B22" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-74" y="-66" width="146" height="36" rx="18" fill="#fff"/><circle cx="100" cy="-58" r="20" fill="#fff"/>`;
    // babero (EP.ropa: { quien: { babero: true } }), atado bajo la barbilla
    if (p.babero) atras += `<path d="M-46 56 H46 Q70 150 0 158 Q-70 150 -46 56 Z" fill="#fff" stroke="#EF4444" stroke-width="7"/><path d="M0 132 q-30 -20 -22 -38 q12 -14 22 4 q10 -18 22 -4 q8 18 -22 38 Z" fill="#EF4444"/>`;
    // gafas de sol (EP.ropa: { quien: { gafasSol: true } }); el actor se las quita en los tramos «sinGafas»
    if (p.gafasSol) delante += `<g id="${id}-gsol"><path d="M-64 -14 L${fx - 50} -14 M${fx + 50} -14 L64 -14" stroke="#111317" stroke-width="5"/><rect x="${fx - 52}" y="-32" width="48" height="38" rx="13" fill="#111317"/><rect x="${fx + 4}" y="-32" width="48" height="38" rx="13" fill="#111317"/><path d="M${fx - 6} -20 h12" stroke="#111317" stroke-width="6"/><path d="M${fx - 42} -22 h16 M${fx + 14} -22 h16" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.45"/></g>`;
    return { atras, delante };
  }
  function oscurece(hex, k) {
    const c = [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  function personaje(id) {
    const p = PJ[id];
    const tib = p.tibia === "piel" ? p.piel : p.pantalon;
    const brazoCol = p.mangaLarga ? p.ropa : p.piel;
    const { atras, delante } = cabezaExtras(id, p);
    const VOL = E3D ? ` filter="url(#vol3d)"` : "";
    // con «chanclas: color», el pie va descalzo sobre una suela fina con tira (el grupo -chan se puede quitar en serie.js)
    const zap = (lado) => p.chanclas
      ? `<g id="${id}-zap${lado}"><path d="M-14 -4 Q-16 14 0 14 L54 14 Q66 14 64 4 Q60 -8 32 -10 L-10 -12 Z" fill="${p.piel}"/><path d="M40 -6 Q48 -10 54 -6 M50 -2 Q58 -6 62 -1" stroke="${oscurece(p.piel, 0.8)}" stroke-width="3" fill="none" stroke-linecap="round"/><g id="${id}-chan${lado}"><rect x="-20" y="12" width="92" height="11" rx="5" fill="${p.chanclas}"/><path d="M44 12 Q36 -4 24 -8 M44 12 Q50 -2 46 -10" stroke="${oscurece(p.chanclas, 0.75)}" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`
      : `<g id="${id}-zap${lado}"><path d="M-18 -8 Q-20 18 0 20 L58 20 Q70 20 68 6 Q64 -10 32 -12 L-12 -14 Z" fill="${p.zapato}"/><rect x="-18" y="14" width="86" height="8" rx="4" fill="${oscurece(p.zapato, 0.7)}"/>${p.raya ? `<path d="M8 2 L40 -2" stroke="${p.raya}" stroke-width="6" stroke-linecap="round"/>` : ""}</g>`;
    const pierna = (lado) =>
      `<g id="${id}-pierna${lado}"><path id="${id}-muslo${lado}" fill="${p.pantalon}"${VOL}/><g id="${id}-esp${lado}"><path id="${id}-tibia${lado}" fill="${tib}"${VOL}/>${zap(lado)}</g></g>`;
    const brazo = (lado) =>
      `<g id="${id}-brazo${lado}"><path id="${id}-hum${lado}" fill="${brazoCol}"${VOL}/>${p.sinMangas ? "" : `<path id="${id}-manga${lado}" fill="${p.ropa}"${VOL}/>`}<g id="${id}-ant${lado}"><path id="${id}-rad${lado}" fill="${p.mangaLarga ? p.ropa : p.piel}"${VOL}/><circle id="${id}-mano${lado}" fill="${p.guantes || p.piel}"${p.guantes ? ` stroke="${oscurece(p.guantes, 0.7)}" stroke-width="6"` : ""}/></g></g>`;
    // estilo «3d» (EP.estilo): ojos grandes con iris de color y brillos, mejillas, volumen en cada pieza y sombra en el suelo
    const ojo = (lado) => E3D
      ? `<g id="${id}-ojo${lado}"><clipPath id="${id}-co${lado}"><ellipse rx="17" ry="21"/></clipPath><ellipse rx="17" ry="21" fill="url(#ojoBlanco)"/><g clip-path="url(#${id}-co${lado})"><g id="${id}-pup${lado}"><circle r="13.5" fill="${p.iris || "#5A3A22"}"/><circle r="9" fill="#fff" opacity="0.12"/><circle r="13.5" fill="none" stroke="#000" stroke-opacity="0.3" stroke-width="2.2"/><circle r="6.8" fill="#0E0E10"/><circle cx="-4.5" cy="-5.5" r="4.6" fill="#fff"/><circle cx="5" cy="4.5" r="2" fill="#fff" opacity="0.85"/></g><path d="M-17 -21 H17 V-11 Q0 -17 -17 -11 Z" fill="#000" opacity="0.12"/></g><path d="M-18 -3 Q-17 -23 0 -23 Q17 -23 18 -3" stroke="#2A1A14" stroke-width="3" fill="none" stroke-linecap="round"/></g>`
      : `<g id="${id}-ojo${lado}"><ellipse rx="13" ry="16" fill="#fff"/><circle id="${id}-pup${lado}" r="7.5" fill="#1B1B1F"/></g>`;
    const ceja = (lado) => `<g id="${id}-ceja${lado}"><rect x="-15" y="-4" width="30" height="${E3D ? 11 : 9}" rx="${E3D ? 5.5 : 4.5}" fill="${p.pelo}"/></g>`;
    const logo = id === "dep" ? `<g id="dep-logo">${txt(0, 14, "IF", 38, C.azulClaro, 900, "middle", 'font-style="italic"')}</g>` : "";
    // cinturón de pesas (EP.ropa: { quien: { cinturon: "#color" } }); el actor se lo quita en los tramos «sinCinturon»
    const cintu = p.cinturon ? `<g id="${id}-cintu"><path id="${id}-cintuB" fill="${p.cinturon}" stroke="${oscurece(p.cinturon, 0.7)}" stroke-width="4"/><path id="${id}-hebilla" fill="none" stroke="#D9DDE3" stroke-width="7" stroke-linejoin="round"/></g>` : "";
    const detalle = id === "flaco" ? `<path id="flaco-detalle" fill="none" stroke="${oscurece(p.ropa, 0.75)}" stroke-width="6" stroke-linecap="round"/>` : "";
    return `<g id="${id}-root">${E3D ? `<ellipse id="${id}-suelo" cx="10" cy="6" rx="${Math.round(100 + 40 * (p.m0 || 0))}" ry="20" fill="#000" opacity="0.4" filter="url(#difu)"/>` : ""}<g id="${id}-cuerpo">${pierna("L")}${pierna("R")}<path id="${id}-pelvis" fill="${p.pantalon}"${VOL}/>${p.falda ? `<path d="M-68 -276 H68 Q84 -190 98 -92 Q0 -70 -98 -92 Q-84 -190 -68 -276 Z" fill="${p.falda}"${VOL}/>` : ""}
    <g id="${id}-superior">${brazo("L")}<path id="${id}-cuello" fill="${p.piel}"/><path id="${id}-tronco" fill="${p.ropa}"${VOL}/>${detalle}${logo}${cintu}${p.dorsal ? `<g transform="translate(6 ${-252 - (198 + 30 * (EP.actores[id]?.m ?? p.m0)) * 0.48})"><rect x="-62" y="-46" width="124" height="96" rx="10" fill="#fff"/><rect x="-62" y="-46" width="124" height="24" rx="10" fill="${C.azul}"/>${txt(0, 40, p.dorsal, 72, C.tinta, 900, "middle", "data-layout-ignore")}</g>` : ""}
    <g id="${id}-cabeza">${E3D ? `<g transform="translate(0 -13) scale(1.2)">` : ""}${atras}<circle r="66" fill="${p.piel}"${VOL}/><circle cx="-52" cy="6" r="14" fill="${oscurece(p.piel, 0.9)}"/><ellipse cx="32" cy="10" rx="10" ry="12" fill="${oscurece(p.piel, 0.88)}"/>
    ${E3D ? `<ellipse cx="-28" cy="22" rx="13" ry="8" fill="#FF6F7D" opacity="0.38"/><ellipse cx="52" cy="22" rx="11" ry="8" fill="#FF6F7D" opacity="0.38"/>` : ""}${ojo("L")}${ojo("R")}${ceja("L")}${ceja("R")}<path id="${id}-boca" fill="#4A1E1E" stroke="#4A1E1E" stroke-width="3" stroke-linejoin="round"/>${E3D ? `<g filter="url(#vol3dS)">${delante}</g></g>` : delante}</g>
    ${brazo("R")}</g></g></g>`;
  }


  // ───────────── piezas de la serie ─────────────
  const E_ = EP.objetos.map((o, i) => ({ ...o, i }));
  const ancho = (s, fs) => s.length * fs * 0.62;
  function bocadilloSVG(o) {
    const fs = o.size || 56;
    const W = Math.max(...o.lineas.map((l) => ancho(l, fs))) + 110,
      Hh = o.lineas.length * (fs + 12) + 56;
    const top = -Hh - 40;
    const lineas = o.lineas.map((l, k) => txt(0, top + 36 + fs * 0.82 + k * (fs + 12), l, fs, k === o.lineas.length - 1 && o.ultimaAzul ? C.azulTxt : C.tinta, 900)).join("");
    const tacha = `<path id="o${o.i}-tacha" d="${o.lineas.map((l, k) => { const y = top + 36 + fs * 0.45 + k * (fs + 12); const w = ancho(l, fs) / 2 + 14; return `M${-w} ${y + 6} L${w} ${y - 6}`; }).join(" ")}" stroke="${C.rojo}" stroke-width="12" stroke-linecap="round" fill="none" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="110"/>`;
    const etq = o.etiqueta ? `<g transform="translate(${-W / 2 + 140} ${top - 4})"><rect x="-120" y="-36" width="240" height="72" rx="36" fill="${C.rojo}"/>${txt(0, 15, o.etiqueta, 42, "#fff", 900)}</g>` : "";
    const sello = o.sello != null ? `<g transform="translate(${W * 0.14} ${top + Hh / 2 + 10})"><g id="o${o.i}-sello" opacity="0"><g transform="rotate(-12)"><rect x="-170" y="-72" width="340" height="144" rx="18" fill="#FFFFFF" fill-opacity="0.82" stroke="${C.rojo}" stroke-width="10"/>${txt(0, 36, "MITO", 104, C.rojo, 900, "middle", 'letter-spacing="6"')}</g></g></g>` : "";
    return `<g id="o${o.i}" opacity="0"><path d="M${-W / 2 + 34} ${top} H${W / 2 - 34} Q${W / 2} ${top} ${W / 2} ${top + 34} V${-74} Q${W / 2} ${-40} ${W / 2 - 34} ${-40} ${o.cola === "der" ? `H${W * 0.16} L${W * 0.2} 0 L${W * 0.0} ${-40}` : `H${-W * 0.05} L${-W * 0.22} 0 L${-W * 0.2} ${-40}`} H${-W / 2 + 34} Q${-W / 2} ${-40} ${-W / 2} ${-74} V${top + 34} Q${-W / 2} ${top} ${-W / 2 + 34} ${top} Z" fill="#fff" filter="url(#sombra)"/>${lineas}${tacha}${etq}${sello}</g>`;
  }
  function nubeSVG(o) {
    const bultos = [[-200, -40, 150], [-60, -150, 170], [120, -130, 160], [240, -10, 140], [90, 100, 150], [-120, 100, 140], [0, 0, 210]];
    const nube = `<g id="o${o.i}-nube"><g filter="url(#sombra)">${bultos.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join("")}</g><circle cx="-170" cy="300" r="38" fill="#fff"/><circle cx="-215" cy="372" r="24" fill="#fff"/></g>`;
    const fx = `<g id="o${o.i}-fx" opacity="0">${[[-150, -40, -30], [150, -50, 30], [-160, 80, -160], [160, 80, 160]].map(([x, y, r]) => `<path d="M${x} ${y} l${f2(Math.cos((r * Math.PI) / 180) * -40)} ${f2(Math.sin((r * Math.PI) / 180) * -40)}" stroke="${C.tinta}" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>`;
    const panza = o.gag === "globo" ? `<ellipse id="o${o.i}-panza" cx="0" cy="0" rx="1" ry="1" fill="${PJ[o.mini].ropa}" stroke="${oscurece(PJ[o.mini].ropa, 0.78)}" stroke-width="6"/><ellipse id="o${o.i}-brillo" cx="0" cy="0" rx="1" ry="1" fill="#fff" opacity="0.35"/>` : "";
    return `<g id="o${o.i}" opacity="0">${nube}${personaje(o.mini)}${panza}${fx}</g>`;
  }
  const f2 = (v) => Math.round(v * 100) / 100;
  function pildoraSVG(o) {
    const fs = o.size || 50;
    const w = o.w || ancho(o.texto, fs) + (o.icono ? 150 : 90);
    const tx = o.icono ? 40 : 0;
    return `<g id="o${o.i}" opacity="0"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="60" fill="${o.fondo || "#fff"}" filter="url(#sombra)"/>${o.icono ? icono(o.icono, -w / 2 + 70, 0, 70, o.color || C.azul) : ""}${txt(tx, fs * 0.36, o.texto, fs, o.tinta || C.tinta, 900)}</g>`;
  }
  function relojSVG(o) {
    return `<g id="o${o.i}" opacity="0"><rect x="-190" y="-62" width="380" height="124" rx="62" fill="${C.tinta}" filter="url(#sombra)"/>${icono("timer", -118, 0, 76, "#F2C230")}<text id="o${o.i}-txt" x="44" y="26" font-family="Inter" font-weight="900" font-size="72" fill="#fff" text-anchor="middle">30:00</text></g>`;
  }
  // vaso de agua (origen abajo en el centro, 170 de alto) con cucharilla; «arena»: polvo sin disolver en el fondo
  const vasoSVG = (arena) => `<rect x="20" y="-215" width="10" height="190" rx="5" fill="#C9CDD3" transform="rotate(10)"/><path d="M-50 -170 L50 -170 L41 0 L-41 0 Z" fill="#E6F3FC" opacity="0.6"/>
    <path d="M-46 -128 L46 -128 L41 -5 L-41 -5 Z" fill="${arena ? "#8CCBF2" : "#B9DDF5"}" opacity="0.85"/>${arena ? `<path d="M-42 -30 Q-20 -44 0 -34 Q22 -46 42 -30 L41 -5 L-41 -5 Z" fill="#F7F3E8"/>${[-28, -12, 6, 22].map((x, k) => `<circle cx="${x}" cy="${-36 - (k % 2) * 6}" r="3.5" fill="#F7F3E8"/>`).join("")}` : ""}
    <path d="M-50 -170 L50 -170 L41 0 L-41 0 Z" fill="none" stroke="#9DBBD2" stroke-width="5" stroke-linejoin="round"/><rect x="-30" y="-160" width="9" height="120" rx="4" fill="#fff" opacity="0.5"/>`;
  // disco de pesas de frente, con centro (cx, cy) y radio R: goma de color, aro, cubo metálico y etiqueta debajo
  const discoFrente = (cx, cy, R, c, cs, kg) => `<g transform="translate(${cx} ${cy})"><circle r="${R}" fill="${c}"/><circle r="${R * 0.82}" fill="none" stroke="${cs}" stroke-width="${R * 0.05}" opacity="0.7"/><circle r="${R * 0.64}" fill="none" stroke="${cs}" stroke-width="${R * 0.03}" opacity="0.5"/>
    <circle r="${R * 0.2}" fill="#C4CBD2" stroke="#7E8791" stroke-width="${R * 0.04}"/><circle r="${R * 0.09}" fill="#111317"/>${txt(0, R * 0.56, kg, R * 0.24, "#fff", 900, "middle", "data-layout-ignore")}</g>`;
  const cacito = (color) => `<path d="M-46 -10 Q-46 40 0 40 Q46 40 46 -10 Z" fill="#F4F5F7" stroke="#C9CDD3" stroke-width="5"/><ellipse cx="0" cy="-12" rx="46" ry="14" fill="${color}"/><rect x="40" y="-22" width="64" height="16" rx="8" fill="#F4F5F7" stroke="#C9CDD3" stroke-width="4"/>`;
  function objetoSVG(o) {
    const items = (arr) => arr.map((s, k) => `<g id="o${o.i}-k${k}" opacity="0">${s}</g>`).join("");
    switch (o.tipo) {
      case "bocadillo": return bocadilloSVG(o);
      case "nube": return nubeSVG(o);
      case "pildora": return pildoraSVG(o);
      case "reloj": return relojSVG(o);
      case "noche": return `<g id="o${o.i}" opacity="0">${icono("moon", 3900, 950, 170, "#F5F0C8")}<g transform="translate(3450 995)"><rect x="-285" y="-125" width="570" height="250" rx="24" fill="#08090B" stroke="#2C3138" stroke-width="8"/>${icono("clock", -175, 0, 110, "#8FD3FF")}${txt(60, 42, o.hora || "3:00", 120, "#fff", 900)}</g></g>`;
      case "zzz": return `<g id="o${o.i}" opacity="0">${items(["Z", "Z", "Z"].map((z) => txt(0, 0, z, 70, "#fff", 900, "middle", `stroke="${C.tinta}" stroke-width="5" paint-order="stroke"`)))}</g>`;
      case "gotas": return `<g id="o${o.i}" opacity="0">${items([icono("drop", 0, 0, 44, "#8FD3FF"), icono("drop", 0, 0, 34, "#8FD3FF")])}</g>`;
      case "rayos": return `<g id="o${o.i}" opacity="0">${items([[-160, -60], [160, -80], [-180, 90], [170, 70]].map(([x, y]) => icono("lightning", x, y, 80, "#FFD23F")))}</g>`;
      case "brillos": return `<g id="o${o.i}" opacity="0">${items([0, 1, 2].map(() => icono("sparkle", 0, 0, 80, "#FFE27A")))}</g>`;
      case "cacitos": return `<g id="o${o.i}" opacity="0">${items(Array.from({ length: o.n || 3 }, () => cacito(o.color || "#E4572E")))}</g>`;
      case "marcador": return `<g id="o${o.i}"/>`;
      case "barra": {
        const disco = (k, r) => `<g id="o${o.i}-d${k}" opacity="0"><rect x="-17" y="${-r}" width="34" height="${2 * r}" rx="8" fill="#111317"/><rect x="-9" y="${-r + 12}" width="18" height="${2 * r - 24}" rx="5" fill="#2E333A"/></g>`;
        return `<g id="o${o.i}" opacity="0"><path id="o${o.i}-bar" d="" stroke="#B9C0C8" stroke-width="16" stroke-linecap="round" fill="none"/>${[0, 1, 2, 3, 4, 5].map((k) => disco(k, k < 2 ? 92 : k < 4 ? 80 : 104)).join("")}</g>`;
      }
      case "barrafija": {
        // barra de dominadas: dos postes desde el suelo y la barra arriba (o.y = altura de la barra, o.w = ancho)
        const x = o.x, y = o.y, w = o.w || 560;
        const poste = (px) => `<rect x="${px - 14}" y="${y - 34}" width="28" height="${1800 - y + 34}" rx="8" fill="#5B636D"/><rect x="${px - 44}" y="1780" width="88" height="20" rx="6" fill="#3A3F47"/>`;
        return `<g id="o${o.i}">${poste(x - w / 2)}${poste(x + w / 2)}<rect x="${x - w / 2 - 12}" y="${y - 10}" width="${w + 24}" height="20" rx="10" fill="#C4CBD2"/><rect x="${x - w / 2 - 12}" y="${y - 10}" width="${w + 24}" height="7" rx="3" fill="#E5E9EE"/></g>`;
      }
      case "barravivo": {
        // barra de dominadas que habla: dos postes, la viga de arriba con la cara (misma cara que el rodillo) y la barra
        // de agarre debajo (o.y = altura de la barra de agarre, o.w = ancho entre postes)
        const x = o.x, y = o.y, w = o.w || 560, c = o.color || "#6B7380", cs = "#1F2329";
        const poste = (px) => `<rect x="${px - 16}" y="${y - 190}" width="32" height="${1800 - y + 190}" rx="8" fill="#5B636D"/><rect x="${px - 48}" y="1780" width="96" height="20" rx="6" fill="#3A3F47"/>`;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov">${poste(x - w / 2)}${poste(x + w / 2)}
          <rect x="${x - w / 2 - 40}" y="${y - 200}" width="${w + 80}" height="150" rx="22" fill="${c}"/><rect x="${x - w / 2 - 30}" y="${y - 192}" width="${w + 60}" height="14" rx="7" fill="#fff" opacity="0.18"/>
          <rect x="${x - w / 2 - 14}" y="${y - 10}" width="${w + 28}" height="20" rx="10" fill="#C4CBD2"/><rect x="${x - w / 2 - 14}" y="${y - 10}" width="${w + 28}" height="7" rx="3" fill="#E5E9EE"/>
          ${[-1, 1].map((k) => `<rect x="${x + k * (w / 2 - 60) - 40}" y="${y - 10}" width="80" height="20" rx="8" fill="#2A2E35"/>`).join("")}
          <g transform="translate(${x} ${y - 186})"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="30" ry="4" fill="#0B1533"/>
          </g></g>
        </g></g>`;
      }
      case "cinta": {
        const x = o.x;
        let rayas = "";
        for (let k = -8; k < 14; k++) rayas += `<rect x="${x - 320 + k * 60}" y="1738" width="26" height="12" fill="#3A3F47"/>`;
        return `<g id="o${o.i}" opacity="0"><rect x="${x - 340}" y="1730" width="680" height="60" rx="20" fill="#24282E"/><clipPath id="clip-cinta${o.i}"><rect x="${x - 320}" y="1734" width="640" height="20"/></clipPath><rect x="${x - 320}" y="1734" width="640" height="20" fill="#14171B"/><g clip-path="url(#clip-cinta${o.i})"><g id="o${o.i}-cinta">${rayas}</g></g><rect x="${x + 250}" y="1330" width="22" height="420" rx="8" fill="#3A3F47"/><rect x="${x + 180}" y="1300" width="160" height="70" rx="14" fill="#24282E"/><rect x="${x + 196}" y="1314" width="128" height="40" rx="8" fill="#3CFF8F" opacity="0.65"/><rect x="${x + 60}" y="1400" width="220" height="16" rx="8" fill="#3A3F47"/></g>`;
      }
      case "pulgares": return `<g id="o${o.i}" opacity="0">${items(o.puntos.map(() => `<circle r="64" fill="#fff" filter="url(#sombra)"/>${icono("thumbs-up", 0, 0, 80, C.verde)}`))}</g>`;
      case "estelas": return `<g id="o${o.i}" opacity="0">${[0, 1, 2, 3].map((k) => `<rect x="${-40 - k * 30}" y="${k * 90}" width="${180 - k * 20}" height="12" rx="6" fill="#fff" opacity="${0.5 - k * 0.08}"/>`).join("")}</g>`;
      case "prop": {
        const que = {
          movil: `<rect x="-28" y="-54" width="56" height="104" rx="12" fill="#111"/><rect x="-22" y="-46" width="44" height="82" rx="6" fill="#3D7BD9"/><rect x="-16" y="-38" width="32" height="8" rx="4" fill="#fff" opacity="0.8"/><rect x="-16" y="-24" width="24" height="6" rx="3" fill="#fff" opacity="0.6"/>`,
          batido: `<rect x="-30" y="-120" width="60" height="120" rx="12" fill="${C.azul}"/><rect x="-34" y="-138" width="68" height="26" rx="8" fill="#111317"/><rect x="-6" y="-156" width="12" height="22" rx="4" fill="#111317"/>${txt(0, -48, "IF", 30, "#fff", 900, "middle", 'font-style="italic" data-layout-ignore')}`,
          // bastón de madera (origen = el puño; la contera llega al suelo con la postura «baston»)
          baston: `<path d="M0 250 L0 -6 Q0 -42 30 -42 Q60 -42 60 -12" stroke="#6B4423" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-3 240 L-3 -4" stroke="#8A5A33" stroke-width="4" stroke-linecap="round"/><rect x="-9" y="244" width="18" height="14" rx="5" fill="#1F2329"/>`,
          bolsa: `<path d="M-30 0 Q-30 -40 0 -40 Q30 -40 30 0" stroke="#1A1C20" stroke-width="8" fill="none"/><rect x="-70" y="0" width="140" height="150" rx="10" fill="#121418"/><rect x="-70" y="0" width="140" height="14" fill="${C.azul}"/>${logo(0, 80, 54)}`,
          maleta: `<path d="M-26 0 L-26 -26 L26 -26 L26 0" stroke="#1A1C20" stroke-width="10" fill="none"/><rect x="-110" y="0" width="220" height="250" rx="22" fill="#D97706"/><rect x="-110" y="40" width="220" height="14" fill="#9A5A06"/><rect x="-110" y="190" width="220" height="14" fill="#9A5A06"/><circle cx="-80" cy="250" r="14" fill="#1A1C20"/><circle cx="80" cy="250" r="14" fill="#1A1C20"/>`,
          taza: `<path d="M30 -52 Q62 -50 60 -26 Q58 -6 30 -12" stroke="#F4F5F7" stroke-width="11" fill="none"/><rect x="-36" y="-72" width="72" height="80" rx="14" fill="#F4F5F7"/><rect x="-36" y="-72" width="72" height="14" rx="7" fill="#5B3A29"/><rect x="-24" y="-40" width="48" height="10" rx="5" fill="${C.azul}"/><path d="M-12 -86 Q-22 -104 -10 -120 M8 -86 Q-2 -104 10 -122" stroke="#C9CED6" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>`,
          mancuerna: `<rect x="-36" y="-6" width="72" height="12" rx="6" fill="#9AA3AD"/><rect x="-52" y="-24" width="18" height="48" rx="6" fill="#111317"/><rect x="34" y="-24" width="18" height="48" rx="6" fill="#111317"/>`,
          // maleta abierta en dos piezas: la tapa (detrás de lo que se mete) y la caja (delante)
          maletaTapa: `<g transform="skewX(-6)"><rect x="-110" y="-150" width="220" height="200" rx="22" fill="#B86305"/><rect x="-94" y="-134" width="188" height="168" rx="14" fill="#8A4A04"/><rect x="-94" y="-70" width="188" height="10" fill="#6E3B03"/></g><rect x="-104" y="40" width="208" height="40" rx="10" fill="#3A2206"/>`,
          maletaCaja: `<rect x="-110" y="60" width="220" height="190" rx="22" fill="#D97706"/><path d="M-96 66 Q-66 36 -36 66 Z" fill="#1D6BFF"/><path d="M34 66 Q64 40 96 66 Z" fill="#E85D75"/><rect x="-110" y="190" width="220" height="14" fill="#9A5A06"/><circle cx="-80" cy="250" r="14" fill="#1A1C20"/><circle cx="80" cy="250" r="14" fill="#1A1C20"/>`,
          // báscula de cocina sujeta por debajo, con «3» en verde en la pantalla
          // báscula de baño en el suelo (origen abajo en el centro), con la pantalla en reposo (rayitas)
          basculaSuelo: `<ellipse cx="0" cy="2" rx="112" ry="10" fill="#000" opacity="0.25"/><rect x="-104" y="-32" width="208" height="32" rx="12" fill="#E9ECEF" stroke="#AEB6BF" stroke-width="4"/><rect x="-96" y="-30" width="192" height="8" rx="4" fill="#fff" opacity="0.7"/><rect x="-40" y="-26" width="80" height="20" rx="5" fill="#1B2430"/>${[-26, -8, 10].map((x) => `<rect x="${x}" y="-17" width="${x === 10 ? 8 : 14}" height="4" rx="2" fill="#3CFF8F"/>`).join("")}<circle cx="5" cy="-10" r="2" fill="#3CFF8F"/>`,
          bascula: `<rect x="-100" y="-62" width="200" height="14" rx="7" fill="#C9CDD3"/><rect x="-92" y="-50" width="184" height="50" rx="12" fill="#F4F5F7" stroke="#C9CDD3" stroke-width="4"/><rect x="-42" y="-42" width="84" height="34" rx="6" fill="#1B2430"/><path d="M-14 -36 H6 V-25 H-8 M6 -25 V-14 H-14" stroke="#3CFF8F" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-15" r="3" fill="#3CFF8F"/>`,
          vaso: vasoSVG(false),
          // vaso de leche: el mismo vaso, con leche
          vasoLeche: vasoSVG(false).replace("#B9DDF5", "#FAFAF5"),
          // vaso de agua con cubitos de hielo
          vasoHielo: vasoSVG(false) + [[-20, -112, -12], [14, -98, 14], [-8, -66, 6]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="#F4FBFF" stroke="#8FB5D3" stroke-width="3.5" opacity="0.95"/><rect x="-10" y="-11" width="9" height="9" rx="3" fill="#fff"/></g>`).join(""),
          // balda de madera en la pared (origen arriba en el centro, 1100 de ancho), con dos escuadras
          // botella de agua del gym: cuerpo translúcido con agua, tapón de color (o.color) con boquilla y asa
          botellaGym: `<path d="M-38 -172 Q-38 -186 -24 -190 L24 -190 Q38 -186 38 -172 L36 -10 Q36 0 26 0 L-26 0 Q-36 0 -36 -10 Z" fill="#E6F3FC" opacity="0.55"/><path d="M-35 -118 L35 -118 L34 -10 Q34 -3 26 -3 L-26 -3 Q-34 -3 -34 -10 Z" fill="#B9DDF5" opacity="0.85"/><rect x="-36" y="-92" width="72" height="9" rx="4" fill="#9DBBD2" opacity="0.6"/><rect x="-36" y="-70" width="72" height="9" rx="4" fill="#9DBBD2" opacity="0.6"/><path d="M-38 -172 Q-38 -186 -24 -190 L24 -190 Q38 -186 38 -172 L36 -10 Q36 0 26 0 L-26 0 Q-36 0 -36 -10 Z" fill="none" stroke="#9DBBD2" stroke-width="5" stroke-linejoin="round"/><rect x="-26" y="-176" width="8" height="140" rx="4" fill="#fff" opacity="0.5"/><path d="M30 -212 Q66 -226 56 -252" stroke="#111317" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-42" y="-220" width="84" height="34" rx="10" fill="${o.color || "#1D6BFF"}"/><rect x="-10" y="-248" width="20" height="32" rx="6" fill="#111317"/>`,
          balda:`<rect x="-560" y="34" width="1120" height="14" fill="#000" opacity="0.18"/><path d="M-430 30 L-430 120 L-350 30 Z" fill="#8A5B3A"/><path d="M430 30 L430 120 L350 30 Z" fill="#8A5B3A"/><rect x="-550" y="0" width="1100" height="30" rx="6" fill="#B07A52"/><rect x="-550" y="24" width="1100" height="8" fill="#8A5B3A"/>`,
          // chancla suelta (origen abajo en el centro, de lado, la puntera a la derecha)
          chancla: `<rect x="-50" y="-11" width="100" height="11" rx="5" fill="#F59E0B"/><path d="M-50 -6 L50 -6" stroke="#B86E00" stroke-width="3"/><path d="M28 -11 Q12 -46 -10 -11" stroke="#B86E00" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M28 -11 Q30 -30 22 -36" stroke="#B86E00" stroke-width="7" fill="none" stroke-linecap="round"/>`,
          // saco de boxeo colgado (origen = el enganche del techo; cadena de 120 y saco de 190 × 540 debajo). Con rot
          // (grados) se balancea sobre el enganche: negativo, el saco se va a la derecha
          saco: `<rect x="-70" y="-14" width="140" height="18" rx="6" fill="#1B2028"/>${[-46, 0, 46].map((dx) => `<line x1="0" y1="0" x2="${dx}" y2="120" stroke="#9AA3AD" stroke-width="7" stroke-linecap="round"/>`).join("")}<rect x="-70" y="112" width="140" height="22" rx="8" fill="#1B2028"/><rect x="-95" y="128" width="190" height="540" rx="44" fill="#C62828"/><rect x="-95" y="128" width="190" height="64" rx="30" fill="#1B2028"/><rect x="-95" y="604" width="190" height="64" rx="30" fill="#1B2028"/><rect x="-66" y="210" width="30" height="370" rx="15" fill="#fff" opacity="0.16"/><rect x="-95" y="380" width="190" height="16" fill="#8E1B1B" opacity="0.6"/>`,
          // vaso de zumo de naranja: el mismo vaso, naranja, con una rodaja en el borde
          vasoZumo: vasoSVG(false).replace("#B9DDF5", "#FFA62B").replace('opacity="0.85"', 'opacity="0.95"') +
            `<g transform="translate(-44 -172)"><path d="M-34 0 A34 34 0 0 1 34 0 Z" fill="#FFB547" stroke="#F08A00" stroke-width="6" stroke-linejoin="round"/>${[-50, -90, -130].map((a) => `<line x1="0" y1="-3" x2="${(26 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" y2="${(26 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="#FFE2A8" stroke-width="4"/>`).join("")}</g>`,
          // tarrina de yogur abierta (origen abajo en el centro, 120 de alto), con la tapa levantada
          yogur: `<ellipse cx="0" cy="2" rx="78" ry="8" fill="#000" opacity="0.2"/><path d="M-70 -120 L70 -120 L56 0 L-56 0 Z" fill="#F4F6F8" stroke="#C9CED6" stroke-width="5" stroke-linejoin="round"/><path d="M-65.8 -84 L65.8 -84 L61.1 -44 L-61.1 -44 Z" fill="#E85D75"/><circle cx="-24" cy="-64" r="9" fill="#fff" opacity="0.8"/><circle cx="4" cy="-62" r="7" fill="#fff" opacity="0.8"/><circle cx="28" cy="-66" r="9" fill="#fff" opacity="0.8"/><path d="M30 -124 Q70 -200 118 -170 L66 -118 Z" fill="#C9CED6" stroke="#9AA3AD" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="-120" rx="70" ry="16" fill="#FAFAF5" stroke="#C9CED6" stroke-width="5"/>`,
          // bol de cereales con leche (origen abajo en el centro, 112 de alto)
          bolCereales: `<ellipse cx="0" cy="2" rx="104" ry="9" fill="#000" opacity="0.2"/><path d="M-116 -92 Q-110 0 0 0 Q110 0 116 -92 Z" fill="#2FB36C"/><path d="M-100 -40 Q0 -20 100 -40" stroke="#1E7A48" stroke-width="8" fill="none"/><ellipse cx="0" cy="-92" rx="116" ry="22" fill="#FAFAF5" stroke="#1E7A48" stroke-width="5"/>${[[-70, -96], [-34, -102], [4, -94], [40, -100], [76, -94], [-50, -86], [20, -86], [58, -86], [-12, -108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#E8A93B" stroke="#B9771E" stroke-width="4"/><circle cx="${x}" cy="${y}" r="4" fill="#B9771E"/>`).join("")}`,
          // sartén con tortilla en el fuego (origen abajo en el centro, 50 de alto, mango a la derecha)
          sarten: `<ellipse cx="0" cy="2" rx="120" ry="9" fill="#000" opacity="0.2"/><rect x="100" y="-44" width="150" height="22" rx="11" fill="#111317"/><path d="M-124 -50 L124 -50 L106 0 L-106 0 Z" fill="#2A2E35"/><ellipse cx="0" cy="-50" rx="124" ry="24" fill="#1A1C20"/><ellipse cx="0" cy="-54" rx="102" ry="18" fill="#F7C948"/><ellipse cx="-30" cy="-58" rx="18" ry="5" fill="#D99A2B"/><ellipse cx="34" cy="-52" rx="14" ry="4" fill="#D99A2B"/><ellipse cx="6" cy="-62" rx="10" ry="3" fill="#D99A2B"/>`,
          // micro de karaoke en su pie (origen abajo en el centro, 300 de alto); el micro mira a la izquierda
          micro: `<ellipse cx="0" cy="-8" rx="62" ry="14" fill="#111317"/><rect x="-7" y="-236" width="14" height="230" rx="7" fill="#6B7280"/><g transform="translate(0 -244) rotate(-35)"><rect x="-13" y="0" width="26" height="74" rx="10" fill="#1F2937"/><ellipse cx="0" cy="-10" rx="28" ry="32" fill="#C9CED6" stroke="#6B7280" stroke-width="5"/><path d="M-20 -22 H20 M-26 -8 H26 M-20 6 H20" stroke="#6B7280" stroke-width="4"/></g>`,
          vasoArena: vasoSVG(true),
          // vaso de agua con gas: el mismo vaso, con burbujas; «vasoEspuma», además, con la espuma rebosando por el borde
          vasoGas: vasoSVG(false) + `${[[-24, -30, 6], [10, -48, 5], [-6, -80, 4], [22, -96, 6], [-28, -104, 4], [4, -116, 3], [30, -60, 4], [-14, -52, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.5" opacity="0.9"/>`).join("")}`,
          // el cacito de la creatina, suelto (origen abajo en el centro) y la esponja de fregar (amarilla, con estropajo verde)
          cacitoSuelto: `<g transform="translate(0 -52) scale(1.3)"><path d="M-46 -10 Q-46 40 0 40 Q46 40 46 -10 Z" fill="#F4F5F7" stroke="#7E8791" stroke-width="6"/><ellipse cx="0" cy="-12" rx="46" ry="14" fill="#E6E9ED" stroke="#7E8791" stroke-width="4"/><rect x="40" y="-22" width="64" height="16" rx="8" fill="#F4F5F7" stroke="#7E8791" stroke-width="5"/></g>`,
          esponja: `<rect x="-78" y="-58" width="156" height="58" rx="14" fill="#FFD23F" stroke="#D9A90F" stroke-width="5"/><circle cx="-40" cy="-30" r="6" fill="#E8B90F"/><circle cx="12" cy="-22" r="5" fill="#E8B90F"/><circle cx="44" cy="-36" r="6" fill="#E8B90F"/><rect x="-78" y="-82" width="156" height="28" rx="9" fill="#22A06B" stroke="#157A4F" stroke-width="5"/>${[[-60, -102, 12], [-30, -118, 9], [6, -106, 14], [40, -124, 9], [66, -100, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#BFD3E6" stroke-width="3" opacity="0.95"/>`).join("")}`,
          // silla de madera de perfil (el respaldo a la izquierda; el asiento arriba en -150, de -80 a 80)
          silla: `<ellipse cx="0" cy="2" rx="110" ry="8" fill="#000" opacity="0.22"/><rect x="-76" y="-136" width="16" height="136" rx="5" fill="#8A5B33"/><rect x="58" y="-136" width="16" height="136" rx="5" fill="#8A5B33"/><rect x="-64" y="-60" width="126" height="10" rx="4" fill="#7A4A24"/><rect x="-84" y="-340" width="18" height="200" rx="6" fill="#8A5B33"/><rect x="-92" y="-330" width="30" height="96" rx="10" fill="${o.color || "#C8955C"}" stroke="#7A4A24" stroke-width="4"/><rect x="-84" y="-152" width="168" height="22" rx="8" fill="${o.color || "#C8955C"}" stroke="#7A4A24" stroke-width="4"/>`,
          // silla de oficina con ruedas, de perfil (el respaldo a la izquierda; el asiento arriba en -160)
          sillaRuedas: `<ellipse cx="0" cy="2" rx="110" ry="8" fill="#000" opacity="0.22"/><path d="M-84 -20 L0 -44 L84 -20" stroke="#9AA3AD" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-84" cy="-12" r="12" fill="#111317"/><circle cx="84" cy="-12" r="12" fill="#111317"/><circle cx="0" cy="-12" r="12" fill="#111317"/><rect x="-9" y="-128" width="18" height="88" rx="6" fill="#9AA3AD"/><rect x="-22" y="-132" width="44" height="14" rx="5" fill="#2A2F37"/><path d="M-70 -150 L-92 -250" stroke="#9AA3AD" stroke-width="14" stroke-linecap="round"/><rect x="-116" y="-372" width="44" height="140" rx="20" fill="${o.color || "#3B82F6"}" stroke="#1E3A8A" stroke-width="5"/><rect x="-86" y="-162" width="172" height="34" rx="14" fill="${o.color || "#3B82F6"}" stroke="#1E3A8A" stroke-width="5"/><rect x="-76" y="-158" width="150" height="7" rx="3" fill="#fff" opacity="0.12"/>`,
          // bol de avena (como el de cereales, azul): los copos por encima; «bolAvenaMonte», con una montaña de polvo blanco
          bolAvena: `<ellipse cx="0" cy="2" rx="104" ry="9" fill="#000" opacity="0.2"/><path d="M-116 -92 Q-110 0 0 0 Q110 0 116 -92 Z" fill="#3B82F6"/><path d="M-100 -40 Q0 -20 100 -40" stroke="#1E40AF" stroke-width="8" fill="none"/><ellipse cx="0" cy="-92" rx="116" ry="22" fill="#E9D3A8" stroke="#1E40AF" stroke-width="5"/>${[[-74, -94], [-40, -100], [-6, -92], [30, -100], [66, -94], [-52, -86], [14, -86], [48, -87], [-20, -104], [84, -90]].map(([x, y], k) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="#D4B27A" stroke="#A9834A" stroke-width="3" transform="rotate(${(k * 37) % 60 - 30} ${x} ${y})"/>`).join("")}`,
          bolAvenaMonte: `<ellipse cx="0" cy="2" rx="104" ry="9" fill="#000" opacity="0.2"/><path d="M-116 -92 Q-110 0 0 0 Q110 0 116 -92 Z" fill="#3B82F6"/><path d="M-100 -40 Q0 -20 100 -40" stroke="#1E40AF" stroke-width="8" fill="none"/><ellipse cx="0" cy="-92" rx="116" ry="22" fill="#E9D3A8" stroke="#1E40AF" stroke-width="5"/><path d="M-98 -94 Q-60 -150 -20 -200 Q0 -222 20 -200 Q60 -150 98 -94 Q0 -78 -98 -94 Z" fill="#FAFAFA" stroke="#C9CED6" stroke-width="5"/><path d="M-40 -150 Q-10 -170 10 -196" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.9"/>`,
          // cubo de tiza (magnesio) en su pie, a la altura de las manos: el cubo arriba, de -292 a -196, lleno de polvo blanco
          // tableta apaisada en su soporte (origen abajo en el centro): en la pantalla, de noche, la luna y un bote vacío
          // (la peli de miedo del cap. 36 de El Armario)
          tabletPeli: `<ellipse cx="0" cy="0" rx="70" ry="8" fill="#000" opacity="0.3"/><path d="M-46 0 L46 0 L16 -44 L-16 -44 Z" fill="#2A2E35"/><rect x="-172" y="-262" width="344" height="226" rx="20" fill="#111317"/><rect x="-158" y="-248" width="316" height="198" rx="8" fill="#13224A"/><circle cx="92" cy="-206" r="22" fill="#F5F0C8"/><circle cx="102" cy="-212" r="18" fill="#13224A"/><rect x="-158" y="-92" width="316" height="42" fill="#0A1128"/><rect x="-46" y="-196" width="92" height="22" rx="7" fill="#2B3B66"/><rect x="-40" y="-176" width="80" height="96" rx="14" fill="none" stroke="#A9BCE6" stroke-width="5" stroke-dasharray="10 7"/><rect x="-158" y="-248" width="316" height="60" fill="#8FB4FF" opacity="0.08"/><circle cx="0" cy="-30" r="3" fill="#2A2E35"/>`,
          cuboTiza: `<ellipse cx="0" cy="2" rx="90" ry="8" fill="#000" opacity="0.22"/><rect x="-76" y="-14" width="152" height="14" rx="7" fill="#3A414B"/><rect x="-16" y="-200" width="32" height="190" fill="#5B636D"/><path d="M-80 -292 L80 -292 L64 -196 L-64 -196 Z" fill="#1D6BFF" stroke="#1E40AF" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="-292" rx="80" ry="15" fill="#F4F5F7" stroke="#1E40AF" stroke-width="5"/><rect x="-40" y="-312" width="34" height="24" rx="6" fill="#FFFFFF" stroke="#D9DDE3" stroke-width="3" transform="rotate(-12 -23 -300)"/><rect x="10" y="-308" width="28" height="20" rx="5" fill="#FFFFFF" stroke="#D9DDE3" stroke-width="3" transform="rotate(10 24 -298)"/><path d="M-60 -250 H60" stroke="#fff" stroke-width="8" opacity="0.25"/>`,
          vasoEspuma: vasoSVG(false) + `${[[-24, -30, 6], [10, -48, 5], [-6, -80, 4], [22, -96, 6], [-28, -104, 4], [4, -116, 3], [30, -60, 4], [-14, -52, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.5" opacity="0.9"/>`).join("")}<path d="M-50 -165 Q-60 -128 -53 -106 Q-46 -96 -44 -110 L-46 -160 Z" fill="#FAFAF5" stroke="#D5DCE3" stroke-width="3"/><path d="M48 -160 Q60 -120 54 -94 Q47 -84 45 -98 L44 -160 Z" fill="#FAFAF5" stroke="#D5DCE3" stroke-width="3"/><path d="M-60 -160 Q-72 -190 -42 -198 Q-38 -228 -6 -218 Q14 -240 38 -216 Q68 -216 62 -188 Q76 -168 54 -156 Z" fill="#FAFAF5" stroke="#D5DCE3" stroke-width="4"/><circle cx="-20" cy="-200" r="7" fill="#fff"/><circle cx="18" cy="-210" r="5" fill="#fff"/>`,
          // altavoz portátil con asa (se coge como la bolsa: el asa llega a y −40; el cuerpo, de 0 a 130)
          altavoz: `<path d="M-30 0 Q-30 -40 0 -40 Q30 -40 30 0" stroke="#1A1C20" stroke-width="8" fill="none"/><rect x="-60" y="0" width="120" height="130" rx="18" fill="#111317"/><circle cx="0" cy="46" r="30" fill="#2A2E35" stroke="#4B5563" stroke-width="5"/><circle cx="0" cy="46" r="11" fill="#6B7280"/><circle cx="0" cy="102" r="16" fill="#2A2E35" stroke="#4B5563" stroke-width="4"/><rect x="-46" y="8" width="22" height="6" rx="3" fill="#22D3EE"/>`,
          // ropa colgada de una barra (origen = la barra, en el centro): toalla, sudadera y mochila
          toallaColgada: `<rect x="-54" y="-6" width="112" height="150" rx="10" fill="#D5DAE0"/><rect x="-62" y="-4" width="124" height="196" rx="12" fill="#F4F6F8" stroke="#C9CED6" stroke-width="4"/><rect x="-62" y="150" width="124" height="16" fill="${o.color || "#1D6BFF"}"/><rect x="-66" y="-18" width="132" height="28" rx="14" fill="#E9ECEF" stroke="#C9CED6" stroke-width="4"/>`,
          sudaderaColgada: `<rect x="-118" y="6" width="34" height="196" rx="14" fill="${o.colorOscuro || "#6D28D9"}"/><rect x="84" y="6" width="34" height="196" rx="14" fill="${o.colorOscuro || "#6D28D9"}"/><rect x="-96" y="0" width="192" height="220" rx="22" fill="${o.color || "#8B5CF6"}"/><rect x="-54" y="128" width="108" height="56" rx="18" fill="${o.colorOscuro || "#6D28D9"}"/><rect x="-24" y="14" width="6" height="60" rx="3" fill="#F4F6F8"/><rect x="18" y="14" width="6" height="60" rx="3" fill="#F4F6F8"/><rect x="-104" y="-18" width="208" height="30" rx="15" fill="${o.colorOscuro || "#6D28D9"}"/>`,
          mochilaColgada: `<rect x="-46" y="-18" width="20" height="70" rx="10" fill="#111317"/><rect x="26" y="-18" width="20" height="70" rx="10" fill="#111317"/><rect x="-72" y="34" width="144" height="176" rx="44" fill="${o.color || "#F97316"}"/><rect x="-52" y="118" width="104" height="70" rx="20" fill="${o.colorOscuro || "#C2410C"}"/><path d="M-46 136 H46" stroke="#111317" stroke-width="5" stroke-linecap="round"/><rect x="-60" y="50" width="120" height="10" rx="5" fill="#fff" opacity="0.2"/>`,
          // esterilla de yoga extendida en el suelo (origen abajo en el centro), con el extremo un poco enrollado
          esterillaYoga: `<ellipse cx="0" cy="2" rx="236" ry="7" fill="#000" opacity="0.22"/><rect x="-230" y="-14" width="460" height="14" rx="7" fill="${o.color || "#8B5CF6"}"/><rect x="-224" y="-13" width="448" height="4" rx="2" fill="#fff" opacity="0.28"/><circle cx="222" cy="-17" r="17" fill="${o.color || "#8B5CF6"}"/><circle cx="222" cy="-17" r="8" fill="#000" opacity="0.18"/>`,
          // toalla doblada (origen abajo en el centro), para dejarla en una encimera o un banco
          toallaDoblada: `<ellipse cx="0" cy="2" rx="78" ry="6" fill="#000" opacity="0.2"/><rect x="-72" y="-46" width="144" height="46" rx="12" fill="#F4F6F8" stroke="#C9CED6" stroke-width="4"/><rect x="-72" y="-32" width="144" height="9" fill="${C.azul}"/><path d="M-60 -10 H60" stroke="#C9CED6" stroke-width="4" stroke-linecap="round"/><rect x="-64" y="-66" width="128" height="22" rx="9" fill="#F4F6F8" stroke="#C9CED6" stroke-width="4"/>`,
          // bote de cápsulas y tres cápsulas sueltas en la encimera (origen abajo en el centro)
          capsulas: `<ellipse cx="0" cy="2" rx="170" ry="8" fill="#000" opacity="0.2"/><rect x="-160" y="-130" width="92" height="130" rx="14" fill="#C2410C"/><rect x="-166" y="-158" width="104" height="34" rx="8" fill="#F4F5F7"/><rect x="-150" y="-96" width="72" height="56" rx="6" fill="#FFF7ED"/><rect x="-140" y="-82" width="52" height="8" rx="4" fill="#C2410C" opacity="0.5"/><rect x="-140" y="-66" width="36" height="8" rx="4" fill="#C2410C" opacity="0.5"/>${[[-14, -4], [58, 9], [126, -7]].map(([x, r]) => `<g transform="translate(${x} -16) rotate(${r})"><rect x="-36" y="-15" width="72" height="30" rx="15" fill="#F4F5F7"/><path d="M0 -15 H21 A15 15 0 0 1 21 15 H0 Z" fill="#E4572E"/><rect x="-26" y="-9" width="40" height="6" rx="3" fill="#fff" opacity="0.6"/></g>`).join("")}`,
          // fregona: el palo baja desde la mano hasta el suelo (o.largo, en unidades del personaje)
          fregona: `<rect x="-8" y="-90" width="16" height="${(o.largo || 300) + 94}" rx="8" fill="#3D7BD9"/><rect x="-50" y="${(o.largo || 300) - 6}" width="100" height="22" rx="9" fill="#6B7280"/>${[-42, -26, -10, 6, 22, 38].map((x, k) => `<rect x="${x - 2}" y="${(o.largo || 300) + 10}" width="14" height="${30 + (k % 2) * 10}" rx="7" fill="#E5E7EB"/>`).join("")}`,
          // fuente de agua del gym (origen abajo en el centro): pie de acero, pila arriba (a la altura de la cintura) y grifo
          fuente: `<ellipse cx="0" cy="2" rx="100" ry="8" fill="#000" opacity="0.22"/><rect x="-70" y="-20" width="140" height="20" rx="6" fill="#6B7280"/><rect x="-45" y="-362" width="90" height="344" fill="#9AA3AD"/><rect x="-45" y="-362" width="18" height="344" fill="#B8C0C8"/><circle cx="0" cy="-220" r="32" fill="${C.azul}"/><path d="M0 -244 Q19 -216 19 -207 A19 19 0 0 1 -19 -207 Q-19 -216 0 -244 Z" fill="#fff"/><rect x="-124" y="-412" width="248" height="58" rx="24" fill="#D5DAE0"/><rect x="-124" y="-372" width="248" height="18" rx="9" fill="#AEB6BF"/><ellipse cx="0" cy="-405" rx="98" ry="11" fill="#4B5563"/><rect x="-14" y="-440" width="28" height="36" rx="8" fill="#6B7280"/><circle cx="0" cy="-383" r="11" fill="${C.azul}"/>`,
          // tarta de cumpleaños con tres velas encendidas (origen abajo en el centro), para una encimera o una balda
          tarta: `<ellipse cx="0" cy="2" rx="122" ry="8" fill="#000" opacity="0.2"/><rect x="-118" y="-12" width="236" height="14" rx="7" fill="#E5E7EB"/><rect x="-96" y="-94" width="192" height="84" rx="14" fill="#D9A86C"/><rect x="-96" y="-58" width="192" height="12" fill="#F4E3C3"/><path d="M-96 -80 Q-96 -98 -78 -98 H78 Q96 -98 96 -80 V-72 Q82 -56 68 -72 Q54 -56 40 -72 Q26 -56 12 -72 Q-2 -56 -16 -72 Q-30 -56 -44 -72 Q-58 -56 -72 -72 Q-86 -58 -96 -72 Z" fill="#FFF7ED"/>${[[-48, C.azul], [0, "#EC4899"], [48, "#16A34A"]].map(([x, c]) => `<rect x="${x - 6}" y="-138" width="12" height="42" rx="4" fill="${c}"/><path d="M${x} -164 Q${x + 10} -150 ${x} -140 Q${x - 10} -150 ${x} -164 Z" fill="#F59E0B"/><circle cx="${x}" cy="-148" r="3.5" fill="#FDE68A"/>`).join("")}`,
          // el chorrito de la fuente (mismo origen que «fuente»): sale del grifo y cae hacia la derecha
          chorro: `<path d="M-2 -440 Q8 -506 40 -452" stroke="#7DD3FC" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-2 -440 Q8 -500 36 -456" stroke="#E0F2FE" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="48" cy="-436" r="5" fill="#7DD3FC"/><circle cx="56" cy="-420" r="4" fill="#7DD3FC"/>`,
          toalla: `<path d="M-70 -30 Q0 30 70 -30 L82 40 Q70 70 56 40 L50 0 Q0 40 -50 0 L-56 40 Q-70 70 -82 40 Z" fill="#F4F6F8" stroke="#C9CED6" stroke-width="5"/><path d="M-62 30 h20 M42 30 h20" stroke="${C.azul}" stroke-width="8"/>`,
          // cuchara en la mano (origen = el puño, el mango hacia arriba y el cazo arriba del todo); «cucharaLlena», con
          // crema de cacahuete en el cazo
          cuchara: `<rect x="-5" y="-62" width="10" height="74" rx="5" fill="#C9CDD3" stroke="#8E97A1" stroke-width="3"/><ellipse cx="0" cy="-78" rx="16" ry="21" fill="#D5DAE0" stroke="#8E97A1" stroke-width="4"/>`,
          cucharaLlena: `<rect x="-5" y="-62" width="10" height="74" rx="5" fill="#C9CDD3" stroke="#8E97A1" stroke-width="3"/><ellipse cx="0" cy="-78" rx="16" ry="21" fill="#D5DAE0" stroke="#8E97A1" stroke-width="4"/><path d="M-17 -80 Q-18 -104 0 -106 Q20 -104 17 -80 Q0 -72 -17 -80 Z" fill="#C68B4E" stroke="#8A5B2E" stroke-width="3"/><ellipse cx="-5" cy="-96" rx="5" ry="3" fill="#E8B57E"/>`,
        }[o.que];
        return `<g id="o${o.i}" opacity="0">${que}</g>`;
      }
      case "cocina": {
        const x0 = o.x;
        let azulejos = "";
        for (let y = 1188; y < 1500; y += 52) for (let x = x0 + 80; x < x0 + 1380; x += 52) azulejos += `<rect x="${x + 2}" y="${y + 2}" width="48" height="48" rx="4" fill="#3E4A5C"/>`;
        let tablas = "";
        for (let x = x0; x < x0 + 1800; x += 150) tablas += `<rect x="${x}" y="1804" width="4" height="900" fill="#4E3828"/>`;
        const cocina = `<g id="o${o.i}">
          <rect x="${x0}" y="-900" width="1800" height="2700" fill="#2B3442"/>
          <rect x="${x0 + 80}" y="1188" width="1300" height="312" fill="#364253"/>${azulejos}
          <g><rect x="${x0 + 760}" y="560" width="560" height="300" rx="10" fill="#3B4556"/><rect x="${x0 + 772}" y="572" width="262" height="276" rx="6" fill="#444F62"/><rect x="${x0 + 1046}" y="572" width="262" height="276" rx="6" fill="#444F62"/><rect x="${x0 + 1010}" y="810" width="10" height="30" rx="5" fill="#C9CED6"/><rect x="${x0 + 1060}" y="810" width="10" height="30" rx="5" fill="#C9CED6"/></g>
          <rect x="${x0 + 60}" y="1500" width="1340" height="30" rx="6" fill="#B07A52"/><rect x="${x0 + 60}" y="1526" width="1340" height="8" fill="#8A5B3A"/>
          <rect x="${x0 + 80}" y="1534" width="1300" height="270" fill="#262C36"/>
          ${[0, 1, 2, 3].map((k) => `<rect x="${x0 + 96 + k * 322}" y="1550" width="306" height="238" rx="8" fill="#2F3744"/><rect x="${x0 + 230 + k * 322}" y="1570" width="38" height="10" rx="5" fill="#C9CED6"/>`).join("")}
          <g><rect x="${x0 + 1440}" y="1000" width="330" height="804" rx="24" fill="#DDE2E8"/><rect x="${x0 + 1440}" y="1290" width="330" height="8" fill="#B9C0C8"/><rect x="${x0 + 1470}" y="1060" width="16" height="170" rx="8" fill="#9AA2AD"/><rect x="${x0 + 1470}" y="1340" width="16" height="220" rx="8" fill="#9AA2AD"/></g>
          <rect x="${x0}" y="1764" width="1800" height="940" fill="#5E4532"/><rect x="${x0}" y="1764" width="1800" height="40" fill="#7A5A3E"/>${tablas}
        </g>`;
        // con «claro: true», la cocina de la abuela: pared crema, azulejo blanco y muebles verdes
        if (!o.claro) return cocina;
        const CL = { "#2B3442": "#F1D8B4", "#364253": "#D9B98C", "#3E4A5C": "#FFF6E6", "#3B4556": "#3C8C7C", "#444F62": "#4DA392", "#262C36": "#2F7265", "#2F3744": "#4DA392", "#5E4532": "#B98A5C", "#7A5A3E": "#D3A677", "#4E3828": "#A87848" };
        return cocina.replace(/#[0-9A-F]{6}/g, (h) => CL[h] || h);
      }
      case "calendario":
        return `<g id="o${o.i}"><g transform="translate(${o.x} ${o.y})"><rect x="-115" y="-140" width="230" height="290" rx="16" fill="#F4F6F8" filter="url(#sombra)"/><rect x="-115" y="-140" width="230" height="78" rx="16" fill="${C.rojo}"/><rect x="-115" y="-90" width="230" height="28" fill="${C.rojo}"/>${txt(0, -84, "DÍA", 50, "#fff", 900)}<circle cx="-60" cy="-140" r="10" fill="#555"/><circle cx="60" cy="-140" r="10" fill="#555"/><g id="o${o.i}-hoja"><text id="o${o.i}-num" x="0" y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="130" fill="${C.tinta}">1</text></g></g></g>`;
      case "botevivo": {
        const D = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: C.azul, raya: "#1550D8", marca: "IRON FUEL", banda: "#111317", texto: "CREATINA", sub: "MONOHIDRATO", subColor: C.azulClaro, ...(o.diseno || {}) };
        const fsT = Math.min(54, 285 / (D.texto.length * 0.62)), fsS = Math.min(26, 280 / (D.sub.length * 0.72));
        const cap = (L, w) => `M${-w / 2} 0 Q${-w / 2} ${L / 2} ${-w / 2} ${L} A${w / 2} ${w / 2} 0 0 0 ${w / 2} ${L} Q${w / 2} ${L / 2} ${w / 2} 0 A${w / 2} ${w / 2} 0 0 0 ${-w / 2} 0 Z`;
        const ojo = (l, x) => `<g transform="translate(${x} -262)"><g id="o${o.i}-ojo${l}"><ellipse rx="38" ry="44" fill="#fff" stroke="#1B1E24" stroke-width="5"/><g id="o${o.i}-p${l}"><circle r="18" fill="#1B1E24"/><circle cx="7" cy="-9" r="6" fill="#fff"/></g></g></g>`;
        const ceja = (l, x) => `<g transform="translate(${x} -322)"><g id="o${o.i}-ceja${l}"><rect x="-32" y="-7" width="64" height="14" rx="7" fill="#1B1E24"/></g></g>`;
        const brazo = (l, x) => `<g transform="translate(${x} -170)"><g id="o${o.i}-brazo${l}"><path d="${cap(120, 40)}" fill="${D.cuerpo}" stroke="${D.borde}" stroke-width="5"/><circle cy="122" r="26" fill="${D.cuerpo}" stroke="${D.borde}" stroke-width="5"/></g></g>`;
        const tela = (x, y, a0, r = 95) => {
          let d = "";
          for (let k = 0; k <= 3; k++) { const a = a0 + (k / 3) * (Math.PI / 2); d += `M${x} ${y} L${f2(x + Math.cos(a) * r)} ${f2(y + Math.sin(a) * r)} `; }
          for (const q of [0.4, 0.7, 1]) { d += `M${f2(x + Math.cos(a0) * r * q)} ${f2(y + Math.sin(a0) * r * q)} `; for (let k = 1; k <= 3; k++) { const a = a0 + (k / 3) * (Math.PI / 2), am = a - Math.PI / 12; d += `Q${f2(x + Math.cos(am) * r * q * 0.82)} ${f2(y + Math.sin(am) * r * q * 0.82)} ${f2(x + Math.cos(a) * r * q)} ${f2(y + Math.sin(a) * r * q)} `; } }
          return `<path d="${d}" fill="none" stroke="#E5E7EB" stroke-width="3.5" opacity="0.85"/>`;
        };
        let polvo = "";
        for (let k = 0; k < 26; k++) polvo += `<circle cx="${(((k * 97) % 280) - 140).toFixed(0)}" cy="${(-20 - ((k * 61) % 380)).toFixed(0)}" r="${4 + (k % 4) * 3}" fill="#8A8F98" opacity="0.55"/>`;
        polvo += `<path d="M-150 -380 Q-60 -400 20 -372 Q90 -400 160 -380 L160 -350 Q60 -368 -10 -348 Q-90 -366 -150 -350 Z" fill="#9AA0A8" opacity="0.6"/>`;
        return `<g id="o${o.i}"><ellipse id="o${o.i}-sombra" cx="0" cy="4" rx="190" ry="22" fill="#000" opacity="0.35"/><g id="o${o.i}-cuerpo">
          ${brazo("L", -150)}${brazo("R", 150)}
          <rect x="-152" y="-348" width="304" height="348" rx="36" fill="${D.cuerpo}" stroke="${D.borde}" stroke-width="6"/>
          ${o.spray ? `<g transform="scale(${o.spray === "izq" ? -1 : 1} 1)"><path d="M-152 -330 Q-150 -398 -64 -410 L64 -410 Q150 -398 152 -330 Z" fill="${D.cuerpo}" stroke="${D.borde}" stroke-width="6"/><rect x="-48" y="-456" width="96" height="50" rx="8" fill="${D.raya}"/><path d="M-74 -452 L-74 -520 Q-74 -548 -46 -548 L118 -548 L154 -522 L154 -494 L64 -494 L64 -452 Z" fill="${D.tapa}"/><rect x="152" y="-532" width="30" height="24" rx="5" fill="${D.raya}"/><path d="M36 -494 Q24 -446 66 -424 L82 -438 Q58 -454 62 -494 Z" fill="${D.tapa}"/><rect x="-56" y="-536" width="120" height="12" rx="6" fill="#fff" opacity="0.35"/></g>` : `<rect x="-164" y="-412" width="328" height="74" rx="20" fill="${D.tapa}"/><rect x="-164" y="-350" width="328" height="6" fill="${D.raya}"/>${txt(0, -362, D.marca, 34, "#fff", 900, "middle", 'letter-spacing="3" data-layout-ignore')}`}
          <rect x="-152" y="-170" width="304" height="124" fill="${D.banda}"/>${txt(0, -110, D.texto, f2(fsT), "#fff", 900, "middle", "data-layout-ignore")}${txt(0, -68, D.sub, f2(fsS), D.subColor, 900, "middle", 'letter-spacing="3" data-layout-ignore')}
          <ellipse cx="-104" cy="-208" rx="26" ry="15" fill="#FF8FA3" opacity="0.6"/><ellipse cx="104" cy="-208" rx="26" ry="15" fill="#FF8FA3" opacity="0.6"/>
          ${ojo("L", -62)}${ojo("R", 62)}${ceja("L", -62)}${ceja("R", 62)}
          ${o.gafas ? `<g id="o${o.i}-gafas"><rect x="-112" y="-300" width="100" height="70" rx="22" fill="#111317"/><rect x="12" y="-300" width="100" height="70" rx="22" fill="#111317"/><rect x="-14" y="-282" width="28" height="10" fill="#111317"/><rect x="-96" y="-292" width="34" height="12" rx="6" fill="#fff" opacity="0.35"/><rect x="28" y="-292" width="34" height="12" rx="6" fill="#fff" opacity="0.35"/></g>` : ""}
          <path id="o${o.i}-boca" d="" fill="#4A1E1E" stroke="#1B1E24" stroke-width="5" stroke-linejoin="round" transform="translate(0 -205)"/>
          <rect x="-134" y="-330" width="20" height="290" rx="10" fill="#fff" opacity="0.55"/>
          <g id="o${o.i}-telas" opacity="0">${tela(-164, -412, 0)}${tela(164, -412, Math.PI / 2)}<path d="M-150 -400 Q-80 -350 -40 -412 M150 -400 Q90 -345 50 -412 M-20 -412 Q0 -372 25 -412" stroke="#E5E7EB" stroke-width="3" fill="none" opacity="0.75"/></g><g id="o${o.i}-polvo" opacity="0"><rect x="-164" y="-412" width="328" height="412" rx="30" fill="#6F757E" opacity="0.4"/>${polvo}</g></g></g>`;
      }
      case "cereales": {
        const caja = (x, h, c1, c2, tx, r) => `<g id="o${o.i}-k${r}"><rect x="${x - 85}" y="${-h}" width="170" height="${h}" rx="8" fill="${c1}" stroke="#00000022" stroke-width="4"/><rect x="${x - 85}" y="${-h + 30}" width="170" height="70" fill="${c2}"/>${txt(x, -h + 78, tx, 34, "#fff", 900, "middle", "data-layout-ignore")}<circle cx="${x}" cy="${-h * 0.42}" r="48" fill="#F7C948"/><circle cx="${x - 14}" cy="${-h * 0.45}" r="10" fill="#B9771E"/><circle cx="${x + 16}" cy="${-h * 0.38}" r="8" fill="#B9771E"/></g>`;
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">${caja(-170, 300, "#E4572E", "#B83A1A", "CHOCO", 0)}${caja(0, 336, "#F2A93B", "#C47A12", "CRUNCH", 1)}${caja(170, 290, "#2FB36C", "#1E7A48", "FIBRA", 2)}</g></g>`;
      }
      case "comentario": {
        // pegatina de «responder al comentario» de TikTok: cabecera pequeña y la pregunta en grande
        const fs = o.size || 56, w = o.w || 700, L = o.lineas || [o.texto];
        const h = 104 + L.length * (fs + 10);
        return `<g id="o${o.i}" opacity="0"><g transform="rotate(${o.rot ?? -2})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="#fff" filter="url(#sombra)"/>
          <circle cx="${-w / 2 + 58}" cy="${-h / 2 + 52}" r="30" fill="#E5E7EB"/>${icono("user-circle", -w / 2 + 58, -h / 2 + 52, 52, "#9CA3AF")}
          ${txt(-w / 2 + 104, -h / 2 + 64, o.cabecera || "Respuesta a @usuario", 42, "#4B5563", 700, "start")}
          ${L.map((l, k) => txt(-w / 2 + 40, -h / 2 + 104 + fs * 0.82 + k * (fs + 10), l, fs, C.tinta, 900, "start")).join("")}</g></g>`;
      }
      case "confesionario": {
        const x0 = o.x;
        return `<g id="o${o.i}"><rect x="${x0 - 800}" y="-600" width="1600" height="3300" fill="#24102F"/>
          <ellipse cx="${x0}" cy="1250" rx="520" ry="620" fill="#5B2A7A" opacity="0.55"/><ellipse cx="${x0}" cy="1300" rx="330" ry="420" fill="#8A4BB3" opacity="0.35"/>
          <g transform="translate(${x0} 980)"><rect x="-300" y="-58" width="600" height="116" rx="58" fill="#EF4444"/>${icono("microphone", -235, 0, 64, "#fff")}${txt(30, 18, "CONFESIONARIO", 50, "#fff", 900)}</g>
          <ellipse cx="${x0}" cy="1508" rx="190" ry="26" fill="#3A1A4A"/><rect x="${x0 - 170}" y="1500" width="340" height="34" rx="12" fill="#C0392B"/><rect x="${x0 - 140}" y="1534" width="22" height="330" fill="#7A1E14"/><rect x="${x0 + 118}" y="1534" width="22" height="330" fill="#7A1E14"/>
          <rect x="${x0 - 800}" y="1860" width="1600" height="840" fill="#160A1D"/></g>`;
      }
      case "foco":
        return `<g id="o${o.i}" opacity="0"><path d="M${o.x - 70} ${o.y - (o.alto || 1500)} L${o.x + 70} ${o.y - (o.alto || 1500)} L${o.x + (o.ancho || 230)} ${o.y} L${o.x - (o.ancho || 230)} ${o.y} Z" fill="url(#cono)"/><ellipse cx="${o.x}" cy="${o.y}" rx="${o.ancho || 230}" ry="34" fill="#FFF6D8" opacity="0.35"/></g>`;
      case "polvareda": {
        // nube de polvo blanco (tiza) centrada en o.x, o.y (o.r = radio, 300 por defecto): crece y se desvanece con o.nivel
        // (0 = nada, 1 = la nube entera)
        const R = o.r || 300;
        let c = "";
        for (let k = 0; k < 18; k++) {
          const a = k * 2.39996, d = R * 0.62 * Math.sqrt((k + 0.5) / 18), r = R * (0.3 + 0.12 * ((k * 7) % 4) / 3);
          c += `<circle cx="${f2(o.x + Math.cos(a) * d)}" cy="${f2(o.y + Math.sin(a) * d * 0.75)}" r="${f2(r)}" fill="${k % 3 ? "#F4F5F7" : "#E2E5EA"}"/>`;
        }
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-in">${c}</g></g>`;
      }
      case "oscuro":
        return `<rect id="o${o.i}" x="${o.x}" y="-900" width="${o.w || 1800}" height="3600" fill="${o.color || "#081228"}" opacity="0"/>`;
      case "ventana": {
        const w = o.w || 320, h = o.h || 270, x0 = o.x - w / 2, y0 = o.y - h / 2;
        let copos = "";
        for (let k = 0; k < 34; k++) copos += `<circle class="copo" r="${3 + (k % 3) * 2.2}" fill="#fff" opacity="0.9"/>`;
        return `<g id="o${o.i}"><defs><clipPath id="o${o.i}-clip"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath>
          <linearGradient id="o${o.i}-noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1430"/><stop offset="1" stop-color="#2C3E6B"/></linearGradient>
          <linearGradient id="o${o.i}-alba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FA8DC"/><stop offset="1" stop-color="#F7C59F"/></linearGradient></defs>
          <rect x="${x0 - 16}" y="${y0 - 16}" width="${w + 32}" height="${h + 32}" rx="12" fill="#E8ECF1"/>
          <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#o${o.i}-noche)"/><rect id="o${o.i}-in" x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#o${o.i}-alba)" opacity="0"/>
          <g clip-path="url(#o${o.i}-clip)"><g id="o${o.i}-fx">${copos}</g><rect x="${x0}" y="${y0 + h - 34}" width="${w}" height="40" rx="14" fill="#F4F7FB"/></g>
          <rect x="${o.x - 6}" y="${y0}" width="12" height="${h}" fill="#E8ECF1"/><rect x="${x0}" y="${o.y - 6}" width="${w}" height="12" fill="#E8ECF1"/></g>`;
      }
      case "polea": {
        // máquina de poleas del gimnasio: dos postes, travesaño, pila de discos y el cable con su agarre
        const x = o.x;
        let pila = "";
        for (let k = 0; k < 13; k++) pila += `<rect x="${x - 58}" y="${1400 + k * 26}" width="116" height="22" rx="4" fill="#1B1E24"/><rect x="${x - 50}" y="${1404 + k * 26}" width="100" height="4" fill="#3A3F47"/>`;
        return `<g id="o${o.i}"><rect x="${x - 163}" y="1000" width="26" height="800" fill="#7E8791"/><rect x="${x + 137}" y="1000" width="26" height="800" fill="#7E8791"/>
          <rect x="${x - 180}" y="985" width="360" height="34" rx="8" fill="#9AA3AD"/><circle cx="${x}" cy="1050" r="26" fill="#2A2E34" stroke="#9AA3AD" stroke-width="6"/>
          <rect x="${x - 70}" y="1060" width="6" height="340" fill="#C4CBD2"/><rect x="${x + 64}" y="1060" width="6" height="340" fill="#C4CBD2"/>${pila}
          <path d="M${x} 1076 L${x} 1380 M${x + 26} 1050 Q${x + 120} 1200 ${x + 120} 1420" stroke="#111317" stroke-width="5" fill="none"/><rect x="${x + 96}" y="1418" width="48" height="16" rx="8" fill="#111317"/>
          <rect x="${x - 190}" y="1780" width="380" height="20" rx="6" fill="#5B636D"/></g>`;
      }
      case "pared":
        // tapa la fachada y el cielo por encima del interior (planos de dentro del gimnasio)
        return `<g id="o${o.i}"><rect x="${o.x}" y="-900" width="${o.w || 1800}" height="${(o.hasta || 840) + 905}" fill="#283240"/><rect x="${o.x}" y="${(o.hasta || 840) - 20}" width="${o.w || 1800}" height="26" fill="#1B2028"/></g>`;
      case "barraRack": {
        // barra cargada en el soporte: 3 discos por lado (k0, k2, k4 a la izquierda; k1, k3, k5 a la derecha)
        const x = o.x, y = o.y || 1262;
        const disco = (k) => { const lado = k % 2 ? 1 : -1, j = Math.floor(k / 2), r = [104, 92, 80][j]; return `<g id="o${o.i}-k${k}"><g transform="translate(${x + lado * (300 - 36 * j)} ${y})"><rect x="-17" y="${-r}" width="34" height="${2 * r}" rx="8" fill="#111317"/><rect x="-9" y="${-r + 12}" width="18" height="${2 * r - 24}" rx="5" fill="#2E333A"/></g></g>`; };
        return `<g id="o${o.i}" opacity="0"><rect x="${x - 380}" y="${y - 8}" width="760" height="16" rx="8" fill="#B9C0C8"/>${[0, 1, 2, 3, 4, 5].map(disco).join("")}</g>`;
      }
      case "discosSuelo": {
        // discos tirados por el suelo y apoyados en el soporte
        const pl = (x, r, tumbado) => tumbado ? `<g transform="translate(${x} 1786)"><ellipse rx="${r}" ry="${r * 0.22}" fill="#4A515C" stroke="#7E8791" stroke-width="4"/><ellipse rx="${r * 0.35}" ry="${r * 0.08}" fill="#262B32"/></g>` : `<g transform="translate(${x} ${1800 - r}) rotate(-12)"><rect x="-16" y="${-r}" width="32" height="${2 * r}" rx="8" fill="#4A515C" stroke="#7E8791" stroke-width="4"/><rect x="-8" y="${-r + 12}" width="16" height="${2 * r - 24}" rx="5" fill="#262B32"/></g>`;
        return `<g id="o${o.i}" opacity="0">${(o.discos || [[3000, 90, 1], [3210, 80, 0], [3600, 104, 1], [3820, 92, 0], [3920, 70, 1]]).map(([x, r, t]) => pl(x, r, t)).join("")}</g>`;
      }
      case "mancuernero": {
        // estante de mancuernas de dos baldas (o.x = centro, el suelo en 1800). o.filas = [[kg de abajo…], [kg de arriba…]];
        // null deja el hueco vacío. Mancuernas con la misma forma y escala (o.s) que «mancuernavivo», para que la que habla
        // encaje en su hueco: hueco k de la balda b en (o.x + (k - 1) * o.paso, o.baldas[b]).
        const s = o.s || 0.45, paso = o.paso || 340, baldas = o.baldas || [1680, 1500];
        const filas = o.filas || [["10 KG", "12 KG", "14 KG"], ["16 KG", "18 KG", null]];
        const hex = (cx, cy, k) => [[-115, -130], [115, -130], [150, -60], [150, 60], [115, 130], [-115, 130], [-150, 60], [-150, -60]].map(([a, b]) => `${f2(cx + a * k * 0.8)},${f2(cy + b * k)}`).join(" ");
        const mancuerna = (x, y, kg) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-160 -180)">
          <polygon points="${hex(390, 50, 0.85)}" fill="#15181C" stroke="#2A2F37" stroke-width="8"/>
          <rect x="60" y="22" width="300" height="56" rx="14" fill="#AEB6C0"/><rect x="60" y="22" width="300" height="14" rx="7" fill="#D5DBE2"/>
          <polygon points="${hex(0, 50, 1)}" fill="#22262D" stroke="#3A414B" stroke-width="10"/>${txt(0, 62, kg, 64, "#F7C948", 900, "middle", "data-layout-ignore")}</g>`;
        const x0 = o.x - paso - 170, x1 = o.x + paso + 200;
        let r = `<rect x="${x0}" y="${baldas[1] - 140}" width="26" height="${1800 - baldas[1] + 140}" rx="8" fill="#4B535E"/><rect x="${x1 - 26}" y="${baldas[1] - 140}" width="26" height="${1800 - baldas[1] + 140}" rx="8" fill="#4B535E"/>`;
        r += `<rect x="${x0 - 30}" y="1784" width="90" height="16" rx="6" fill="#363C45"/><rect x="${x1 - 60}" y="1784" width="90" height="16" rx="6" fill="#363C45"/>`;
        baldas.forEach((by, b) => {
          r += `<rect x="${x0}" y="${by}" width="${x1 - x0}" height="22" rx="6" fill="#5B636D"/><rect x="${x0}" y="${by}" width="${x1 - x0}" height="6" rx="3" fill="#7E8791"/>`;
          (filas[b] || []).forEach((kg, k) => {
            if (kg) r += mancuerna(o.x + (k - 1) * paso, by, kg);
          });
        });
        return `<g id="o${o.i}" opacity="0">${r}</g>`;
      }
      case "tripode": {
        // trípode con el móvil encima, mirando hacia o.mira (1 a la derecha, -1 a la izquierda)
        const x = o.x, d = o.mira || 1;
        return `<g id="o${o.i}" opacity="0"><path d="M${x} 1330 L${x - 90} 1800 M${x} 1330 L${x + 90} 1800 M${x} 1330 L${x} 1800" stroke="#2A2E34" stroke-width="12" stroke-linecap="round"/>
          <rect x="${x - 22}" y="1300" width="44" height="40" rx="8" fill="#3A3F47"/><g transform="translate(${x} 1250) scale(${d} 1)"><rect x="-40" y="-70" width="80" height="140" rx="14" fill="#111317"/><rect x="-32" y="-60" width="64" height="120" rx="8" fill="#5AB0FF"/><circle cx="24" cy="-52" r="7" fill="#EF4444"/></g></g>`;
      }
      case "olor": {
        // líneas onduladas de mal olor que suben (pegadas a un bote o a un sitio)
        const ola = `<path d="M0 0 q14 -20 0 -40 q-14 -20 0 -40 q14 -20 0 -40" stroke="${o.color || "#7BC043"}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
        return `<g id="o${o.i}" opacity="0">${items([0, 1, 2, 3].map(() => ola))}</g>`;
      }
      case "banco": {
        // banco de press con cara (o.y = parte de arriba del acolchado; patas hasta o.y + 252)
        const x = o.x, y = o.y;
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${x} ${y})">
          <rect x="-196" y="80" width="40" height="160" rx="8" fill="#9AA3AD"/><rect x="156" y="80" width="40" height="160" rx="8" fill="#9AA3AD"/>
          <rect x="-236" y="234" width="120" height="18" rx="8" fill="#5B636D"/><rect x="116" y="234" width="120" height="18" rx="8" fill="#5B636D"/>
          <g id="o${o.i}-pad"><rect x="-250" y="0" width="500" height="96" rx="30" fill="#2A2F37"/><rect x="-236" y="8" width="472" height="18" rx="9" fill="#3A414B"/>
            <circle cx="-70" cy="44" r="22" fill="#fff"/><circle cx="70" cy="44" r="22" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="10" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="10" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-96" y="20" width="192" height="0" fill="#2A2F37"/>
            <rect id="o${o.i}-cejaL" x="-94" y="12" width="48" height="9" rx="4" fill="#C9CED6"/><rect id="o${o.i}-cejaR" x="46" y="12" width="48" height="9" rx="4" fill="#C9CED6"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="74" rx="26" ry="4" fill="#111317"/></g>
        </g></g>`;
      }
      case "bici": {
        // bici de spinning (o.x = eje de los pedales, o.y = suelo; los pedales quedan 150 por encima del suelo);
        // o.face -1 la pone mirando a la izquierda; sillín en x -60 a 262 del suelo, manillar en x 120-230 a 370
        const rayos = [0, 60, 120].map((a) => `<rect x="-84" y="-5" width="168" height="10" rx="5" fill="#59616C" transform="rotate(${a})"/>`).join("");
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${o.x} ${o.y}) scale(${o.face || 1} 1)">
          <rect x="-210" y="-24" width="190" height="24" rx="12" fill="#22262D"/><rect x="90" y="-24" width="210" height="24" rx="12" fill="#22262D"/>
          <path d="M-115 -20 L-40 -150 M190 -20 L150 -150" stroke="#3A414B" stroke-width="26" stroke-linecap="round"/>
          <g transform="translate(175 -160)"><circle r="98" fill="#1B1F25" stroke="${o.color || "#E4572E"}" stroke-width="12"/><g id="o${o.i}-rueda">${rayos}</g><circle r="18" fill="#9AA3AD"/></g>
          <path d="M-40 -150 L-58 -250 M-40 -150 L60 -150 L150 -335 L150 -362" stroke="#3A414B" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="-118" y="-262" width="116" height="24" rx="12" fill="#111317"/>
          <path d="M120 -370 H230" stroke="#111317" stroke-width="20" stroke-linecap="round"/>
          <g transform="translate(0 -150)"><g id="o${o.i}-biela"><rect x="-60" y="-7" width="120" height="14" rx="7" fill="#9AA3AD"/><rect x="-74" y="-8" width="30" height="16" rx="5" fill="#111317"/><rect x="44" y="-8" width="30" height="16" rx="5" fill="#111317"/></g><circle r="22" fill="#2A2F37"/></g>
        </g></g>`;
      }
      case "biciviva": {
        // la bici de spinning que habla (la misma bici que «bici»): cara en la tapa del volante, perilla roja de la
        // resistencia en el tubo y un panel con una barra que se llena (o.resist, de 0 a 1); o.quien la monta
        const c = o.color || "#E4572E";
        const rayos = [0, 60, 120].map((a) => `<rect x="-84" y="-5" width="168" height="10" rx="5" fill="#59616C" transform="rotate(${a})"/>`).join("");
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.face || 1} 1)">
          <rect x="-210" y="-24" width="190" height="24" rx="12" fill="#22262D"/><rect x="90" y="-24" width="210" height="24" rx="12" fill="#22262D"/>
          <path d="M-115 -20 L-40 -150 M190 -20 L150 -150" stroke="#3A414B" stroke-width="26" stroke-linecap="round"/>
          <g transform="translate(175 -160)"><circle r="104" fill="#1B1F25" stroke="${c}" stroke-width="12"/><g id="o${o.i}-rueda">${rayos}</g><circle r="86" fill="${c}"/><circle r="86" fill="#000" opacity="0.12"/><circle cx="-24" cy="-30" r="58" fill="#fff" opacity="0.10"/></g>
          <path d="M-40 -150 L-58 -250 M-40 -150 L60 -150 L150 -335 L150 -362" stroke="#3A414B" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="-118" y="-262" width="116" height="24" rx="12" fill="#111317"/>
          <path d="M120 -370 H230" stroke="#111317" stroke-width="20" stroke-linecap="round"/>
          <g transform="translate(150 -398)"><rect x="-84" y="-30" width="168" height="44" rx="10" fill="#111317"/><rect x="-74" y="-20" width="148" height="24" rx="6" fill="#2A2F37"/><rect id="o${o.i}-nivel" x="-70" y="-16" width="40" height="16" rx="4" fill="#22C55E"/></g>
          <g transform="translate(104 -250)"><circle r="30" fill="#111317"/><g id="o${o.i}-perilla"><circle r="24" fill="#EF4444"/><rect x="-4" y="-24" width="8" height="18" rx="3" fill="#fff"/></g></g>
          <g transform="translate(0 -150)"><g id="o${o.i}-biela"><rect x="-60" y="-7" width="120" height="14" rx="7" fill="#9AA3AD"/><rect x="-74" y="-8" width="30" height="16" rx="5" fill="#111317"/><rect x="44" y="-8" width="30" height="16" rx="5" fill="#111317"/></g><circle r="22" fill="#2A2F37"/></g>
          <g transform="translate(175 -198) scale(0.78 0.78) scale(${o.face || 1} 1)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="#111317"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="#111317"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="30" ry="4" fill="#2A0718"/>
          </g></g>
        </g></g></g>`;
      }
      case "esterilla": {
        // esterilla enrollada de pie (o.y = suelo, 460 de alto) con cara; misma cara y animación que el banco y la mancuerna
        const c = o.color || "#8B5CF6", cs = o.colorOscuro || "#5B21B6";
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="150" ry="18" fill="#000" opacity="0.25"/>
          <rect x="-110" y="-460" width="220" height="460" rx="40" fill="${c}"/>
          <rect x="-96" y="-440" width="34" height="420" rx="17" fill="#fff" opacity="0.14"/><rect x="66" y="-440" width="34" height="420" rx="17" fill="#000" opacity="0.14"/>
          <ellipse cx="0" cy="-460" rx="110" ry="30" fill="${cs}"/>
          <path d="M-4 -460 a5 4 0 1 1 10 0 a14 9 0 1 1 -26 0 a28 16 0 1 1 54 0 a44 24 0 1 1 -86 0" stroke="${c}" stroke-width="7" fill="none"/>
          <rect x="-112" y="-412" width="224" height="24" fill="#2A2F37"/><rect x="-112" y="-84" width="224" height="24" fill="#2A2F37"/>
          <g transform="translate(0 -320)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="34" ry="4" fill="#2A0718"/>
          </g></g>
        </g></g></g>`;
      }
      case "rodillo": {
        // rodillo de espuma tumbado en el suelo (o.y = suelo; 480 de largo y 170 de grueso) con cara en el costado;
        // misma cara y animación que la esterilla. Al rodar (xk + rot) gira sobre su centro (pivote 85)
        const c = o.color || "#2563EB", cs = o.colorOscuro || "#1E3A8A";
        const bultos = [];
        for (let fx = -190; fx <= 170; fx += 40) for (const fy of [-150, -30]) bultos.push(`<rect x="${fx}" y="${fy}" width="22" height="14" rx="6" fill="${cs}" opacity="0.55"/>`);
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="250" ry="16" fill="#000" opacity="0.25"/>
          <rect x="-240" y="-170" width="480" height="170" rx="40" fill="${c}"/>
          ${bultos.join("")}
          <rect x="-228" y="-160" width="456" height="22" rx="11" fill="#fff" opacity="0.16"/><rect x="-228" y="-30" width="456" height="22" rx="11" fill="#000" opacity="0.16"/>
          <ellipse cx="236" cy="-85" rx="26" ry="85" fill="${cs}"/><ellipse cx="236" cy="-85" rx="12" ry="38" fill="#111317" opacity="0.5"/>
          <g transform="translate(-20 -136)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="30" ry="4" fill="#0B1533"/>
          </g></g>
        </g></g></g>`;
      }
      case "stepvivo": {
        // step de aeróbic que habla (o.y = suelo; 580 de largo y 170 de alto): la plataforma con su goma por encima y dos
        // patas en los extremos; la cara (la del rodillo) en el frente de la plataforma. Se sube a él con y = o.y - 170.
        // Se mueve con xk / yk / rot (pivote 70)
        const c = o.color || "#374151", cs = o.colorOscuro || "#1F2937", g = o.goma || "#14B8A6";
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="300" ry="14" fill="#000" opacity="0.25"/>
          <rect x="-280" y="-66" width="100" height="66" rx="12" fill="${cs}"/><rect x="180" y="-66" width="100" height="66" rx="12" fill="${cs}"/>
          <rect x="-290" y="-160" width="580" height="104" rx="26" fill="${c}"/>
          <rect x="-296" y="-172" width="592" height="26" rx="13" fill="${g}"/>
          ${[-230, -160, -90, -20, 50, 120, 190].map((x) => `<rect x="${x}" y="-168" width="36" height="8" rx="4" fill="#000" opacity="0.18"/>`).join("")}
          <rect x="-276" y="-140" width="552" height="10" rx="5" fill="#fff" opacity="0.08"/>
          <g transform="translate(0 -150) scale(0.8)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="96" rx="30" ry="4" fill="#0B0F14"/>
          </g></g>
        </g></g></g>`;
      }
      case "sacovivo": {
        // saco de boxeo que habla, colgado de una viga (o.y = el enganche; cuelga hacia abajo unos 670 × s): la viga, las
        // cadenas, el saco rojo con sus bandas negras y la cara (la del cajón). Se balancea con rot (pivote: el enganche)
        const c = o.color || "#C62828", cs = o.colorOscuro || "#8E1B1B";
        return `<g id="o${o.i}" opacity="0"><rect x="${o.x - 260 * (o.s || 1)}" y="${o.y - 44 * (o.s || 1)}" width="${520 * (o.s || 1)}" height="${30 * (o.s || 1)}" rx="8" fill="#1B2028"/><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <rect x="-16" y="-16" width="32" height="22" rx="6" fill="#3A414B"/>
          ${[-46, 0, 46].map((dx) => `<line x1="0" y1="0" x2="${dx}" y2="120" stroke="#9AA3AD" stroke-width="7" stroke-linecap="round"/>`).join("")}
          <rect x="-70" y="112" width="140" height="22" rx="8" fill="#1B2028"/>
          <rect x="-105" y="128" width="210" height="560" rx="48" fill="${c}"/>
          <rect x="-105" y="128" width="210" height="64" rx="30" fill="#1B2028"/><rect x="-105" y="624" width="210" height="64" rx="30" fill="#1B2028"/>
          <rect x="-74" y="440" width="34" height="160" rx="17" fill="#fff" opacity="0.14"/>
          <g id="o${o.i}-caraC"><g transform="translate(0 222) scale(0.9)"><g id="o${o.i}-pad">
            <circle cx="-62" cy="44" r="26" fill="#fff"/><circle cx="62" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-62" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="62" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-92" y="16" width="184" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-88" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="36" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="104" rx="30" ry="4" fill="#0B0F14"/>
          </g></g></g>
        </g></g></g>`;
      }
      case "cajonvivo": {
        // cajón de saltos de madera que habla (o.y = suelo; o.ancho × o.alto, por defecto 380 × 300): el contrachapado con sus
        // cantos, las vetas, el asa y la cara (la del step) en el frente. Se agacha con o.agacha (1 = de pie, 0,65 = más
        // bajito): el cuerpo se aplasta hacia el suelo y la cara baja con él. Se sube a él con y = o.y - alto × agacha × s.
        // Se mueve con xk / yk / rot (pivote: la mitad de la altura)
        const w = o.ancho || 380, h = o.alto || 300, c = o.color || "#C8955C", cs = o.colorOscuro || "#8A5B33", cl = o.colorClaro || "#E2B27A";
        const veta = (y, a) => `<path d="M${-w / 2 + 24} ${y} Q${-w / 6} ${y - a} 0 ${y} Q${w / 6} ${y + a} ${w / 2 - 24} ${y}" stroke="${cs}" stroke-width="5" fill="none" opacity="0.3"/>`;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="${w / 2 + 24}" ry="14" fill="#000" opacity="0.25"/>
          <g id="o${o.i}-caja">
            <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="14" fill="${c}"/>
            ${veta(-h * 0.2, 10)}${veta(-h * 0.78, 8)}${veta(-h * 0.92, 6)}
            <rect x="${-w / 2 + 6}" y="${-h + 6}" width="${w - 12}" height="16" rx="8" fill="${cl}"/>
            <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="14" fill="none" stroke="${cs}" stroke-width="12"/>
            <rect x="-72" y="${-h + 40}" width="144" height="34" rx="17" fill="#3B2412"/>
          </g>
          <g id="o${o.i}-caraC"><g transform="translate(0 ${-h * 0.56}) scale(0.95)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="96" rx="30" ry="4" fill="#0B0F14"/>
          </g></g></g>
        </g></g></g>`;
      }
      case "combaviva": {
        // comba que habla, en dos formas: «colgada» (enrollada en su gancho de la pared; o.y = el gancho) o «lio» (enredada
        // en el suelo; o.y = suelo). Misma cara y animación que el rodillo. Se mueve con xk / yk / rot (pivote 120)
        const c = o.color || "#E4572E", cs = o.colorOscuro || "#A8341A", m = "#111317";
        const cara = (y, k) => `<g transform="translate(0 ${y}) scale(${k})"><g id="o${o.i}-pad">
            <circle cx="-70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/><circle cx="70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/>
            <circle id="o${o.i}-pL" cx="-70" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="48" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="20" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-94" y="8" width="48" height="10" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="46" y="8" width="48" height="10" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="90" rx="26" ry="5" fill="#0B1533"/>
          </g></g>`;
        const mango = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-15" y="0" width="30" height="92" rx="12" fill="${m}"/><rect x="-9" y="10" width="6" height="70" rx="3" fill="#2E333A"/></g>`;
        const cuerpo = o.forma === "lio"
          ? `<ellipse cx="0" cy="0" rx="210" ry="14" fill="#000" opacity="0.22"/>
            <path d="M-160 -40 Q-230 -30 -246 -14" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M160 -60 Q220 -80 236 -112" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>
            ${mango(-246, -14, 70)}${mango(236, -112, -150)}
            <ellipse cx="0" cy="-74" rx="178" ry="76" fill="${c}"/>
            <path d="M-160 -64 Q-110 -150 -46 -84 T72 -92 T166 -70" stroke="${cs}" stroke-width="8" fill="none" opacity="0.7"/><path d="M-140 -30 Q-60 -6 0 -40 T150 -36" stroke="${cs}" stroke-width="8" fill="none" opacity="0.7"/>
            <path d="M-120 -120 Q-30 -170 40 -128 T150 -110" stroke="${cs}" stroke-width="8" fill="none" opacity="0.55"/>
            ${cara(-122, 0.78)}`
          : `<rect x="-18" y="-26" width="36" height="20" rx="6" fill="#6B7280"/><path d="M0 -10 L0 22 Q0 40 -18 40" stroke="#9AA3AD" stroke-width="11" fill="none" stroke-linecap="round"/>
            <path d="M-56 282 Q-70 312 -72 330" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M50 284 Q66 316 64 334" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>
            ${mango(-72, 330, 4)}${mango(64, 334, -6)}
            <circle cx="0" cy="168" r="136" fill="${c}"/>${[118, 96, 74].map((r) => `<circle cx="0" cy="168" r="${r}" fill="none" stroke="${cs}" stroke-width="6" opacity="0.5"/>`).join("")}
            <path d="M-34 50 Q0 14 34 50" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>
            ${cara(104, 1)}`;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">${cuerpo}</g></g></g>`;
      }
      case "discovivo": {
        // disco de pesas que habla, de frente (o.y = suelo; o.r = radio, 130 por defecto; o.kg = la etiqueta). La cara va
        // encima del agujero; misma animación que el rodillo. Al rodar (xk + rot) gira sobre su centro (pivote = radio), pero la
        // cara (o{i}-cara) gira al revés para quedarse siempre derecha
        const R = o.r || 130, c = o.color || "#2563EB", cs = o.colorOscuro || "#1E3A8A", k = R / 130;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="${R * 0.7}" ry="${R * 0.09}" fill="#000" opacity="0.25"/>
          ${discoFrente(0, -R, R, c, cs, o.kg || "20 KG")}
          <g id="o${o.i}-cara"><g transform="translate(0 ${-R - 0.55 * R - 46 * 0.7 * k}) scale(${0.7 * k})"><g id="o${o.i}-pad">
            <circle cx="-70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/><circle cx="70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/>
            <circle id="o${o.i}-pL" cx="-70" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="48" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="20" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-94" y="8" width="48" height="10" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="46" y="8" width="48" height="10" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="90" rx="26" ry="5" fill="#0B1533"/>
          </g></g></g></g></g></g>`;
      }
      case "pesarusa": {
        // pesa rusa (kettlebell) que habla (o.y = suelo; o.kg = la etiqueta). Bola de radio 130 y asa encima: el agarre
        // queda 330 por encima del suelo (es el pivote al girar, y el punto que va a las manos con o.quien + o.agarra).
        // La cara (o{i}-cara) gira al revés, sobre el centro de la bola, para quedarse derecha
        const c = o.color || "#F2C230", cs = o.colorOscuro || "#8A6A0A", R = 130;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="${R * 0.8}" ry="${R * 0.1}" fill="#000" opacity="0.25"/>
          <path d="M-84 -226 C-96 -372 96 -372 84 -226" stroke="#4B535E" stroke-width="36" fill="none" stroke-linecap="round"/>
          <path d="M-84 -226 C-96 -372 96 -372 84 -226" stroke="#8A939E" stroke-width="12" fill="none" stroke-linecap="round" transform="translate(-6 -6)"/>
          <circle cx="0" cy="${-R}" r="${R}" fill="${c}"/>
          <rect x="${-R * 0.72}" y="-16" width="${R * 1.44}" height="16" rx="6" fill="${cs}"/>
          <ellipse cx="${-R * 0.45}" cy="${-R * 1.5}" rx="${R * 0.28}" ry="${R * 0.14}" fill="#fff" opacity="0.3" transform="rotate(-35 ${-R * 0.45} ${-R * 1.5})"/>
          <path d="M${-R * 0.75} ${-R * 0.3} Q0 0 ${R * 0.75} ${-R * 0.3}" stroke="#000" stroke-width="10" fill="none" opacity="0.12"/>
          ${txt(0, -34, o.kg || "16 KG", 34, cs, 900, "middle", "data-layout-ignore")}
          <g id="o${o.i}-cara"><g transform="translate(0 -197) scale(0.7)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/><circle cx="70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/>
            <circle id="o${o.i}-pL" cx="-70" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="48" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="18" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="4" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="4" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="96" rx="30" ry="4" fill="#3B2A05"/>
          </g></g></g></g></g></g>`;
      }
      case "removiva": {
        // máquina de remo que habla (o.x = el reposapiés, o.y = suelo, o.s = escala, o.face = 1 mira a la derecha): el raíl,
        // el asiento (o{i}-asiento, que va debajo de la cadera de o.quien mientras «rema»; si no, en o.asiento), el reposapiés
        // y el volante con la cara (su centro, 260 por delante del reposapiés). La cadena sale del volante hasta el puño, que va entre las manos de quien tira (o.tira:
        // [desde, hasta, quién]). Los pies de quien rema van a [o.x, o.y - 150 × s] y la cadera, a o.y - 198 × s (y del
        // actor = o.y + 54 × s)
        const c = o.color || "#22A06B", s = o.s || 1, fc = o.face || 1;
        const rejilla = [0, 30, 60, 90, 120, 150].map((a) => `<rect x="-96" y="-6" width="192" height="12" rx="6" fill="#2A2F37" transform="rotate(${a})"/>`).join("");
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${s * fc} ${s})">
          <ellipse cx="-200" cy="0" rx="440" ry="14" fill="#000" opacity="0.25"/>
          <rect x="-606" y="-16" width="112" height="16" rx="8" fill="#22262D"/><rect x="-568" y="-112" width="36" height="100" fill="#3A414B"/>
          <rect x="110" y="-16" width="300" height="16" rx="8" fill="#22262D"/>
          <path d="M40 -116 L190 -60 M195 -16 L245 -200" stroke="#3A414B" stroke-width="30" stroke-linecap="round" fill="none"/>
          <rect x="-584" y="-130" width="660" height="26" rx="12" fill="#3A414B"/><rect x="-572" y="-127" width="636" height="6" rx="3" fill="#fff" opacity="0.14"/>
          <g transform="translate(26 -150) rotate(-18)"><rect x="-8" y="-74" width="28" height="128" rx="10" fill="#111317"/><rect x="-26" y="-26" width="40" height="20" rx="7" fill="${c}"/></g>
          <g transform="translate(260 -236)"><circle r="112" fill="#1B1F25" stroke="${c}" stroke-width="12"/><g id="o${o.i}-rueda">${rejilla}</g><circle r="86" fill="${c}"/><circle r="86" fill="#000" opacity="0.12"/><circle cx="-24" cy="-30" r="56" fill="#fff" opacity="0.10"/><circle cx="-95" cy="0" r="12" fill="#111317"/></g>
          <g transform="translate(272 -268) scale(0.68 0.68) scale(${fc} 1)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="#111317"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="#111317"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="30" ry="4" fill="#0B2A1C"/>
          </g></g>
          <g id="o${o.i}-asiento" transform="translate(${o.asiento ?? -230} 0)"><circle cx="-36" cy="-122" r="10" fill="#9AA3AD"/><circle cx="36" cy="-122" r="10" fill="#9AA3AD"/><rect x="-50" y="-140" width="100" height="14" rx="5" fill="#22262D"/><rect x="-66" y="-164" width="132" height="32" rx="14" fill="#111317"/><rect x="-56" y="-160" width="112" height="7" rx="3" fill="#fff" opacity="0.12"/></g>
        </g></g>
          <path id="o${o.i}-cable" d="M0 0" stroke="#9AA3AD" stroke-width="${f2(7 * s)}" stroke-dasharray="${f2(8 * s)} ${f2(4 * s)}" fill="none"/>
          <g id="o${o.i}-agarre"><rect x="${f2(-40 * s)}" y="${f2(-10 * s)}" width="${f2(80 * s)}" height="${f2(20 * s)}" rx="${f2(10 * s)}" fill="#111317"/><rect x="${f2(-12 * s)}" y="${f2(-7 * s)}" width="${f2(24 * s)}" height="${f2(14 * s)}" rx="${f2(4 * s)}" fill="#9AA3AD"/></g></g>`;
      }
      case "poleaviva": {
        // máquina de poleas que habla (o.x = centro de la pila de discos, el suelo en 1800, o.s = escala). La cara va en los
        // cinco discos de arriba (o{i}-mov), los que suben cuando alguien tira: muévelos con yk (negativo = arriba). El cable
        // baja de la polea de delante (o.lado: -1 a la izquierda, 1 a la derecha) hasta el agarre, que en los tramos o.tira
        // va entre las manos de quien tira (o.tira: [desde, hasta, quién]; sin quién, o.quien) y, al soltarlo, sube hasta la polea
        const s = o.s || 1, L = o.lado ?? -1, c = "#3A414B", cs = "#C4CBD2", sc = 0.9, fy = -426;
        const T = (cont) => `<g transform="translate(${o.x} 1800) scale(${s})">${cont}</g>`;
        const disco = (k, col) => `<rect x="-110" y="${-54 - 34 * k}" width="220" height="30" rx="6" fill="${col}"/><rect x="-100" y="${-49 - 34 * k}" width="200" height="5" rx="2" fill="#fff" opacity="0.12"/>`;
        let abajo = "", arriba = "";
        for (let k = 0; k < 7; k++) abajo += disco(k, "#1B1E24");
        for (let k = 7; k < 12; k++) arriba += disco(k, c);
        const px = L * 300;
        return `<g id="o${o.i}" opacity="0"><defs><clipPath id="o${o.i}-clip"><rect x="${o.x - 250 * s}" y="${1800 - 765 * s}" width="${500 * s}" height="${765 * s}"/></clipPath></defs>
          ${T(`<rect x="-235" y="-20" width="470" height="20" rx="6" fill="#5B636D"/><rect x="-215" y="-820" width="30" height="800" fill="#7E8791"/><rect x="185" y="-820" width="30" height="800" fill="#7E8791"/>
            <rect x="-84" y="-765" width="8" height="745" fill="#C4CBD2"/><rect x="76" y="-765" width="8" height="745" fill="#C4CBD2"/>${abajo}`)}
          <g clip-path="url(#o${o.i}-clip)"><g id="o${o.i}-mov">${T(`<rect x="-3" y="-860" width="6" height="440" fill="#CBD5E1"/>${arriba}
            <rect x="110" y="${-54 - 34 * 7 + 11}" width="34" height="8" rx="4" fill="#9AA3AD"/><circle cx="146" cy="${-54 - 34 * 7 + 15}" r="11" fill="#EF4444"/>
            <g transform="translate(0 ${fy}) scale(${sc})"><g id="o${o.i}-pad">
              <circle cx="-70" cy="46" r="26" fill="#fff" stroke="#111317" stroke-width="3"/><circle cx="70" cy="46" r="26" fill="#fff" stroke="#111317" stroke-width="3"/>
              <circle id="o${o.i}-pL" cx="-70" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="48" r="12" fill="#111317"/>
              <rect id="o${o.i}-pa" x="-100" y="18" width="200" height="0" fill="${c}"/>
              <rect id="o${o.i}-cejaL" x="-96" y="4" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="4" width="52" height="11" rx="5" fill="${cs}"/>
              <ellipse id="o${o.i}-boca" cx="0" cy="134" rx="30" ry="4" fill="#F87171"/>
            </g></g>`)}</g></g>
          ${T(`<rect x="${Math.min(-235, px - 30)}" y="-840" width="${Math.max(235, px + 30) - Math.min(-235, px - 30)}" height="34" rx="8" fill="#9AA3AD"/>
            <path d="M0 -800 L${px} -800" stroke="#CBD5E1" stroke-width="6"/><circle cx="0" cy="-770" r="30" fill="#2A2E34" stroke="#9AA3AD" stroke-width="7"/>
            <circle cx="${px}" cy="-770" r="24" fill="#2A2E34" stroke="#9AA3AD" stroke-width="6"/>`)}
          <path id="o${o.i}-cable" d="M0 0" stroke="#CBD5E1" stroke-width="${f2(6 * s)}" fill="none"/>
          <g id="o${o.i}-agarre"><rect x="${f2(-55 * s)}" y="${f2(-9 * s)}" width="${f2(110 * s)}" height="${f2(18 * s)}" rx="${f2(9 * s)}" fill="#CBD5E1"/><rect x="${f2(-55 * s)}" y="${f2(-11 * s)}" width="${f2(30 * s)}" height="${f2(22 * s)}" rx="${f2(8 * s)}" fill="#111317"/><rect x="${f2(25 * s)}" y="${f2(-11 * s)}" width="${f2(30 * s)}" height="${f2(22 * s)}" rx="${f2(8 * s)}" fill="#111317"/><circle r="${f2(10 * s)}" fill="#EF4444"/></g></g>`;
      }
      case "relojpared": {
        // reloj de pared que habla (o.x, o.y = el centro; o.r = radio, 150 por defecto; o.marco = color del aro). Agujas en
        // o{i}-agH, -agM y -agS (la roja de los segundos), que giran sobre el centro; la cara (ojos arriba, boca abajo) va
        // encima de las agujas
        const R = o.r || 150, c = o.color || "#FDFDFB", cs = o.colorOscuro || "#1F2937", k = R / 150, sc = 0.9 * k, fy = -0.37 * R - 46 * sc;
        let marcas = "";
        for (let h = 0; h < 12; h++) marcas += `<rect x="-5" y="${f2(-R * 0.9)}" width="10" height="${f2(h % 3 ? R * 0.08 : R * 0.15)}" rx="4" fill="${cs}" transform="rotate(${h * 30})"/>`;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <circle r="${R + 24}" fill="${o.marco || "#1D6BFF"}" filter="url(#sombra)"/><circle r="${R + 24}" fill="none" stroke="#000" stroke-width="6" opacity="0.15"/><circle r="${R}" fill="${c}"/>${marcas}
          <g id="o${o.i}-agH"><rect x="-9" y="${f2(-R * 0.48)}" width="18" height="${f2(R * 0.56)}" rx="9" fill="${cs}"/></g>
          <g id="o${o.i}-agM"><rect x="-6" y="${f2(-R * 0.76)}" width="12" height="${f2(R * 0.84)}" rx="6" fill="${cs}"/></g>
          <g id="o${o.i}-agS"><rect x="-2.5" y="${f2(-R * 0.8)}" width="5" height="${f2(R * 0.96)}" rx="2.5" fill="#EF4444"/></g>
          <circle r="${f2(11 * k)}" fill="#EF4444"/>
          <g transform="translate(0 ${f2(fy)}) scale(${f2(sc)})"><g id="o${o.i}-pad">
            <circle cx="-70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/><circle cx="70" cy="46" r="26" fill="#fff" stroke="${cs}" stroke-width="3"/>
            <circle id="o${o.i}-pL" cx="-70" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="48" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="18" width="200" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="4" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="44" y="4" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="${f2((0.4 * R - fy) / sc)}" rx="30" ry="4" fill="#7F1D1D"/>
          </g></g></g></g></g>`;
      }
      case "oficina": {
        // oficina sin ventanas (decorado: ponlo con fondo: true): pared gris, fluorescentes, mesa y un monitor cuyo fondo
        // de pantalla es un sol. o.x0 = borde izquierdo (1800 de ancho); el monitor en o.x0 + 1000; el suelo en 1800
        const x0 = o.x0, mx = x0 + 1000;
        let s = `<rect x="${x0}" y="-900" width="1800" height="2700" fill="#3B4351"/><rect x="${x0}" y="1500" width="1800" height="300" fill="#343B48"/><rect x="${x0}" y="1496" width="1800" height="10" fill="#4A5262"/>`;
        for (const lx of [x0 + 450, x0 + 1350]) s += `<path d="M${lx - 120} 300 L${lx + 120} 300 L${lx + 330} 1800 L${lx - 330} 1800 Z" fill="url(#cono-frio)" opacity="0.6"/><rect x="${lx - 150}" y="286" width="300" height="26" rx="8" fill="#EAF6FF"/>`;
        s += `<g transform="translate(${x0 + 330} 820)"><rect x="-110" y="-80" width="220" height="160" rx="10" fill="#E8ECF1"/><rect x="-92" y="-62" width="184" height="124" rx="6" fill="#CBD3DD"/>${[0, 1, 2].map((k) => `<rect x="-70" y="${-40 + k * 30}" width="${140 - k * 36}" height="12" rx="6" fill="#8D97A5"/>`).join("")}</g>`;
        s += `<rect x="${x0 + 1550}" y="1580" width="110" height="220" rx="14" fill="#4E5868"/><ellipse cx="${x0 + 1605}" cy="1540" rx="90" ry="70" fill="#3E7A52"/><ellipse cx="${x0 + 1570}" cy="1500" rx="50" ry="60" fill="#4C9163"/>`;
        s += `<rect x="${mx - 380}" y="1470" width="760" height="34" rx="8" fill="#C9A27A"/><rect x="${mx - 360}" y="1504" width="26" height="296" fill="#8A6A4C"/><rect x="${mx + 334}" y="1504" width="26" height="296" fill="#8A6A4C"/>`;
        s += `<rect x="${mx - 20}" y="1380" width="40" height="92" fill="#2A2F37"/><rect x="${mx - 110}" y="1458" width="220" height="16" rx="8" fill="#2A2F37"/>`;
        s += `<defs><linearGradient id="o${o.i}-pant" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA3E8"/><stop offset="1" stop-color="#CDEBFB"/></linearGradient><clipPath id="o${o.i}-clip"><rect x="${mx - 230}" y="1110" width="460" height="270" rx="6"/></clipPath></defs>`;
        s += `<rect x="${mx - 250}" y="1092" width="500" height="306" rx="18" fill="#1E2229"/><g clip-path="url(#o${o.i}-clip)"><rect x="${mx - 230}" y="1110" width="460" height="270" fill="url(#o${o.i}-pant)"/>
          <circle cx="${mx + 90}" cy="1190" r="70" fill="#FFF3B0" opacity="0.6"/><circle cx="${mx + 90}" cy="1190" r="44" fill="#FFD23F"/><ellipse cx="${mx - 80}" cy="1400" rx="260" ry="90" fill="#5DBB72"/><ellipse cx="${mx + 160}" cy="1410" rx="220" ry="80" fill="#3E9A5C"/></g>`;
        s += `<rect x="${mx - 200}" y="1478" width="300" height="20" rx="6" fill="#2A2F37"/><rect x="${x0}" y="1800" width="1800" height="900" fill="#262B33"/>`;
        return `<g id="o${o.i}">${s}</g>`;
      }
      case "parque": {
        // un parque de noche, a la izquierda de la tienda (decorado: ponlo con fondo: true). o.x0 … o.x1 = de dónde a
        // dónde; o.arboles = [x, …]; o.banco = x del banco (null, sin banco). El suelo sigue siendo la acera (1800)
        const x0 = o.x0 ?? -2400, x1 = o.x1 ?? 160;
        // con «dia: true», a pleno sol: cielo azul, sol con halo y nubes (tapa el fondo de noche en ese tramo)
        const dia = o.dia ? `<defs><linearGradient id="o${o.i}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA3E8"/><stop offset="1" stop-color="#BFE3FA"/></linearGradient><radialGradient id="o${o.i}-halo"><stop offset="0.35" stop-color="#FFF3B0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></radialGradient></defs>
          <rect x="${x0}" y="-900" width="${x1 - x0}" height="2700" fill="url(#o${o.i}-cielo)"/><circle cx="${o.sol ?? x1 - 700}" cy="${o.solY ?? 560}" r="330" fill="url(#o${o.i}-halo)"/><circle cx="${o.sol ?? x1 - 700}" cy="${o.solY ?? 560}" r="120" fill="#FFD23F"/>
          ${[[x0 + 400, 380, 1], [x0 + 1300, 260, 0.8], [x1 - 300, 420, 0.9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="0.92"><circle r="70"/><circle cx="80" cy="12" r="56"/><circle cx="-80" cy="16" r="50"/><rect x="-130" y="10" width="260" height="56" rx="28"/></g>`).join("")}
          <rect x="${x0}" y="1300" width="${x1 - x0}" height="500" fill="#7CCB8B" opacity="0.55"/>` : "";
        let s = dia + `<rect x="${x0}" y="1540" width="${x1 - x0}" height="252" fill="${o.dia ? "#3E9A5C" : "#1D4630"}"/><rect x="${x0}" y="1536" width="${x1 - x0}" height="10" rx="5" fill="#2C6444"/>`;
        for (let x = x0 + 70, k = 0; x < x1 - 60; x += 140, k++) s += `<ellipse cx="${x}" cy="${1560 + (k % 2) * 10}" rx="96" ry="${54 + (k % 3) * 8}" fill="#183B28"/>`;
        for (let x = x0 + 30, k = 0; x < x1 - 20; x += 46, k++) s += `<path d="M${x} 1792 l8 -${18 + (k % 3) * 6} l8 ${18 + (k % 3) * 6} Z" fill="#2C6444"/>`;
        for (const ax of o.arboles || [x0 + 260, x0 + 1150, x1 - 380]) {
          s += `<rect x="${ax - 24}" y="1120" width="48" height="460" rx="16" fill="#4A3426"/><rect x="${ax - 24}" y="1120" width="14" height="460" rx="7" fill="#5C4232"/>`;
          s += `<path d="M${ax} 1300 L${ax + 90} 1200" stroke="#4A3426" stroke-width="18" stroke-linecap="round"/>`;
          for (const [dx, dy, r, c] of [[-120, 1110, 140, "#1E5236"], [115, 1090, 150, "#1E5236"], [0, 980, 175, "#23603F"], [-60, 1180, 120, "#23603F"], [70, 1190, 115, "#1B4A31"]])
            s += `<circle cx="${ax + dx}" cy="${dy}" r="${r}" fill="${c}"/>`;
          s += `<circle cx="${ax - 50}" cy="930" r="70" fill="#2F7550" opacity="0.6"/>`;
        }
        if (o.banco != null) {
          const b = o.banco;
          s += `<rect x="${b - 150}" y="1700" width="16" height="100" fill="#2C3138"/><rect x="${b + 134}" y="1700" width="16" height="100" fill="#2C3138"/>`;
          for (const y of [1606, 1638]) s += `<rect x="${b - 170}" y="${y}" width="340" height="22" rx="6" fill="#8A5A36"/>`;
          s += `<rect x="${b - 150}" y="1600" width="12" height="104" fill="#2C3138"/><rect x="${b + 138}" y="1600" width="12" height="104" fill="#2C3138"/>`;
          s += `<rect x="${b - 180}" y="1690" width="360" height="24" rx="6" fill="#9C6840"/><rect x="${b - 180}" y="1690" width="360" height="7" rx="3" fill="#B98055"/>`;
        }
        return `<g id="o${o.i}">${s}</g>`;
      }
      case "arbolDiscos": {
        // árbol de discos de frente (o.x = el poste, suelo en 1800). o.pegs = [[dx, y, kg, radio, color, oscuro]]; con kg
        // null el gancho queda vacío, con su cartel (o.vacio, «20 KG» por defecto) encima
        const x = o.x;
        const pegs = o.pegs || [[-150, 1420, "10 KG", 96, "#16A34A", "#14532D"], [150, 1420, "15 KG", 112, "#F59E0B", "#92400E"], [-150, 1640, "25 KG", 140, "#DC2626", "#7F1D1D"], [150, 1640, null, 130]];
        let r = `<rect x="${x - 150}" y="1784" width="300" height="16" rx="6" fill="#363C45"/><rect x="${x - 16}" y="1180" width="32" height="610" rx="8" fill="#4B535E"/><rect x="${x - 16}" y="1180" width="10" height="610" rx="4" fill="#5E6773"/>`;
        for (const [dx, y, kg, R, col, osc] of pegs) {
          r += `<rect x="${Math.min(x, x + dx)}" y="${y - 10}" width="${Math.abs(dx)}" height="20" rx="6" fill="#4B535E"/>`;
          if (kg) r += discoFrente(x + dx, y, R, col, osc, kg);
          else r += `<circle cx="${x + dx}" cy="${y}" r="16" fill="#9AA3AD" stroke="#5E6773" stroke-width="4"/><g transform="translate(${x + dx} ${y - R - 40})"><rect x="-70" y="-26" width="140" height="52" rx="10" fill="#F4F5F7" stroke="#9AA3AD" stroke-width="4"/>${txt(0, 13, o.vacio || "20 KG", 34, "#1E3A8A", 900, "middle", "data-layout-ignore")}</g>`;
        }
        return `<g id="o${o.i}" opacity="0">${r}</g>`;
      }
      case "fitball": {
        // fitball (pelota grande de entrenar) con cara (o.y = suelo; o.r = radio, 100 por defecto); misma cara y
        // animación que el rodillo. Al rodar (xk + rot) gira sobre su centro (pivote = radio)
        const c = o.color || "#8B5CF6", cs = o.colorOscuro || "#5B21B6", R = o.r || 100, k = R / 100;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="${R * 0.9}" ry="${R * 0.1}" fill="#000" opacity="0.25"/>
          <circle cx="0" cy="${-R}" r="${R}" fill="${c}"/>
          <path d="M${-R * 0.98} ${-R * 1.12} Q0 ${-R * 0.7} ${R * 0.98} ${-R * 1.12}" stroke="${cs}" stroke-width="${6 * k}" fill="none" opacity="0.6"/>
          <ellipse cx="${-R * 0.42}" cy="${-R * 1.55}" rx="${R * 0.3}" ry="${R * 0.16}" fill="#fff" opacity="0.28" transform="rotate(-30 ${-R * 0.42} ${-R * 1.55})"/>
          <path d="M${-R * 0.7} ${-R * 0.25} Q0 ${R * 0.05} ${R * 0.7} ${-R * 0.25}" stroke="#000" stroke-width="${10 * k}" fill="none" opacity="0.15"/>
          <g transform="translate(0 ${-R * 1.5}) scale(${0.7 * k})"><g id="o${o.i}-pad">
            <circle cx="-62" cy="46" r="26" fill="#fff"/><circle cx="62" cy="46" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-62" cy="48" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="62" cy="48" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-92" y="18" width="184" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-88" y="4" width="52" height="11" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="36" y="4" width="52" height="11" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="96" rx="30" ry="4" fill="#2E1065"/>
          </g></g>
        </g></g></g>`;
      }
      case "toallaviva": {
        // toalla doblada que habla (o.y = donde se apoya, p. ej. el acolchado del banco; 350 de ancho y 150 de alto),
        // con la cara delante; misma cara y animación que el rodillo. Se mueve con xk / yk / rot (pivote 75)
        const c = o.color || "#F4F6F8", cb = o.colorBorde || "#C9CED6", cs = o.colorOscuro || "#8B95A3", r = o.raya || "#1D6BFF";
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <ellipse cx="0" cy="0" rx="186" ry="12" fill="#000" opacity="0.22"/>
          <rect x="-175" y="-150" width="350" height="150" rx="28" fill="${c}" stroke="${cb}" stroke-width="5"/>
          <path d="M146 -148 Q178 -146 178 -114 L178 -36 Q178 -2 146 -2 Z" fill="${cb}" opacity="0.7"/>
          <rect x="-172" y="-40" width="344" height="16" fill="${r}"/><rect x="-172" y="-18" width="344" height="7" fill="${r}" opacity="0.6"/>
          <rect x="-150" y="-140" width="280" height="14" rx="7" fill="#fff" opacity="0.7"/>
          <g transform="translate(-10 -150)"><g id="o${o.i}-pad">
            <circle cx="-62" cy="46" r="24" fill="#fff" stroke="${cb}" stroke-width="3"/><circle cx="62" cy="46" r="24" fill="#fff" stroke="${cb}" stroke-width="3"/>
            <circle id="o${o.i}-pL" cx="-62" cy="48" r="11" fill="#111317"/><circle id="o${o.i}-pR" cx="62" cy="48" r="11" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-90" y="20" width="180" height="0" fill="${c}"/>
            <rect id="o${o.i}-cejaL" x="-86" y="10" width="48" height="10" rx="5" fill="${cs}"/><rect id="o${o.i}-cejaR" x="38" y="10" width="48" height="10" rx="5" fill="${cs}"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="88" rx="26" ry="4" fill="#0B1533"/>
          </g></g>
        </g></g></g>`;
      }
      case "mancuernavivo": {
        // mancuerna hexagonal de 10 kg con cara en el disco de delante (o.y = suelo); misma cara y animación que el banco
        const hex = (cx, cy, k) => [[-115, -130], [115, -130], [150, -60], [150, 60], [115, 130], [-115, 130], [-150, 60], [-150, -60]].map(([a, b]) => `${f2(cx + a * k * 0.8)},${f2(cy + b * k)}`).join(" ");
        const kg = o.kg || "10 KG";
        // colores opcionales (p. ej. la de 2 kg de neopreno): o.disco, o.discoBorde, o.discoAtras, o.discoAtrasBorde
        const dc = o.disco || "#22262D", db = o.discoBorde || "#3A414B", dt = o.discoAtras || "#15181C", dtb = o.discoAtrasBorde || "#2A2F37";
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1}) translate(-160 -180)">
          <ellipse cx="160" cy="182" rx="330" ry="22" fill="#000" opacity="0.25"/>
          <polygon points="${hex(390, 50, 0.85)}" fill="${dt}" stroke="${dtb}" stroke-width="8"/>
          <rect x="60" y="22" width="300" height="56" rx="14" fill="#AEB6C0"/><rect x="60" y="22" width="300" height="14" rx="7" fill="#D5DBE2"/>
          ${[110, 150, 190, 230, 270, 310].map((x) => `<rect x="${x}" y="34" width="6" height="40" fill="#8A929C"/>`).join("")}
          <g id="o${o.i}-pad"><polygon points="${hex(0, 50, 1)}" fill="${dc}" stroke="${db}" stroke-width="10"/>
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="${dc}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="#C9CED6"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="#C9CED6"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="94" rx="28" ry="4" fill="#E2554B"/>
            ${txt(0, 152, kg, 40, o.kgColor || "#F7C948", 900, "middle", "data-layout-ignore")}</g>
        </g></g></g>`;
      }
      case "comba":
        // comba (cuerda de saltar) entre las dos manos de o.quien; se pinta dos veces: con fondo: true (lado «detras»,
        // detrás del personaje) y sin él (delante). serie.js la gira con o.vueltas ([[momento, vueltas, "lin"], …])
        return `<g id="o${o.i}" opacity="0"><path id="o${o.i}-cuerda" d="" fill="none" stroke="${o.color || "#E4572E"}" stroke-width="${o.grosor || 9}" stroke-linecap="round"/></g>`;
      case "taquillas": {
        // fila de taquillas de vestuario: o.x = borde izquierdo, o.n puertas de o.w de ancho, del suelo (1800) hasta o.alto
        const n = o.n || 5, w = o.w || 200, alto = o.alto || 900, y0 = 1800 - alto;
        let p = `<rect x="${o.x - 10}" y="${y0 - 14}" width="${n * w + 20}" height="${alto + 14}" rx="8" fill="#2A3340"/>`;
        for (let k = 0; k < n; k++) {
          const x = o.x + k * w, col = k % 2 ? "#3F6E9E" : "#4A7DB0";
          p += `<rect x="${x + 6}" y="${y0}" width="${w - 12}" height="${alto - 20}" rx="10" fill="${col}" stroke="#2F5579" stroke-width="4"/>`;
          for (let r = 0; r < 4; r++) p += `<rect x="${x + 50}" y="${y0 + 40 + r * 26}" width="${w - 100}" height="10" rx="5" fill="#2F5579"/>`;
          p += `<rect x="${x + w / 2 - 34}" y="${y0 + 170}" width="68" height="40" rx="8" fill="#E9ECEF"/>${txt(x + w / 2, y0 + 202, String(k + 1), 30, "#2A3340", 900, "middle", "data-layout-ignore")}`;
          p += `<rect x="${x + w - 44}" y="${y0 + alto / 2 - 40}" width="18" height="80" rx="9" fill="#C9CED6"/>`;
          for (let r = 0; r < 4; r++) p += `<rect x="${x + 50}" y="${y0 + alto - 170 + r * 26}" width="${w - 100}" height="10" rx="5" fill="#2F5579"/>`;
        }
        return `<g id="o${o.i}">${p}</g>`;
      }
      case "candado": {
        // candado de combinación con cara (o.x, o.y = arriba del cuerpo); misma cara y animación que el banco.
        // El arco sube al abrirse (o.abre) y las tres ruedas enseñan la combinación (o.combos: [[momento, "123"], …]).
        const rueda = (k) => `<rect x="${-78 + k * 56}" y="138" width="44" height="58" rx="8" fill="#F4F5F7" stroke="#8A929C" stroke-width="4"/><text id="o${o.i}-n${k}" x="${-56 + k * 56}" y="182" font-family="Inter" font-weight="900" font-size="40" fill="#1B1E24" text-anchor="middle" data-layout-ignore>0</text>`;
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-mov"><g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
          <g id="o${o.i}-arco"><path d="M-78 10 V-70 A78 78 0 0 1 78 -70 V10" fill="none" stroke="#AEB6C0" stroke-width="30" stroke-linecap="round"/><path d="M-78 10 V-70 A78 78 0 0 1 78 -70 V10" fill="none" stroke="#D5DBE2" stroke-width="10" stroke-linecap="round" transform="translate(-6 0)"/></g>
          <g id="o${o.i}-pad"><rect x="-130" y="-20" width="260" height="236" rx="34" fill="#F2B33D" stroke="#C98A1A" stroke-width="8"/>
            <rect x="-112" y="-6" width="224" height="16" rx="8" fill="#F7C948"/>
            <circle cx="-70" cy="44" r="26" fill="#fff"/><circle cx="70" cy="44" r="26" fill="#fff"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="12" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="12" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-100" y="16" width="200" height="0" fill="#F2B33D"/>
            <rect id="o${o.i}-cejaL" x="-96" y="2" width="52" height="11" rx="5" fill="#5B3A1A"/><rect id="o${o.i}-cejaR" x="44" y="2" width="52" height="11" rx="5" fill="#5B3A1A"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="100" rx="28" ry="4" fill="#B4322A"/>
            <rect x="-90" y="130" width="180" height="74" rx="12" fill="#5B3A1A"/>${[0, 1, 2].map(rueda).join("")}</g>
        </g></g></g>`;
      }
      case "espejo": {
        // espejo de pared con cara (o.y = borde de abajo); misma cara y animación que el banco
        const x = o.x, y0 = o.y - 580, G = "#C9DDEB";
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${x} ${y0})">
          <rect x="-250" y="-20" width="500" height="600" rx="18" fill="#8E97A1"/><rect x="-230" y="0" width="460" height="560" rx="10" fill="${G}"/>
          <path d="M-200 520 L-60 20 L10 20 L-130 520 Z M-40 520 L90 20 L120 20 L-10 520 Z" fill="#FFFFFF" opacity="0.35"/>
          <g transform="translate(0 70)"><g id="o${o.i}-pad">
            <circle cx="-70" cy="44" r="24" fill="#fff" stroke="#6B7280" stroke-width="4"/><circle cx="70" cy="44" r="24" fill="#fff" stroke="#6B7280" stroke-width="4"/>
            <circle id="o${o.i}-pL" cx="-70" cy="46" r="11" fill="#111317"/><circle id="o${o.i}-pR" cx="70" cy="46" r="11" fill="#111317"/>
            <rect id="o${o.i}-pa" x="-98" y="18" width="196" height="0" fill="${G}"/>
            <rect id="o${o.i}-cejaL" x="-96" y="8" width="52" height="10" rx="5" fill="#374151"/><rect id="o${o.i}-cejaR" x="44" y="8" width="52" height="10" rx="5" fill="#374151"/>
            <ellipse id="o${o.i}-boca" cx="0" cy="96" rx="30" ry="4" fill="#374151"/></g></g>
        </g></g>`;
      }
      case "mochila":
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${o.x} ${o.y})"><rect x="-230" y="-250" width="460" height="250" rx="60" fill="#1A1D23"/><rect x="-230" y="-250" width="460" height="40" rx="20" fill="#2A2F37"/><path d="M-200 -232 H200" stroke="#9AA2AD" stroke-width="6" stroke-dasharray="14 8"/><rect x="-170" y="-150" width="340" height="16" fill="${C.azul}"/>${logo(0, -80, 60)}<path d="M-120 -250 Q-120 -340 0 -340 Q120 -340 120 -250" stroke="#1A1D23" stroke-width="20" fill="none"/></g></g>`;
      case "icono":
        return `<g id="o${o.i}" opacity="0"><g id="o${o.i}-in">${icono(o.icono, 0, 0, o.size || 160, o.color || C.rojo)}</g></g>`;
      case "corazones":
        return `<g id="o${o.i}" opacity="0">${items([0, 1, 2, 3].map((k) => icono(o.icono || "heart", 0, 0, [70, 54, 62, 46][k], o.color || "#FF4D8D")))}</g>`;
      case "flash":
        return `<g id="o${o.i}" opacity="0"><rect id="o${o.i}-in" x="-4000" y="-4000" width="8000" height="8000" fill="#fff" opacity="0"/><circle r="90" fill="url(#o${o.i}-g)"/><radialGradient id="o${o.i}-g"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></g>`;
      case "telarana": {
        const r = o.r || 150;
        let d = "";
        for (let k = 0; k <= 4; k++) { const a = (k / 4) * (Math.PI / 2); d += `M0 0 L${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)} `; }
        for (const q of [0.35, 0.6, 0.85]) { d += `M${(r * q).toFixed(0)} 0 `; for (let k = 1; k <= 4; k++) { const a = (k / 4) * (Math.PI / 2); d += `Q${(Math.cos(a - 0.2) * r * q * 0.8).toFixed(0)} ${(Math.sin(a - 0.2) * r * q * 0.8).toFixed(0)} ${(Math.cos(a) * r * q).toFixed(0)} ${(Math.sin(a) * r * q).toFixed(0)} `; } }
        return `<g id="o${o.i}" opacity="0"><g transform="translate(${o.x} ${o.y}) scale(${o.sx || 1} 1)"><path d="${d}" fill="none" stroke="#E5E7EB" stroke-width="4" opacity="0.8"/></g></g>`;
      }
      default: {
        // las piezas de los episodios virales (piezas-viral.mjs y _viral.js)
        const V2 = piezasViral({ C, icono, txt, logo, productoDe });
        if (V2[o.tipo]) return V2[o.tipo](o);
        throw new Error("objeto desconocido: " + o.tipo);
      }
    }
  }
  // el producto: bote genérico de la tienda
  function productoSVG() {
    return EP.producto ? productoDe(EP.producto.tipo, "producto") : "";
  }
  function productoDe(tipo, id) {
    const tipos = {
      creatina: () => bote(id, 160, 210, "#F4F5F7", C.azul, "#111317", "CREATINA", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "MONOHIDRATO"),
      proteina: () => bote(id, 180, 240, "#111317", C.azul, C.azul, "PROTEÍNA", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "DE SUERO"),
      preentreno: () => bote(id, 190, 210, "#B3261E", "#111317", "#111317", "PRE-WORK", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "CON CAFEÍNA"),
      magnesio: () => bote(id, 190, 200, "#F4F5F7", "#7C3AED", "#111317", "MAGNESIO", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "COMPRIMIDOS"),
      vitaminaD: () => bote(id, 214, 190, "#FFF7E0", "#F59E0B", "#111317", "VITAMINA D", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "D3 · CÁPSULAS"),
      omega3: () => bote(id, 180, 200, "#F4F5F7", "#0EA5E9", "#111317", "OMEGA 3", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "EPA + DHA"),
      isotonica: () => bote(id, 206, 240, "#F4F5F7", "#22C55E", "#111317", "ISOTÓNICA", "#FFFFFF", id === "producto" ? "sub-prod" : id + "-sub", "", "ELECTROLITOS"),
    };
    return tipos[tipo]();
  }
  // la tarjeta REALIDAD, por datos: crece fila a fila, cada fila en su palabra
  function tarjetaReal() {
    const tj = EP.tarjeta;
    if (!tj) return [];
    const x = tj.x,
      y = tj.y,
      w = tj.w || 820;
    const tituloT = tj.titulo || "REALIDAD";
    const wT = Math.round(122 + tituloT.length * 33.5);
    const filas = [
      { id: "r-titulo", t: tj.t0, cx: x + 170, cy: y + 62, abajo: y + 104, svg: `<rect x="${x + 34}" y="${y + 26}" width="${wT}" height="76" rx="38" fill="${C.verdeTxt}"/>${icono(tj.iconoTitulo || "check-circle", x + 84, y + 64, 50, "#fff")}${txt(x + 109 + (wT - 95) / 2, y + 82, tituloT, 50, "#fff", 900)}` },
    ];
    let yy = y + 160;
    tj.filas.forEach((f, k) => {
      const lineas = Array.isArray(f.texto) ? f.texto : [f.texto];
      const fs = f.size || 48;
      const svg = `${icono(f.icono, x + 74, yy, 64, f.color || C.azul)}${lineas.map((l, j) => txt(x + 124, yy + fs * 0.36 + j * (fs + 8), l, fs, f.tinta || C.tinta, 900, "start")).join("")}`;
      filas.push({ id: `r-f${k}`, t: f.t, cx: x + w / 2, cy: yy, abajo: yy + (lineas.length - 1) * (fs + 8) + 40, svg });
      yy += 92 + (lineas.length - 1) * (fs + 8);
    });
    return [{ id: "card-r", x, y, w, h0: 128, t0: tj.t0, hasta: tj.hasta, cierra: tj.cierra, filas }];
  }
  // veredicto: el mito tachado y el sello rojo
  function veredictoSVG() {
    const v = EP.veredicto;
    const fs = v.size || 84;
    const n = v.mito.length;
    const y0 = -40 - ((n - 1) * (fs + 14)) / 2;
    const lineas = v.mito.map((l, k) => txt(0, y0 + k * (fs + 14) + fs * 0.36, l, fs, C.tinta, 900)).join("");
    const tacha = v.mito.map((l, k) => { const y = y0 + k * (fs + 14); const w = ancho(l, fs) / 2 + 16; return `M${-w} ${y + 8} L${w} ${y - 8}`; }).join(" ");
    return `<g id="veredicto" opacity="0"><rect x="-450" y="-330" width="900" height="660" rx="48" fill="#fff" filter="url(#sombra)"/>
    <rect x="-300" y="-290" width="600" height="88" rx="44" fill="${C.tinta}"/>${txt(0, -232, `MITOS DEL GIMNASIO · Nº ${EP.numero}`, 38, "#fff", 900)}
    ${lineas}<path id="veredicto-tacha" d="${tacha}" stroke="${C.rojo}" stroke-width="14" stroke-linecap="round" fill="none" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="110"/>
    <g transform="translate(30 190)"><g id="veredicto-sello" opacity="0"><rect x="-230" y="-95" width="460" height="190" rx="22" fill="#fff" fill-opacity="0.85" stroke="${C.rojo}" stroke-width="14"/>${txt(0, 50, "MITO", 140, C.rojo, 900, "middle", 'letter-spacing="10"')}</g></g></g>`;
  }
  // la llamada: «¿qué mito desmontamos?», el comentario que se escribe y SEGUIR
  function ctaSVG() {
    return `<g id="cta" opacity="0"><rect x="-450" y="-270" width="900" height="540" rx="48" fill="#fff" filter="url(#sombra)"/>
    ${icono(EP.cta.icono || "chat-circle-dots", -370, -170, 70, C.azul)}${txt(55, -150, EP.cta.titulo || "¿QUÉ MITO DESMONTAMOS?", 52, C.tinta, 900)}
    <rect x="-400" y="-90" width="800" height="110" rx="55" fill="#F1F3F6"/>${logo(-345, -35, 38)}
    <text id="cta-escribe" x="-290" y="-20" font-family="Inter" font-weight="700" font-size="48" fill="#4B515B"></text><rect id="cta-cursor" x="-290" y="-62" width="5" height="52" fill="${C.azul}"/>
    ${logo(-350, 160, 62)}${txt(-275, 150, "IRON FUEL", 52, C.tinta, 900, "start")}${txt(-275, 194, "NUTRITION", 28, C.azulTxt, 900, "start", 'letter-spacing="6"')}
    <rect id="boton-fondo" x="80" y="100" width="340" height="110" rx="55" fill="${C.azul}"/>
    <g id="boton-seguir-txt">${txt(250, 174, (EP.cta.boton || [])[0] || "SEGUIR", 56, "#fff", 900)}</g>
    <g id="boton-siguiendo" opacity="0">${icono("check-circle", 122, 155, 52, C.verdeTxt)}${txt(280, 172, (EP.cta.boton || [])[1] || "SIGUIENDO", Math.min(48, Math.floor(270 / (((EP.cta.boton || [])[1] || "SIGUIENDO").length * 0.66))), C.tinta, 900)}</g>
    <g id="dedo-tap" opacity="0">${icono("hand-tap", 0, 0, 140, C.tinta)}</g></g>`;
  }

  const defs = `<defs>
  <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070B"/><stop offset="0.6" stop-color="#0F1522"/><stop offset="1" stop-color="#1B1626"/></linearGradient>
  <linearGradient id="pared-tienda" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${EP.claro ? "#8FA3BF" : "#30343B"}"/><stop offset="1" stop-color="${EP.claro ? "#5D6E88" : "#1F2228"}"/></linearGradient>
  <linearGradient id="acero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F6F8"/><stop offset="0.45" stop-color="#9AA2AD"/><stop offset="0.55" stop-color="#E3E7EC"/><stop offset="1" stop-color="#6E7681"/></linearGradient>
  <linearGradient id="acero-claro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#E4E8EE"/><stop offset="1" stop-color="#AEB5BF"/></linearGradient>
  <linearGradient id="pared-gym" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3A46"/><stop offset="1" stop-color="#1D242C"/></linearGradient>
  <linearGradient id="cono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF2FF" stop-opacity="0.5"/><stop offset="1" stop-color="#EAF2FF" stop-opacity="0"/></linearGradient>
  <linearGradient id="cono-frio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8F1FF" stop-opacity="0.5"/><stop offset="1" stop-color="#D8F1FF" stop-opacity="0"/></linearGradient>
  <linearGradient id="vidrio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.42" stop-color="#fff" stop-opacity="0"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.16"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="0.62" stop-color="#fff" stop-opacity="0.1"/><stop offset="0.66" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="oro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E39B12"/><stop offset="0.5" stop-color="#F9D45C"/><stop offset="1" stop-color="#D88A0C"/></linearGradient>
  <linearGradient id="sombra-mostrador" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.12"/></linearGradient>
  <radialGradient id="charco"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
  <radialGradient id="brillo-suelo" cx="0.5" cy="1" r="0.7"><stop offset="0" stop-color="${C.azul}" stop-opacity="0.28"/><stop offset="1" stop-color="${C.azul}" stop-opacity="0"/></radialGradient>
  <filter id="sombra" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity="0.38"/></filter>
  ${E3D ? `<filter id="vol3d" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b"/><feOffset in="b" dx="-6" dy="-8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="rim"/><feFlood flood-color="#1A0E14" flood-opacity="0.34"/><feComposite in2="rim" operator="in" result="sh"/><feSpecularLighting in="b" surfaceScale="4" specularConstant="0.5" specularExponent="16" lighting-color="#FFF6EA" result="sp"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="spi"/></feMerge></filter>
  <filter id="vol3dS" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant="0.45" specularExponent="20" lighting-color="#FFFFFF" result="sp"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="spi"/></feMerge></filter>
  <filter id="difu" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
  <radialGradient id="ojoBlanco" cx="0.45" cy="0.55" r="0.6"><stop offset="0.6" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE1EA"/></radialGradient>` : ""}
  <filter id="neon" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;

  const CARDS = tarjetaReal();
  const mundo = `<svg id="mundo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">${defs}
<g id="fondo-lejano">${fondoLejano()}</g>
<g id="cam">
  ${calle()}
  ${tienda()}
  ${gimnasio()}
  ${E_.filter((o) => o.fondo || ["cinta", "noche", "cocina", "calendario", "confesionario", "ventana", "polea", "taquillas"].includes(o.tipo)).map(objetoSVG).join("")}
  ${Object.keys(EP.actores).filter((id) => EP.actores[id].detras).map(personaje).join("")}
  ${mostrador()}
  ${productoSVG()}
  ${fachada()}
  ${fachadaGym()}
  <rect x="300" y="1760" width="4200" height="60" fill="url(#brillo-suelo)"/>
  ${E_.filter((o) => o.tipo === "estelas").map(objetoSVG).join("")}
  ${Object.keys(EP.actores).filter((id) => !EP.actores[id].detras).map(personaje).join("")}
  ${E_.filter((o) => !o.fondo && !["cinta", "noche", "estelas", "cocina", "calendario", "confesionario", "ventana", "polea", "taquillas"].includes(o.tipo)).map(objetoSVG).join("")}
  ${validarTarjetas(CARDS).map(tarjetaSVG).join("")}
  ${EP.veredicto ? veredictoSVG() : ""}
  ${ctaSVG()}
</g></svg>`;
  // (el veredicto y la llamada van dentro de la cámara, en el cielo, encima de la tienda)
  const mundoFinal = mundo;

  const VER = EP.veredicto ? { x: 1350, y: -850, ...EP.veredicto } : null;
  const CTAd = { x: 1350, y: 450, ejemplo: "tu mito aquí…", ...EP.cta };
  const IF = { T, D, PJ, F: V.fraseIni.map((a, k) => [+a.toFixed(3), +V.fraseFin[k].toFixed(3)]), CARDS: CARDS.map(sinSVG), EP: { ...EP, veredicto: VER, cta: CTAd }, W: V.palabras.filter((w) => Number.isFinite(w.start)).map((w) => [+w.start.toFixed(3), +w.end.toFixed(3)]) };
  const motor = ["_util.js", "_rig.js", "_obj.js", "_viral.js", "serie.js"].map(rdC).join("\n");
  const mundoHtml = `<template>
<style>
  #root { position: absolute; inset: 0; background: #07090D; overflow: hidden; }
  #mundo-svg { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
</style>
<div id="root" data-composition-id="mundo" data-width="1080" data-height="1920" data-layout-allow-overflow data-layout-allow-overlap>
${mundoFinal}
</div>
<script>
window.__IF = ${JSON.stringify(IF)};
(function () {
  const IF = window.__IF;
  const T = IF.T;
  const D = IF.D;
  const CX = 540,
    CY = 960;
  const SUELO = 1800;
${motor}
})();
(function () {
  const D = window.__IF.D;
  const tl = gsap.timeline({ paused: true });
  const reloj = {
    _t: 0,
    get t() { return this._t; },
    set t(v) { this._t = v; window.__IF.render(v); },
  };
  tl.fromTo(reloj, { t: 0 }, { t: D, duration: D, ease: "none" }, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines["mundo"] = tl;
})();
</script>
</template>
`;

  // ───────────── subtítulos palabra a palabra ─────────────
  const CLAVE = new Set(EP.clave || []);
  // cómo se escribe en pantalla lo que la voz lee «como suena»
  const DISPLAY = EP.display || {};
  function grupos() {
    const ws = [];
    V.palabras.forEach((w, i) => {
      const sig = V.palabras[i + 1];
      if (w.n === "b" && sig && sig.n === "doce") ws.push({ ...w, text: "B12.", n: "b12", end: sig.end });
      else if (w.n === "doce" && i > 0 && V.palabras[i - 1].n === "b") return;
      else ws.push(DISPLAY[w.n] ? { ...w, text: DISPLAY[w.n] + (w.text.match(/[.,:;?!]+$/) || [""])[0] } : w);
    });
    const out = [];
    let g = [];
    const cerrar = () => {
      if (g.length) out.push(g);
      g = [];
    };
    ws.forEach((w, i) => {
      g.push(w);
      const sig = ws[i + 1];
      const fin = /[.:?!,]$/.test(w.text);
      // una palabra corta suelta («la», «el»…) no forma grupo propio si la siguiente llega enseguida
      const pausa = sig ? sig.start - w.end >= 0.15 && !(g.length === 1 && w.text.length <= 3 && sig.start - w.end < 0.4) : true;
      const largo = g.reduce((a, x) => a + x.text.length, 0);
      if (!sig || fin || pausa || g.length >= 4 || (g.length >= 3 && largo > 14) || largo > 18) cerrar();
    });
    // una palabra suelta que solo duraría un instante (menos de 0,3 s hasta el grupo siguiente) se une al grupo
    // anterior si la frase sigue, o si no al siguiente; así dos grupos nunca se pisan en pantalla
    for (let i = out.length - 1; i >= 0; i--) {
      const g1 = out[i], sig = out[i + 1], prev = out[i - 1];
      if (g1.length !== 1 || !sig || sig[0].start - g1[0].start >= 0.34) continue;
      if (prev && prev.length < 5 && !/[.:!?]$/.test(prev[prev.length - 1].text)) prev.push(g1[0]);
      else sig.unshift(g1[0]);
      out.splice(i, 1);
    }
    return out;
  }
  const G = grupos();
  let subs = "";
  let subsJs = "";
  G.forEach((g, gi) => {
    const ini = Math.max(0.1, g[0].start - 0.04);
    const sig = G[gi + 1];
    const fin = sig ? Math.max(ini + 0.3, sig[0].start - 0.04) : D - 0.02;
    const clave = g.find((w) => CLAVE.has(w.n)) || [...g].sort((a, b) => b.text.length - a.text.length).find((w) => w.text.length >= 5);
    const palabras = g
      .map((w, wi) => {
        const t = w.text.replace(/[.,:]$/, "").toUpperCase();
        const k = w === clave;
        return `<span id="s${gi}w${wi}" class="pal${k ? " clave" : ""}">${esc(t)}</span>`;
      })
      .join(" ");
    const chars = g.reduce((a, w) => a + w.text.length + 1, 0);
    const fs_ = EP.subs === "trazo" ? Math.max(76, Math.min(104, Math.floor(1500 / (chars * 0.66)))) : Math.max(58, Math.min(84, Math.floor(940 / (chars * 0.66))));
    // EP.voces: { frase: "#color" } pinta cada voz de un color (para seguir el diálogo sin sonido)
    const nf = V.fraseIni.reduce((r, a, k) => (g[0].start >= a - 0.06 ? k + 1 : r), 1);
    const col = (EP.voces || {})[nf];
    subs += `<div id="s${gi}" class="grupo${col ? " voz" + nf : ""} clip" data-start="${ini.toFixed(3)}" data-duration="${(fin - ini).toFixed(3)}" data-track-index="0" style="font-size:${fs_}px"><div id="s${gi}i" class="caja">${palabras}</div></div>\n`;
    g.forEach((w, wi) => {
      const t = Math.max(ini, w.start) - ini; // tiempos locales del grupo… pero la línea de tiempo es de la composición
      void t;
      // la primera palabra ya está cuando aparece la caja (nunca una caja vacía); las demás saltan en su palabra
      if (wi === 0) subsJs += `tl.fromTo("#s${gi}w${wi}", { opacity: 1, y: 8, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "back.out(2)" }, ${ini.toFixed(3)});\n`;
      else subsJs += `tl.fromTo("#s${gi}w${wi}", { opacity: 0, y: 18, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "back.out(2)" }, ${Math.max(ini, w.start - 0.02).toFixed(3)});\n`;
    });
    subsJs += `tl.fromTo("#s${gi}i", { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "power2.in", immediateRender: false }, ${(fin - 0.08).toFixed(3)});\n`;
  });
  const subtitulosHtml = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    #root .grupo { position: absolute; left: 0; top: 236px; width: 1080px; padding: 0 70px; box-sizing: border-box; text-align: center;
      font-family: Inter; font-weight: 900; line-height: 1.18; color: #fff; overflow: visible;
      text-shadow: 0 4px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.65); letter-spacing: 0.5px; }
    #root .caja { display: inline-block; max-width: 960px; background: rgba(10,11,15,0.92); border-radius: 30px; padding: 12px 20px 16px; }
    #root .pal { display: inline-block; padding: 2px 6px; }${EP.subs === "trazo" ? `
    #root .grupo { top: 232px; line-height: 1.14; text-shadow: 0 8px 0 rgba(0,0,0,0.45); -webkit-text-stroke: 16px #0B0C10; paint-order: stroke fill; }
    #root .caja { background: none; padding: 0; }${Object.entries(EP.voces || {}).map(([n, c]) => `
    #root .voz${n} { color: ${c}; }`).join("")}` : ""}
    #root .clave { background: ${C.azul}; color: #fff; border-radius: 16px; padding: 2px 18px; text-shadow: none; box-shadow: 0 6px 0 rgba(0,0,0,0.35);${EP.subs === "trazo" ? " -webkit-text-stroke: 0; margin: 0 8px;" : ""} }
  </style>
  <div id="root" data-composition-id="subtitulos" data-width="1080" data-height="1920">
  ${subs}</div>
  <script>
    const tl = gsap.timeline({ paused: true });
  ${subsJs}
    window.__timelines = window.__timelines || {};
    window.__timelines["subtitulos"] = tl;
  </script>
  </template>
  `;

  // ───────────── raíces ─────────────
  const raiz = () => `<!doctype html>
  <html lang="es" data-composition-variables='[{"id":"subtitulos","type":"boolean","label":"Subtítulos","default":true}]'>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=1080, height=1920" />
      <title>IronFuel Nutrition</title>
      <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { width: 1080px; height: 1920px; overflow: hidden; background: #07090D; }
        #root { position: relative; width: 1080px; height: 1920px; }
      </style>
    </head>
    <body>
      <div id="root" data-composition-id="main" data-start="0" data-duration="${D.toFixed(3)}" data-width="1080" data-height="1920">
        <div id="mundo" data-composition-id="mundo" data-composition-src="compositions/mundo.html" data-start="0" data-duration="${D.toFixed(3)}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
        <div id="subtitulos" data-composition-id="subtitulos" data-composition-src="compositions/subtitulos.html" data-start="0" data-duration="${D.toFixed(3)}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920"></div>
        <audio id="mezcla" class="clip" src="assets/audio/mezcla.wav" data-start="0" data-duration="${D.toFixed(3)}" data-track-index="2" data-volume="1"></audio>
      </div>
      <script>
        // render sin subtítulos: --variables '{"subtitulos":false}'
        const vars = (window.__hyperframes && window.__hyperframes.getVariables && window.__hyperframes.getVariables()) || {};
        if (vars.subtitulos === false) document.getElementById("subtitulos").style.opacity = "0";
        window.__timelines = window.__timelines || {};
        window.__timelines["main"] = gsap.timeline({ paused: true });
      </script>
    </body>
  </html>
  `;

  // ───────────── sonido ─────────────
  const SFX = (EP.sfx || []).map(([k, f, db, que, dur]) => [tk(k), f, db, que, dur]);
  for (const s of SFX) if (!Number.isFinite(s[0])) throw new Error("efecto sin momento: " + s[3]);
  const cues = {
    duracion: D,
    voz: "assets/audio/voz.wav",
    // la música se puede cambiar por episodio (EP.musica); su curva admite palabras: [[momento, dB], …]
    musica: { archivo: "assets/music/basketball-training.mp3", desde: 60.0, db: -27, ...(EP.musica || {}), ...(EP.musica?.curva ? { curva: EP.musica.curva.map(([k, d]) => [+tk(k).toFixed(3), d]) } : {}) },
    efectos: SFX.map(([t, f, db, que, dur]) => ({ t: +t.toFixed(3), archivo: `assets/sfx/${f}.mp3`, db, que, dur: dur ? +dur.toFixed(3) : null })),
    apariciones: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, +v.toFixed(3)])),
  };
  wr("compositions/mundo.html", mundoHtml);
  wr("compositions/subtitulos.html", subtitulosHtml);
  wr("index.html", raiz());
  wr("tools/cues.json", JSON.stringify(cues, null, 2));
  console.log(`Voz ${durVoz.toFixed(3)} s → vídeo ${D.toFixed(3)} s (${Math.round(D * FPS)} fotogramas a ${FPS} fps)`);
  console.log(`${G.length} grupos de subtítulos · ${SFX.length} efectos · ${Object.keys(T).length} momentos clave`);
  if (V.diferencias.length) {
    console.log("Diferencias guion / voz:");
    V.diferencias.forEach((d) => console.log("  · " + d));
  }
  return { T, D };
}
