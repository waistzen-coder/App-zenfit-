// Piezas de los episodios virales de la tienda (tienda-6 en adelante): lo dibujado. Cómo se mueven: _viral.js.
// Cada una devuelve el SVG de una entrada de EP.objetos; el generador las usa si no conoce el tipo.
export function piezasViral({ C, icono, txt, logo, productoDe }) {
  const g = (o, dentro) => `<g id="o${o.i}" opacity="0">${dentro}</g>`;
  // un táper con su tapa (origen abajo en el centro, 58 de alto)
  const TAPAS = ["#EF4444", "#F59E0B", "#22C55E", "#1D6BFF", "#E85D75", "#14B8A6"];
  const GUISOS = ["#C2571A", "#E0A030", "#8A4B22", "#D9772B", "#B7413A", "#A8742A"];
  const taper = (k) => `<path d="M-96 -46 L96 -46 L86 -4 Q85 0 80 0 L-80 0 Q-85 0 -86 -4 Z" fill="#F4F8FC" opacity="0.92"/><path d="M-90 -32 L90 -32 L83 -7 L-83 -7 Z" fill="${GUISOS[k % 6]}"/><rect x="-104" y="-60" width="208" height="18" rx="8" fill="${TAPAS[k % 6]}"/><rect x="-92" y="-57" width="120" height="5" rx="2.5" fill="#fff" opacity="0.45"/>`;
  // un jamón colgando de la pezuña (origen = de donde cuelga)
  const jamon = `<path d="M0 -14 V26" stroke="#E9D8B4" stroke-width="7"/><path d="M-20 18 L20 18 L17 62 L-17 62 Z" fill="#1C1512"/><path d="M-17 58 Q-22 120 -58 168 Q-96 236 -58 300 Q-22 346 34 330 Q92 308 88 236 Q82 176 34 126 Q20 100 17 58 Z" fill="#8E3B22"/><path d="M-48 190 Q-76 246 -44 292 Q-20 318 14 312 Q-22 262 -14 190 Q-30 172 -48 190 Z" fill="#E8B46A"/><path d="M26 150 Q64 200 66 250" stroke="#B9563A" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-26" y="74" width="52" height="16" rx="6" fill="${C.azul}"/>`;
  const bola = (x, y, r, c) => `<rect x="${x - 4}" y="${y - r - 8}" width="8" height="10" fill="#C9A24A"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="#fff" opacity="0.6"/>`;
  return {
    // otro bote en el mostrador (o.que = tipo de producto)
    bote2: (o) => g(o, productoDe(o.que, `o${o.i}-bote`)),
    // la persiana metálica del gimnasio: cae de golpe en t0
    persiana: (o) => {
      let s = `<clipPath id="o${o.i}-clip"><rect x="2820" y="838" width="1662" height="964"/></clipPath><g clip-path="url(#o${o.i}-clip)"><g id="o${o.i}-hoja">`;
      s += `<rect x="2820" y="838" width="1662" height="964" fill="#7F8A97"/>`;
      for (let y = 838; y < 1790; y += 44) s += `<rect x="2820" y="${y}" width="1662" height="15" fill="#A7B1BD"/><rect x="2820" y="${y + 32}" width="1662" height="12" fill="#5E6874"/>`;
      s += `<rect x="2820" y="1768" width="1662" height="34" fill="#3D454F"/><rect x="3560" y="1740" width="180" height="22" rx="8" fill="#2A3038"/></g></g>`;
      return g(o, s);
    },
    // cartel colgado de una cuerda (o.x, o.y = el clavo); o.lineas, o.fs
    cartel: (o) => {
      const w = o.w || 640, fs = o.size || 74, h = o.lineas.length * (fs + 14) + 64;
      return g(o, `<g id="o${o.i}-mov"><path d="M${-w * 0.36} 92 L0 0 L${w * 0.36} 92" stroke="#E9D8B4" stroke-width="8" fill="none"/><circle r="13" fill="#2A3038"/>
        <rect x="${-w / 2}" y="86" width="${w}" height="${h}" rx="22" fill="#C8262C" filter="url(#sombra)"/><rect x="${-w / 2 + 14}" y="100" width="${w - 28}" height="${h - 28}" rx="14" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>
        ${o.lineas.map((l, k) => txt(0, 86 + 34 + fs * 0.84 + k * (fs + 14), l, fs, "#fff", 900)).join("")}
        <path d="M${-w / 2 - 6} 92 Q${-w / 4} 122 0 92 Q${w / 4} 122 ${w / 2 + 6} 92 L${w / 2 + 6} 78 Q0 60 ${-w / 2 - 6} 78 Z" fill="#fff"/></g>`);
    },
    // guirnalda de bombillas de x1 a x2 a la altura y
    luces: (o) => {
      const col = ["#FF4D4D", "#FFD23F", "#3CFF8F", "#5AB0FF", "#FF7AD9"], paso = o.paso || 260;
      let d = "", b = "", k = 0;
      for (let x = o.x1; x < o.x2 - 5; x += paso) {
        d += `M${x} ${o.y} Q${x + paso / 2} ${o.y + 74} ${x + paso} ${o.y} `;
        for (const u of [0.1, 0.3, 0.5, 0.7, 0.9]) {
          const by = o.y + 74 * 2 * u * (1 - u);
          b += `<g class="luz" transform="translate(${x + paso * u} ${by.toFixed(0)})"><circle cy="16" r="26" fill="${col[k % 5]}" opacity="0.28"/><ellipse cy="16" rx="10" ry="14" fill="${col[k % 5]}"/><circle cx="-3" cy="11" r="3" fill="#fff" opacity="0.8"/></g>`;
          k++;
        }
      }
      return g(o, `<path d="${d}" stroke="#14331F" stroke-width="7" fill="none"/>${b}`);
    },
    // la nieve de toda la pantalla (se pinta fuera de la cámara) y el manto en la acera
    nieve: (o) => {
      let s = "";
      for (let k = 0; k < 70; k++) s += `<circle class="copo2" r="${3 + (k * 7) % 8}" fill="#fff" opacity="${0.45 + ((k * 13) % 50) / 100}"/>`;
      return g(o, s);
    },
    manto: (o) => {
      let d = `M${o.x1} 1812 L${o.x1} 1794 `;
      for (let x = o.x1, k = 0; x < o.x2; x += 120, k++) d += `Q${x + 60} ${1776 - (k % 3) * 7} ${x + 120} 1794 `;
      return g(o, `<path d="${d} L${o.x2} 1912 L${o.x1} 1912 Z" fill="#EAF2FB"/><rect x="${o.x1}" y="1880" width="${o.x2 - o.x1}" height="34" fill="#C5D5E8"/>`);
    },
    // la torre de táperes, entre las dos manos de «quien»: van cayendo desde arriba
    torre: (o) => g(o, Array.from({ length: o.n }, (_, k) => `<g id="o${o.i}-t${k}" opacity="0">${taper(k)}</g>`).join("")),
    // la barra con dos jamones, sobre los hombros de «quien»
    jamonera: (o) => g(o, `<rect x="-275" y="-10" width="550" height="20" rx="10" fill="#C4CBD2"/><rect x="-275" y="-10" width="550" height="7" rx="3.5" fill="#fff" opacity="0.6"/>${[-1, 1].map((l) => `<g transform="translate(${l * 235} 0)"><g id="o${o.i}-j${l < 0 ? 0 : 1}">${jamon}</g></g>`).join("")}`),
    // mesa con mantel (o.x, 1800 en el suelo; alto o.h) y lo que lleve encima
    mesa: (o) => {
      const w = o.w || 760, y = 1800 - (o.h || 330), x = o.x;
      let s = `<rect x="${x - w / 2 + 40}" y="${y + 40}" width="34" height="${1800 - y - 40}" fill="#6B4423"/><rect x="${x + w / 2 - 74}" y="${y + 40}" width="34" height="${1800 - y - 40}" fill="#6B4423"/>`;
      s += `<path d="M${x - w / 2} ${y} H${x + w / 2} L${x + w / 2 + 14} ${y + 176} `;
      for (let k = 0; k < 8; k++) { const px = x + w / 2 + 14 - ((k + 1) * (w + 28)) / 8; s += `Q${px + (w + 28) / 16} ${y + 214} ${px} ${y + 176} `; }
      s += `Z" fill="${o.mantel || "#F4F5F7"}"/>`;
      if (o.cuadros) for (let k = 0; k < 10; k++) s += `<rect x="${x - w / 2 + 8 + (k * w) / 10}" y="${y + 4}" width="${w / 20}" height="174" fill="${o.cuadros}" opacity="0.55"/>`;
      if (o.cuadros) for (const dy of [26, 82, 138]) s += `<rect x="${x - w / 2 - 6}" y="${y + dy}" width="${w + 12}" height="28" fill="${o.cuadros}" opacity="0.45"/>`;
      s += `<rect x="${x - w / 2 - 12}" y="${y - 14}" width="${w + 24}" height="22" rx="10" fill="${o.borde || "#fff"}"/>`;
      const P = {
        plato: (px) => `<ellipse cx="${px}" cy="${y - 14}" rx="118" ry="17" fill="#fff"/><ellipse cx="${px}" cy="${y - 14}" rx="118" ry="17" fill="none" stroke="#C9CED6" stroke-width="4"/><path d="M${px - 88} ${y - 18} Q${px} ${y - 104} ${px + 88} ${y - 18} Z" fill="#7A4A22"/>${[-52, -26, 0, 26, 50].map((d, k) => `<ellipse cx="${px + d}" cy="${y - 34 - (k % 2) * 16}" rx="13" ry="9" fill="${k % 2 ? "#E88B2E" : "#A9682F"}"/>`).join("")}`,
        olla: (px) => `<rect x="${px - 122}" y="${y - 112}" width="22" height="26" rx="10" fill="#3A3F47"/><rect x="${px + 100}" y="${y - 112}" width="22" height="26" rx="10" fill="#3A3F47"/><path d="M${px - 104} ${y - 134} H${px + 104} V${y - 34} Q${px + 104} ${y - 10} ${px + 80} ${y - 10} H${px - 80} Q${px - 104} ${y - 10} ${px - 104} ${y - 34} Z" fill="#D8343A"/><rect x="${px - 114}" y="${y - 148}" width="228" height="22" rx="10" fill="#F0555B"/><rect x="${px - 88}" y="${y - 120}" width="16" height="86" rx="8" fill="#fff" opacity="0.35"/>`,
        taperes: (px) => [0, 1, 2].map((k) => `<g transform="translate(${px} ${y - 12 - k * 58})">${taper(k + (px > x ? 3 : 0))}</g>`).join(""),
        pavo: (px) => `<ellipse cx="${px}" cy="${y - 12}" rx="140" ry="18" fill="#DDE2E8"/><path d="M${px - 104} ${y - 20} Q${px - 116} ${y - 122} ${px} ${y - 128} Q${px + 112} ${y - 122} ${px + 100} ${y - 20} Z" fill="#B5651D"/><path d="M${px - 74} ${y - 84} Q${px - 20} ${y - 122} ${px + 40} ${y - 108}" stroke="#E09A4E" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M${px + 84} ${y - 50} L${px + 138} ${y - 92}" stroke="#B5651D" stroke-width="34" stroke-linecap="round"/><circle cx="${px + 146}" cy="${y - 100}" r="15" fill="#F4F5F7"/>`,
        copas: (px) => [-34, 34].map((d) => `<path d="M${px + d - 20} ${y - 96} H${px + d + 20} Q${px + d + 18} ${y - 48} ${px + d} ${y - 44} Q${px + d - 18} ${y - 48} ${px + d - 20} ${y - 96} Z" fill="#F7D36B" opacity="0.9"/><rect x="${px + d - 3}" y="${y - 46}" width="6" height="32" fill="#DCE6F0"/><rect x="${px + d - 18}" y="${y - 18}" width="36" height="6" rx="3" fill="#DCE6F0"/>`).join(""),
      };
      for (const { que, dx } of o.encima || []) s += P[que](x + dx);
      return g(o, s);
    },
    // el salón de casa en Navidad (fondo): pared cálida, ventana con nieve, árbol, sofá y lámpara. o.x = borde izquierdo
    salon: (o) => {
      const x = o.x;
      let s = `<rect x="${x}" y="-1200" width="1900" height="2980" fill="#8A3F3A"/>`;
      for (let k = 0; k < 19; k++) s += `<rect x="${x + k * 100}" y="-1200" width="50" height="2980" fill="#94473F"/>`;
      s += `<rect x="${x}" y="1470" width="1900" height="300" fill="#F0E2CB"/><rect x="${x}" y="1456" width="1900" height="20" fill="#fff"/>`;
      for (let k = 0; k < 10; k++) s += `<rect x="${x + 24 + k * 190}" y="1510" width="150" height="220" rx="8" fill="none" stroke="#D9C6A6" stroke-width="8"/>`;
      s += `<rect x="${x}" y="1764" width="1900" height="940" fill="#7A5232"/><rect x="${x}" y="1764" width="1900" height="36" fill="#9A6B43"/>`;
      s += `<ellipse cx="${x + 820}" cy="1840" rx="640" ry="62" fill="#C8433F"/><ellipse cx="${x + 820}" cy="1840" rx="560" ry="46" fill="none" stroke="#F6E3B4" stroke-width="10"/>`;
      // ventana con la noche y nieve en el alféizar
      s += `<rect x="${x + 130}" y="880" width="420" height="420" rx="14" fill="#fff"/><rect x="${x + 152}" y="902" width="376" height="376" fill="#1B2A4A"/><circle cx="${x + 440}" cy="980" r="38" fill="#FFF3C4"/>${[[190, 960], [260, 1060], [330, 940], [400, 1120], [230, 1180], [480, 1080], [350, 1210]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="7" fill="#fff" opacity="0.9"/>`).join("")}<rect x="${x + 332}" y="902" width="16" height="376" fill="#fff"/><rect x="${x + 152}" y="1082" width="376" height="16" fill="#fff"/><path d="M${x + 118} 1300 Q${x + 220} 1262 ${x + 340} 1290 Q${x + 460} 1262 ${x + 562} 1300 Z" fill="#EAF2FB"/><rect x="${x + 110}" y="1298" width="460" height="22" rx="8" fill="#fff"/>`;
      // árbol
      const ax = x + 1330;
      s += `<rect x="${ax - 34}" y="1650" width="68" height="130" fill="#5B3A22"/><path d="M${ax - 90} 1700 H${ax + 90} L${ax + 70} 1796 H${ax - 70} Z" fill="#C8262C"/>`;
      for (const [y, w, h] of [[1690, 300, 330], [1500, 245, 300], [1310, 185, 260]]) s += `<path d="M${ax} ${y - h} L${ax + w} ${y} Q${ax + w / 2} ${y + 40} ${ax} ${y + 6} Q${ax - w / 2} ${y + 40} ${ax - w} ${y} Z" fill="#1F7A44"/><path d="M${ax} ${y - h} L${ax + w * 0.3} ${y + 8} Q${ax + w * 0.1} ${y + 14} ${ax} ${y + 6} Q${ax - w / 2} ${y + 40} ${ax - w} ${y} Z" fill="#2A9455"/>`;
      s += [[-150, 1660, "#FFD23F"], [40, 1600, "#EF4444"], [170, 1670, "#5AB0FF"], [-90, 1480, "#EF4444"], [90, 1440, "#FFD23F"], [-20, 1330, "#FF7AD9"], [60, 1250, "#5AB0FF"], [-60, 1200, "#FFD23F"]].map(([a, b, c]) => bola(ax + a, b, 24, c)).join("");
      s += `<path d="M${ax} 990 l16 40 42 3 -32 27 11 42 -37 -23 -37 23 11 -42 -32 -27 42 -3 Z" fill="#FFD23F"/>`;
      // regalos y cuadro
      s += [[ax - 250, 120, 100, C.azul, "#fff"], [ax + 170, 150, 120, "#F59E0B", "#C8262C"]].map(([a, w, h, c, l]) => `<rect x="${a}" y="${1790 - h}" width="${w}" height="${h}" rx="8" fill="${c}"/><rect x="${a + w / 2 - 11}" y="${1790 - h}" width="22" height="${h}" fill="${l}"/><path d="M${a + w / 2} ${1790 - h} q-44 -46 -50 -10 q4 14 50 10 q44 -46 50 -10 q-4 14 -50 10" fill="${l}"/>`).join("");
      s += `<rect x="${x + 680}" y="900" width="300" height="220" rx="10" fill="#C9A24A"/><rect x="${x + 700}" y="920" width="260" height="180" fill="#F4E9D2"/>${logo(x + 830, 1010, 76)}`;
      return `<g id="o${o.i}" opacity="0">${s}</g>`;
    },
    // el arco de META de la carrera (o.x)
    meta: (o) => g(o, `<rect x="${o.x - 330}" y="960" width="30" height="840" fill="#C9CED6"/><rect x="${o.x + 300}" y="960" width="30" height="840" fill="#C9CED6"/><rect x="${o.x - 350}" y="900" width="700" height="170" rx="20" fill="${C.azul}"/>${Array.from({ length: 24 }, (_, k) => `<rect x="${o.x - 336 + (k % 12) * 56}" y="${1070 + Math.floor(k / 12) * 28}" width="28" height="28" fill="#fff" transform="translate(${Math.floor(k / 12) * 28} 0)"/>`).join("")}${txt(o.x, 1028, "META", 130, "#fff", 900, "middle", 'letter-spacing="14"')}`),
  };
}
