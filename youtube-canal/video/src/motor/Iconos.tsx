import React from "react";
import { C } from "./tema";

/** Iconos dibujados a mano, centrados en (0,0) y de unos 120 px. `f` anima los que se mueven. */
const T = { stroke: C.tinta, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Moneda: React.FC<{ r?: number; brillo?: number }> = ({ r = 40, brillo = 0 }) => (
  <g>
    <circle r={r} fill={C.oro} {...T} />
    <circle r={r * 0.72} fill="none" stroke={C.rojoOscuro} strokeWidth={4} opacity={0.5} />
    <path d={`M ${-r * 0.22} ${-r * 0.4} Q ${r * 0.35} ${-r * 0.45} ${r * 0.18} ${0} Q ${r * 0.4} ${r * 0.1} ${r * 0.05} ${r * 0.42} L ${-r * 0.22} ${r * 0.42} Z`} fill={C.oroClaro} stroke={C.rojoOscuro} strokeWidth={3} opacity={0.9} />
    <path d={`M ${-r * 0.55} ${-r * 0.35} Q ${-r * 0.45} ${-r * 0.6} ${-r * 0.2} ${-r * 0.65}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7 + brillo * 0.3} />
  </g>
);


/** Frasco de botica con etiqueta de una o dos líneas. */
const Frasco: React.FC<{ vidrio: string; etiqueta: string[]; colorEtiqueta?: string }> = ({ vidrio, etiqueta, colorEtiqueta = C.papelClaro }) => (
  <g {...T}>
    <path d="M -62 74 L -62 -18 Q -62 -46 -24 -52 L -24 -80 L 24 -80 L 24 -52 Q 62 -46 62 -18 L 62 74 Q 0 86 -62 74 Z" fill={vidrio} />
    <rect x={-19} y={-104} width={38} height={28} rx={6} fill="#C9975E" />
    <rect x={-56} y={-8} width={112} height={etiqueta.length > 1 ? 62 : 42} rx={6} fill={colorEtiqueta} strokeWidth={4} />
    {etiqueta.map((t, k) => (
      <text key={k} x={0} y={(etiqueta.length > 1 ? 18 : 22) + k * 26} textAnchor="middle" fontSize={k === 0 ? 18 : 13} fontWeight={900} fill={C.tinta} strokeWidth={0} fontFamily="Arial Black, sans-serif">{t}</text>
    ))}
    <path d="M -48 -22 L -48 60" fill="none" stroke="#fff" strokeWidth={7} opacity={0.45} />
  </g>
);

const iconos: Record<string, (f: number) => React.ReactNode> = {
  moneda: () => <Moneda r={48} />,
  heno: () => (
    <g {...T}>
      <path d="M -50 40 L -30 -40 M -25 40 L -12 -50 M 0 40 L 0 -55 M 25 40 L 12 -50 M 50 40 L 30 -40" stroke={C.oro} strokeWidth={12} />
      <path d="M -50 40 L -30 -40 M -25 40 L -12 -50 M 0 40 L 0 -55 M 25 40 L 12 -50 M 50 40 L 30 -40" stroke={C.tinta} strokeWidth={3} opacity={0.5} />
      <rect x={-40} y={-2} width={80} height={18} rx={6} fill={C.madera} />
    </g>
  ),
  pan: () => (
    <g {...T}>
      <path d="M -58 20 Q -60 -40 0 -44 Q 60 -40 58 20 Q 0 36 -58 20 Z" fill={C.maderaClara} />
      <path d="M -30 -20 l 12 14 M 0 -28 l 12 14 M 30 -20 l 12 14" stroke={C.madera} strokeWidth={6} />
    </g>
  ),
  bota: () => (
    <g {...T}>
      <path d="M -30 -50 L 10 -50 L 12 10 L 55 22 Q 62 44 40 46 L -32 46 Z" fill={C.madera} />
      <path d="M -26 -30 L 8 -30 M -26 -12 L 8 -12 M -26 6 L 12 6" stroke={C.tinta} strokeWidth={4} />
      <path d="M -36 46 L 46 46" strokeWidth={9} />
    </g>
  ),
  tunica: () => (
    <g {...T}>
      <path d="M -22 -50 L 22 -50 L 58 -30 L 44 -8 L 30 -14 L 34 50 L -34 50 L -30 -14 L -44 -8 L -58 -30 Z" fill={C.rojo} />
      <path d="M -10 -50 Q 0 -38 10 -50" fill="none" strokeWidth={5} />
    </g>
  ),
  fiesta: (f) => (
    <g {...T}>
      <path d="M -40 -50 L 40 -50 L 30 -30 Q 52 0 30 46 L -30 46 Q -52 0 -30 -30 Z" fill={C.maderaClara} />
      <path d="M -36 -2 Q 0 10 36 -2" fill="none" stroke={C.rojo} strokeWidth={8} />
      <path d="M -40 -50 Q -64 -40 -52 -12 M 40 -50 Q 64 -40 52 -12" fill="none" strokeWidth={8} />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} x={-80 + k * 40} y={-100 + ((f * 3 + k * 23) % 60)} width={12} height={20} rx={3}
          fill={[C.rojo, C.oro, C.azul, C.verde, C.oro][k]} transform={`rotate(${(f * 6 + k * 50) % 360} ${-74 + k * 40} ${-90 + ((f * 3 + k * 23) % 60)})`} strokeWidth={3} />
      ))}
    </g>
  ),
  interrogacion: () => (
    <text x={0} y={42} textAnchor="middle" fontSize={130} fontFamily="Luckiest Guy, Arial Black" fill={C.rojo} stroke={C.tinta} strokeWidth={6} paintOrder="stroke">?</text>
  ),
  saco: () => (
    <g {...T}>
      <path d="M -40 -40 Q -70 50 0 52 Q 70 50 40 -40 Q 0 -54 -40 -40 Z" fill="#E7D3A8" />
      <path d="M -30 -42 Q 0 -30 30 -42 L 22 -62 Q 0 -54 -22 -62 Z" fill="#E7D3A8" />
      <text x={0} y={20} textAnchor="middle" fontSize={24} fontWeight={900} fill={C.madera} stroke="none" fontFamily="Montserrat, Arial Black, sans-serif">TRIGO</text>
    </g>
  ),
  molino: (f) => (
    <g {...T}>
      <ellipse cx={0} cy={30} rx={70} ry={26} fill={C.grisClaro} />
      <rect x={-70} y={-4} width={140} height={34} fill={C.grisClaro} stroke="none" />
      <path d="M -70 -4 L -70 30 M 70 -4 L 70 30" />
      <ellipse cx={0} cy={-4} rx={70} ry={26} fill={C.hierro} />
      <ellipse cx={0} cy={-4} rx={12} ry={5} fill={C.tinta} />
      <g transform={`rotate(${f * 9} 0 -4) `}>
        <line x1={0} y1={-4} x2={52} y2={-4} strokeWidth={0} />
      </g>
      {(() => {
        const a = (f * 9 * Math.PI) / 180;
        const px = Math.cos(a) * 50, py = -4 + Math.sin(a) * 18;
        return <g><line x1={px} y1={py} x2={px} y2={py - 46} stroke={C.madera} strokeWidth={12} /><line x1={px} y1={py} x2={px} y2={py - 46} strokeWidth={3} opacity={0.4} /></g>;
      })()}
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle key={k} cx={-80 + ((k * 31 + f * 2) % 160)} cy={46 + (k % 2) * 6} r={4} fill="#F3EAD2" strokeWidth={2} />
      ))}
    </g>
  ),
  cuenco: () => (
    <g {...T}>
      <path d="M -40 -30 Q -30 -60 0 -46 Q 30 -60 40 -30" fill="none" stroke={C.gris} strokeWidth={5} />
      <path d="M -60 -6 Q -56 50 0 50 Q 56 50 60 -6 Z" fill={C.maderaClara} />
      <ellipse cx={0} cy={-6} rx={60} ry={14} fill="#F3E6C4" />
    </g>
  ),
  galleta: () => (
    <g {...T}>
      <rect x={-52} y={-38} width={104} height={76} rx={14} fill={C.maderaClara} />
      {[-26, 0, 26].map((x) => [-14, 12].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill={C.madera} strokeWidth={0} />))}
    </g>
  ),
  legumbres: () => (
    <g {...T}>
      <path d="M -60 0 Q -54 50 0 50 Q 54 50 60 0 Z" fill={C.maderaClara} />
      {[[-34, -4], [-12, -10], [12, -6], [34, -2], [-22, 8], [2, 6], [24, 10]].map(([x, y], k) => (
        <ellipse key={k} cx={x} cy={y} rx={11} ry={8} fill="#C99A5B" strokeWidth={4} />
      ))}
    </g>
  ),
  queso: () => (
    <g {...T}>
      <path d="M -60 30 L 60 30 L 60 -10 L -60 -40 Z" fill={C.oroClaro} />
      <path d="M -60 -40 L 60 -10" strokeWidth={7} />
      <circle cx={-20} cy={8} r={8} fill={C.oro} strokeWidth={4} /><circle cx={22} cy={14} r={6} fill={C.oro} strokeWidth={4} />
    </g>
  ),
  tocino: () => (
    <g {...T}>
      <path d="M -60 -20 Q -30 -40 0 -20 Q 30 0 60 -20 L 60 20 Q 30 40 0 20 Q -30 0 -60 20 Z" fill="#E98C7D" />
      <path d="M -60 0 Q -30 -20 0 0 Q 30 20 60 0" fill="none" stroke="#fff" strokeWidth={8} />
    </g>
  ),
  carne: () => (
    <g {...T}>
      <path d="M -50 10 Q -60 -40 -10 -44 Q 40 -46 36 0 Q 30 40 -20 42 Q -46 40 -50 10 Z" fill="#B5553F" />
      <path d="M 30 12 L 62 40" strokeWidth={16} stroke={C.tinta} />
      <path d="M 30 12 L 62 40" strokeWidth={9} stroke="#fff" />
      <circle cx={66} cy={36} r={9} fill="#fff" strokeWidth={5} /><circle cx={58} cy={46} r={9} fill="#fff" strokeWidth={5} />
    </g>
  ),
  calcetin: () => (
    <g {...T}>
      <path d="M -20 -54 L 20 -54 L 22 14 Q 60 16 58 40 Q 56 58 30 56 L -12 54 Q -26 52 -22 30 Z" fill="#7FA8D6" />
      <path d="M -20 -40 L 20 -40 M -20 -26 L 21 -26" stroke="#fff" strokeWidth={7} />
    </g>
  ),
  sandalia: () => (
    <g {...T}>
      <path d="M -22 -56 Q 22 -60 24 -20 L 22 48 Q 0 62 -22 48 L -26 -20 Q -28 -50 -22 -56 Z" fill={C.maderaClara} />
      <path d="M -26 -12 L 24 -20 M -24 12 L 24 6 M -22 34 L 22 30" stroke={C.madera} strokeWidth={8} />
    </g>
  ),
  calzoncillo: () => (
    <g {...T}>
      <path d="M -60 -36 L 60 -36 L 56 -8 Q 30 4 26 40 L 6 40 Q 2 10 0 8 Q -2 10 -6 40 L -26 40 Q -30 4 -56 -8 Z" fill="#fff" />
      <path d="M -60 -36 L 60 -36 L 59 -24 L -59 -24 Z" fill={C.rojo} />
      {[-30, 10, 36].map((x, k) => <circle key={k} cx={x} cy={-4 + (k % 2) * 8} r={5} fill={C.rojo} strokeWidth={0} />)}
    </g>
  ),
  cebada: () => (
    <g {...T}>
      {[-26, 0, 26].map((x) => (
        <g key={x} transform={`translate(${x} 0) rotate(${x / 3})`}>
          <line x1={0} y1={60} x2={0} y2={-20} stroke={C.verde} strokeWidth={7} />
          {[-50, -36, -22, -8].map((y) => <ellipse key={y} cx={0} cy={y} rx={9} ry={11} fill={C.oro} strokeWidth={4} />)}
          <line x1={0} y1={-56} x2={0} y2={-80} strokeWidth={3} />
        </g>
      ))}
    </g>
  ),
  tienda: () => (
    <g {...T}>
      <path d="M -80 50 L 0 -60 L 80 50 Z" fill="#D9C29A" />
      <path d="M 0 -60 L -22 50 L 22 50 Z" fill={C.madera} />
      <line x1={0} y1={-60} x2={0} y2={-82} strokeWidth={6} />
    </g>
  ),
  cofre: (f) => (
    <g {...T}>
      <rect x={-64} y={-20} width={128} height={70} rx={8} fill={C.madera} />
      <path d={`M -64 -20 Q 0 ${-74 - Math.abs(Math.sin(f * 0.1)) * 6} 64 -20 Z`} fill={C.maderaClara} />
      <rect x={-12} y={-24} width={24} height={30} rx={4} fill={C.oro} strokeWidth={5} />
      <path d="M -64 18 L 64 18" stroke={C.tinta} strokeWidth={5} />
      <g transform="translate(30 -50)"><Moneda r={16} /></g>
    </g>
  ),
  estandarte: () => (
    <g {...T}>
      <line x1={0} y1={-90} x2={0} y2={110} stroke={C.tinta} strokeWidth={14} />
      <line x1={0} y1={-90} x2={0} y2={110} stroke={C.madera} strokeWidth={7} />
      <rect x={-34} y={-56} width={68} height={56} fill={C.rojo} strokeWidth={6} />
      <text x={0} y={-18} textAnchor="middle" fontSize={22} fill={C.oroClaro} stroke="none" fontFamily="Luckiest Guy, Arial Black">SPQR</text>
      <path d="M -26 -100 Q 0 -128 26 -100 Q 0 -110 -26 -100 Z" fill={C.oro} strokeWidth={5} />
      <circle cx={0} cy={-100} r={10} fill={C.oro} strokeWidth={5} />
    </g>
  ),
  tablilla: () => (
    <g {...T}>
      <rect x={-56} y={-40} width={112} height={80} rx={6} fill={C.maderaClara} />
      {[-18, -2, 14].map((y) => <path key={y} d={`M -40 ${y} q 10 -5 20 0 t 20 0 t 20 0 t 20 0`} fill="none" stroke={C.tinta} strokeWidth={3} />)}
    </g>
  ),
  tesera: () => (
    <g {...T}>
      <rect x={-40} y={-50} width={80} height={100} rx={8} fill={C.maderaClara} />
      <text x={0} y={22} textAnchor="middle" fontSize={64} fill={C.rojo} stroke="none" fontFamily="Luckiest Guy, Arial Black">IV</text>
    </g>
  ),
  tarta: () => (
    <g {...T}>
      <rect x={-56} y={-10} width={112} height={56} rx={10} fill="#F2B5C4" />
      <path d="M -56 6 Q -42 20 -28 6 Q -14 20 0 6 Q 14 20 28 6 Q 42 20 56 6" fill="none" stroke="#fff" strokeWidth={7} />
      <line x1={0} y1={-10} x2={0} y2={-44} stroke={C.azul} strokeWidth={9} />
      <path d="M 0 -48 q -8 -12 0 -24 q 8 12 0 24 Z" fill={C.oro} strokeWidth={4} />
    </g>
  ),
  casa: (f) => {
    const abierta = Math.max(0, Math.min(1, 1 - (f - 12) / 5));
    return (
      <g {...T}>
        <path d="M -70 -10 L 0 -70 L 70 -10 Z" fill={C.rojo} />
        <rect x={-56} y={-10} width={112} height={90} fill={C.papelClaro} />
        <rect x={-18} y={24} width={36} height={56} fill={C.tinta} />
        <rect x={-18} y={24} width={36 * (1 - abierta * 0.85)} height={56} fill={C.madera} />
        <rect x={-46} y={6} width={22} height={20} fill="#8EC5F0" strokeWidth={5} />
      </g>
    );
  },
  mostrador: (f) => (
    <g {...T}>
      {/* frente pintado de ocre, con un panel rojo (pato) y otro crema (gallo), como el de la Regio V */}
      <rect x={-150} y={-22} width={300} height={122} rx={6} fill="#E8B44A" />
      <rect x={-132} y={-6} width={122} height={92} rx={4} fill="#C8442E" strokeWidth={5} />
      <rect x={10} y={-6} width={122} height={92} rx={4} fill="#F3E1B8" strokeWidth={5} />
      <g transform="translate(-68 44)" strokeWidth={4}>
        <path d="M -12 -4 Q -18 -22 -24 -26" fill="none" strokeWidth={9} stroke="#3E7A54" />
        <ellipse cx={8} cy={4} rx={30} ry={15} fill="#B98A5A" />
        <path d="M 30 0 L 44 -8 L 40 8 Z" fill="#5A4636" />
        <circle cx={-26} cy={-27} r={11} fill="#3E7A54" />
        <path d="M -36 -28 L -50 -24 L -36 -21 Z" fill={C.oro} />
        <path d="M -18 -10 q 6 2 10 -2" fill="none" stroke="#fff" strokeWidth={4} />
      </g>
      <g transform="translate(72 46)" strokeWidth={4}>
        <path d="M -16 -6 Q -40 -34 -30 -2 Q -42 -20 -34 10 Z" fill="#2E2A26" />
        <ellipse cx={0} cy={4} rx={22} ry={18} fill="#D9762F" />
        <circle cx={18} cy={-16} r={9} fill="#D9762F" />
        <path d="M 12 -24 q 3 -10 7 -3 q 3 -9 7 1 Z" fill={C.rojo} />
        <path d="M 26 -16 L 34 -13 L 26 -10 Z" fill={C.oro} />
        <path d="M -4 20 L -6 34 M 6 20 L 8 34" fill="none" />
      </g>
      {/* encimera de mármol vista desde arriba, con las bocas de las tinajas llenas de guiso */}
      <path d="M -166 -22 L 166 -22 L 144 -70 L -144 -70 Z" fill="#EFE7DA" />
      {[-92, 0, 92].map((x, k) => (
        <g key={x}>
          <ellipse cx={x} cy={-45} rx={31} ry={11} fill="#C8673E" strokeWidth={5} />
          <ellipse cx={x} cy={-45} rx={22} ry={6} fill={["#8A5A2B", "#B5651D", "#6B7F3A"][k]} strokeWidth={3} />
          {[0, 1].map((j) => {
            const fase = ((f * 0.04 + j * 0.5 + k * 0.3) % 1);
            return (
              <path key={j} d={`M ${x - 6 + j * 12} ${-56 - fase * 40} q 8 -8 0 -16 q -8 -8 0 -16`} fill="none" stroke="#fff" strokeWidth={4}
                opacity={0.7 * Math.sin(fase * Math.PI)} />
            );
          })}
        </g>
      ))}
      {/* cucharón metido en la tinaja del centro */}
      <path d="M 6 -48 L 34 -96" fill="none" stroke={C.madera} strokeWidth={7} />
      {/* pan y jarrita encima del mostrador */}
      <g transform="translate(-136 -74)" strokeWidth={5}>
        <circle r={20} fill="#D9A55A" />
        <path d="M -14 -6 L 14 -6 M -14 6 L 14 6 M 0 -18 L 0 18" fill="none" strokeWidth={3} />
      </g>
      <g transform="translate(140 -90)" strokeWidth={5}>
        <path d="M -8 -26 L 8 -26 L 10 -16 Q 26 -2 18 18 L -18 18 Q -26 -2 -10 -16 Z" fill="#C8673E" />
        <path d="M 12 -16 Q 30 -12 20 4" fill="none" strokeWidth={5} />
      </g>
    </g>
  ),
  anfora: () => (
    <g {...T}>
      <path d="M -14 -70 L 14 -70 L 16 -48 Q 52 -30 46 20 Q 40 60 0 92 Q -40 60 -46 20 Q -52 -30 -16 -48 Z" fill="#C8673E" />
      <path d="M -16 -56 Q -44 -58 -38 -26 M 16 -56 Q 44 -58 38 -26" fill="none" strokeWidth={8} />
      <path d="M -34 0 Q 0 14 34 0" fill="none" stroke="#F3E1B8" strokeWidth={6} opacity={0.8} />
    </g>
  ),
  orinal: () => (
    <g {...T}>
      <path d="M 52 -20 Q 96 -18 92 18 Q 88 46 50 36" fill="none" strokeWidth={10} />
      <path d="M -66 -38 L 66 -38 Q 70 -24 58 -18 Q 66 40 40 58 L -40 58 Q -66 40 -58 -18 Q -70 -24 -66 -38 Z" fill="#C8673E" />
      <ellipse cx={0} cy={-38} rx={66} ry={12} fill="#8A3F22" />
      <path d="M -40 6 Q 0 20 40 6" fill="none" stroke="#F3E1B8" strokeWidth={6} opacity={0.8} />
    </g>
  ),
  raton: (f) => (
    <g {...T}>
      <path d={`M 54 14 Q 90 ${10 + Math.sin(f * 0.4) * 16} 112 ${-8 + Math.sin(f * 0.4 + 1) * 12}`} fill="none" strokeWidth={6} />
      <path d="M -66 18 Q -70 -34 -8 -40 Q 50 -40 60 16 Z" fill="#A7A7B0" />
      <circle cx={-46} cy={-38} r={20} fill="#A7A7B0" />
      <circle cx={-46} cy={-38} r={9} fill="#F2B6B6" strokeWidth={0} />
      <circle cx={-56} cy={-6} r={5} fill={C.tinta} strokeWidth={0} />
      <circle cx={-72} cy={10} r={7} fill="#F2B6B6" strokeWidth={4} />
      <path d="M -76 4 l -22 -6 M -76 12 l -24 4" fill="none" strokeWidth={3} />
      <path d={`M -40 18 l ${-6 + Math.sin(f * 0.9) * 8} 14 M 30 18 l ${6 - Math.sin(f * 0.9) * 8} 14`} fill="none" strokeWidth={6} />
    </g>
  ),
  llamas: (f) => {
    const l = (k: number) => Math.sin(f * 0.55 + k * 1.7) * 8;
    return (
      <g {...T}>
        <circle r={92 + Math.sin(f * 0.4) * 6} fill={C.oroClaro} opacity={0.3} stroke="none" />
        <path d={`M -62 60 Q -84 4 ${-50 + l(1)} -40 Q -40 -6 -24 -10 Q -20 -60 ${2 + l(2)} -96 Q 22 -50 30 -22 Q 44 -40 ${54 + l(3)} -58 Q 84 0 62 60 Z`} fill="#E8572A" />
        <path d={`M -36 60 Q -48 16 ${-24 + l(4)} -14 Q -10 6 0 0 Q 4 -36 ${14 + l(5)} -52 Q 30 -14 34 6 Q 50 -4 ${46 + l(6)} -20 Q 58 24 40 60 Z`} fill={C.oro} strokeWidth={5} />
        <path d={`M -14 60 Q -20 36 ${-6 + l(7)} 18 Q 6 30 ${14 + l(8)} 10 Q 24 40 16 60 Z`} fill="#FFF1B8" strokeWidth={4} />
      </g>
    );
  },
  insula: () => (
    <g {...T}>
      <rect x={-58} y={-86} width={116} height={152} fill="#E2B37A" />
      <rect x={-66} y={-98} width={132} height={16} fill="#B5533A" />
      {[0, 1, 2, 3].map((p) => [0, 1, 2].map((v) => (
        <rect key={`${p}-${v}`} x={-44 + v * 34} y={-70 + p * 28} width={16} height={18} fill="#5B3A26" strokeWidth={4} />
      )))}
      <path d="M -40 66 L -40 50 Q -26 38 -12 50 L -12 66 M 12 66 L 12 50 Q 26 38 40 50 L 40 66" fill="#5B3A26" strokeWidth={4} />
      <path d="M 30 -84 l 8 22 l -8 14 l 10 24" fill="none" strokeWidth={4} />
    </g>
  ),
  pesa: () => (
    <g {...T}>
      <rect x={-70} y={-9} width={140} height={18} rx={6} fill="#8A8F99" />
      <rect x={-92} y={-44} width={34} height={88} rx={12} fill="#5E6470" />
      <rect x={58} y={-44} width={34} height={88} rx={12} fill="#5E6470" />
      <rect x={-112} y={-30} width={24} height={60} rx={9} fill="#5E6470" />
      <rect x={88} y={-30} width={24} height={60} rx={9} fill="#5E6470" />
      <path d="M -84 -32 L -84 6 M 66 -32 L 66 6" fill="none" stroke="#C9CDD6" strokeWidth={6} opacity={0.8} />
    </g>
  ),
  pelota: (f) => (
    <g {...T} transform={`rotate(${(f * 3) % 360})`}>
      <circle r={58} fill="#E9A15C" />
      <path d="M -58 0 Q 0 -26 58 0 M 0 -58 Q -26 0 0 58" fill="none" strokeWidth={5} />
      <path d="M -40 -22 l 8 8 M -20 -14 l 6 10 M 18 -14 l -4 10 M 38 -22 l -8 8 M -16 -40 l 10 4 M -14 22 l 10 -4 M -16 44 l 10 -4" fill="none" strokeWidth={4} />
      <path d="M -36 -34 Q -24 -46 -8 -48" fill="none" stroke="#FFF3D6" strokeWidth={7} opacity={0.8} />
    </g>
  ),
  ostracon: () => (
    <g {...T}>
      <path d="M -70 -46 L -20 -66 L 52 -58 L 80 -14 L 66 50 L 10 66 L -58 52 L -80 4 Z" fill="#E9D3AE" />
      {[-38, -16, 6, 28].map((y, k) => (
        <path key={y} d={`M ${-56 + (k % 2) * 6} ${y} q 10 -6 18 0 t 18 0 m 10 0 l 14 0 m 8 -4 q 6 8 14 0 t 12 0`} fill="none" stroke={C.rojoOscuro} strokeWidth={4} />
      ))}
      <path d="M 52 -58 L 30 -40 L 40 -6" fill="none" strokeWidth={4} opacity={0.5} />
    </g>
  ),
  escorpion: (f) => {
    const cola = Math.sin(f * 0.35) * 6;
    return (
      <g {...T}>
        <path d={`M 34 6 Q 74 0 74 -40 Q 72 -70 ${40 + cola} -74`} fill="none" stroke={C.madera} strokeWidth={14} />
        <path d={`M ${40 + cola} -74 l -18 -2 l 12 16 Z`} fill={C.tinta} strokeWidth={4} />
        {[-1, 1].map((s) => (
          <g key={s}>
            {[-18, 0, 18].map((x) => <path key={x} d={`M ${x} 10 l ${-8 + x / 4} ${s * 30} l -8 ${s * 6}`} fill="none" strokeWidth={5} />)}
          </g>
        ))}
        <ellipse cx={0} cy={8} rx={44} ry={20} fill={C.maderaClara} />
        <path d="M -40 0 Q -70 -16 -82 -34 M -40 16 Q -70 30 -84 44" fill="none" strokeWidth={7} />
        <path d="M -82 -34 l -16 -10 l 6 -12 M -82 -34 l 2 -18 M -84 44 l -16 8 l 6 12 M -84 44 l 2 18" fill="none" strokeWidth={6} />
        <circle cx={-34} cy={2} r={4} fill={C.tinta} strokeWidth={0} />
      </g>
    );
  },
  ojo: (f) => {
    const parpado = Math.abs(Math.sin(f * 0.12)) > 0.97 ? 0.2 : 1;
    return (
      <g {...T}>
        <path d="M -78 0 Q 0 -66 78 0 Q 0 66 -78 0 Z" fill="#FFFFFF" />
        <ellipse cx={0} cy={0} rx={30} ry={30 * parpado} fill="#C8463A" />
        <ellipse cx={0} cy={0} rx={13} ry={13 * parpado} fill={C.tinta} strokeWidth={0} />
        <path d="M -60 -12 l 14 10 M -30 -28 l 8 14 M 30 -28 l -8 14 M 60 -12 l -14 10" fill="none" stroke={C.rojo} strokeWidth={4} />
        <path d="M -78 0 Q 0 -66 78 0" fill="none" strokeWidth={9} />
      </g>
    );
  },
  momia: () => (
    <g {...T}>
      <path d="M -26 -88 Q 0 -104 26 -88 Q 40 -60 34 -30 Q 46 20 34 70 Q 0 90 -34 70 Q -46 20 -34 -30 Q -40 -60 -26 -88 Z" fill="#EFE3C8" />
      {[-62, -40, -16, 8, 32, 54].map((y, k) => (
        <path key={y} d={`M -38 ${y + (k % 2) * 6} L 38 ${y - 8 + (k % 2) * 4}`} fill="none" strokeWidth={4} opacity={0.6} />
      ))}
      <rect x={-20} y={-80} width={40} height={10} fill={C.tinta} strokeWidth={0} opacity={0.15} />
      <circle cx={-10} cy={-72} r={5} fill={C.tinta} strokeWidth={0} />
      <circle cx={12} cy={-72} r={5} fill={C.tinta} strokeWidth={0} />
    </g>
  ),
  cerdo: (f) => {
    const cola = Math.sin(f * 0.5) * 8;
    return (
      <g {...T}>
        <path d={`M 70 -10 q 22 ${-10 + cola} 14 -26 q -10 -6 -6 8`} fill="none" strokeWidth={6} />
        {[-44, -18, 26, 50].map((x, k) => <rect key={x} x={x - 9} y={22} width={18} height={44 + (k % 2) * 2} rx={6} fill="#F2A7B5" />)}
        <ellipse cx={8} cy={0} rx={78} ry={48} fill="#F7B8C4" />
        <path d="M -54 -40 L -44 -72 L -26 -44 Z" fill="#F2A7B5" />
        <ellipse cx={-76} cy={6} rx={20} ry={24} fill="#F2A7B5" />
        <circle cx={-82} cy={0} r={4} fill={C.tinta} strokeWidth={0} />
        <circle cx={-72} cy={12} r={4} fill={C.tinta} strokeWidth={0} />
        <circle cx={-48} cy={-16} r={6} fill={C.tinta} strokeWidth={0} />
        <path d="M -30 34 Q -10 42 10 34" fill="none" strokeWidth={4} opacity={0.4} />
      </g>
    );
  },
  gato: (f) => {
    const cola = Math.sin(f * 0.3) * 10;
    return (
      <g {...T}>
        <path d={`M 40 50 Q 96 40 ${84 + cola} -10 Q ${80 + cola} -40 ${98 + cola} -52`} fill="none" stroke="#4A4A55" strokeWidth={16} />
        <path d="M -46 64 Q -60 0 -30 -20 L 34 -20 Q 60 10 48 64 Z" fill="#4A4A55" />
        <circle cx={0} cy={-42} r={44} fill="#4A4A55" />
        <path d="M -40 -62 L -38 -104 L -12 -80 Z M 40 -62 L 38 -104 L 12 -80 Z" fill="#4A4A55" />
        <path d="M -24 -50 L -8 -44 L -24 -38 Z M 24 -50 L 8 -44 L 24 -38 Z" fill="#F7D774" strokeWidth={3} />
        <path d="M -6 -26 L 6 -26 L 0 -20 Z" fill="#F2A7B5" strokeWidth={3} />
        <path d="M -12 -14 Q -6 -6 0 -14 Q 6 -6 12 -14" fill="none" strokeWidth={4} stroke="#fff" />
        <path d="M -8 -12 l 3 8 l 3 -8 M 2 -12 l 3 8 l 3 -8" fill="#fff" strokeWidth={2} />
        <path d="M -20 -24 L -66 -32 M -20 -20 L -64 -14 M 20 -24 L 66 -32 M 20 -20 L 64 -14" fill="none" strokeWidth={3} stroke="#fff" />
      </g>
    );
  },
  lingote: (f) => (
    <g {...T}>
      {/* lingote de cobre en forma de piel de buey */}
      <path d="M -86 -44 Q -60 -30 0 -36 Q 60 -30 86 -44 Q 70 0 86 44 Q 60 30 0 36 Q -60 30 -86 44 Q -70 0 -86 -44 Z" fill="#C46A3A" />
      <path d="M -60 -18 Q 0 -26 60 -18" fill="none" stroke="#F0A070" strokeWidth={6} opacity={0.8 + Math.sin(f * 0.2) * 0.2} />
      {[[-34, 6], [10, 14], [44, -2], [-6, -8]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={6 + (k % 2) * 3} fill="#6E8F5A" strokeWidth={3} />)}
    </g>
  ),
  tablilla_barro: () => (
    <g {...T}>
      <rect x={-52} y={-70} width={104} height={140} rx={22} fill="#D9B48A" />
      {[-44, -20, 4, 28, 50].map((y) => (
        <g key={y} strokeWidth={0} fill="#7A5634" opacity={0.7}>
          {[-32, -14, 4, 22].map((x, j) => <path key={x} d={(j + y) % 2 ? `M ${x - 6} ${y - 5} L ${x + 6} ${y} L ${x - 6} ${y + 5} Z` : `M ${x - 4} ${y - 7} L ${x + 4} ${y - 7} L ${x} ${y + 6} Z`} />)}
        </g>
      ))}
    </g>
  ),
  antorcha_pared: (f) => (
    <g {...T}>
      <rect x={-8} y={-10} width={16} height={70} fill={C.madera} />
      <g transform="translate(0 -14)">
        <circle r={80 + Math.sin(f * 0.5) * 5} fill={C.oroClaro} opacity={0.25} stroke="none" />
        <path d={`M -18 0 Q -22 -32 ${Math.sin(f * 0.7) * 5} -58 Q 22 -32 18 0 Q 0 10 -18 0 Z`} fill={C.oro} strokeWidth={5} />
      </g>
    </g>
  ),
  retrete_real: () => (
    <g {...T}>
      {/* el «retrete real» de Enrique VIII: caja forrada de terciopelo con tachuelas doradas */}
      <path d="M -84 -70 L -74 -190 L 74 -190 L 84 -70 Z" fill="#3B2E45" />
      <path d="M -62 -84 L -56 -174 L 56 -174 L 62 -84" fill="none" stroke={C.oro} strokeWidth={5} />
      <rect x={-96} y={-66} width={192} height={132} rx={10} fill="#3B2E45" />
      <rect x={-108} y={-80} width={216} height={26} rx={10} fill="#5A4468" />
      <ellipse cx={0} cy={-70} rx={50} ry={8} fill={C.tinta} strokeWidth={0} />
      {[-76, -50, -24, 2, 28, 54, 80].map((x) => <circle key={x} cx={x - 2} cy={-36} r={6} fill={C.oro} strokeWidth={2} />)}
      {[-76, -50, -24, 2, 28, 54, 80].map((x) => <circle key={x} cx={x - 2} cy={46} r={6} fill={C.oro} strokeWidth={2} />)}
      <path d="M -96 66 L -84 86 L -72 66 L -60 86 L -48 66 L -36 86 L -24 66 L -12 86 L 0 66 L 12 86 L 24 66 L 36 86 L 48 66 L 60 86 L 72 66 L 84 86 L 96 66 Z" fill={C.oro} strokeWidth={4} />
      <rect x={-36} y={-12} width={72} height={30} rx={4} fill={C.rojo} strokeWidth={4} />
    </g>
  ),
  toalla: () => (
    <g {...T}>
      <rect x={-70} y={-80} width={140} height={20} rx={8} fill={C.madera} />
      <path d="M -60 -66 L 60 -66 L 64 70 Q 0 84 -64 70 Z" fill="#fff" />
      {[34, 50].map((y) => <path key={y} d={`M -63 ${y} Q 0 ${y + 10} 63 ${y}`} fill="none" stroke={C.rojo} strokeWidth={7} />)}
      <path d="M -40 -50 L -42 20" fill="none" strokeWidth={3} opacity={0.3} />
    </g>
  ),
  sello_seco: () => (
    <g {...T}>
      <rect x={-130} y={-10} width={260} height={120} rx={8} fill={C.papelClaro} />
      <text x={-4} y={72} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={58} fill={C.tinta} strokeWidth={0}>Henry R</text>
      <g transform="translate(88 -40) rotate(14)">
        <rect x={-50} y={-14} width={100} height={36} rx={6} fill={C.madera} />
        <rect x={-13} y={-82} width={26} height={70} fill={C.maderaClara} />
        <circle cy={-96} r={26} fill={C.maderaClara} />
      </g>
    </g>
  ),
  corona: () => (
    <g {...T}>
      <path d="M -80 40 L -94 -60 L -44 -14 L 0 -80 L 44 -14 L 94 -60 L 80 40 Z" fill={C.oro} />
      <rect x={-86} y={14} width={172} height={30} rx={8} fill={C.oroClaro} />
      {[-44, 0, 44].map((x) => <circle key={x} cx={x} cy={29} r={9} fill={C.rojo} strokeWidth={3} />)}
      {[[-94, -60], [0, -80], [94, -60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={13} fill={C.oroClaro} />)}
    </g>
  ),
  hacha: () => (
    <g {...T}>
      <rect x={-10} y={-120} width={20} height={240} rx={9} fill={C.madera} />
      <path d="M 8 -104 L 62 -128 Q 116 -74 62 -16 L 8 -40 Z" fill={C.hierro} />
      <path d="M 78 -104 Q 100 -74 78 -38" fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} />
      <rect x={-14} y={-112} width={28} height={78} rx={6} fill={C.madera} />
    </g>
  ),
  llave: () => (
    <g {...T}>
      <rect x={-24} y={-11} width={124} height={22} rx={6} fill={C.oro} />
      <rect x={64} y={6} width={16} height={32} rx={3} fill={C.oro} />
      <rect x={88} y={6} width={14} height={22} rx={3} fill={C.oro} />
      <circle cx={-56} cy={0} r={38} fill={C.oro} />
      <circle cx={-56} cy={0} r={15} fill={C.papel} />
    </g>
  ),
  paleta: () => (
    <g {...T}>
      <path d="M -10 -80 Q 90 -84 100 -10 Q 108 60 30 66 Q -6 68 -10 40 Q -14 18 -40 26 Q -96 40 -100 -6 Q -100 -70 -10 -80 Z" fill={C.maderaClara} />
      <circle cx={-44} cy={-26} r={14} fill={C.papelClaro} />
      <circle cx={8} cy={-46} r={16} fill={C.rojo} />
      <circle cx={58} cy={-30} r={16} fill={C.azul} />
      <ellipse cx={56} cy={22} rx={26} ry={20} fill="#6B4226" />
      <path d="M 60 70 L 120 130" fill="none" stroke={C.madera} strokeWidth={10} />
    </g>
  ),
  jarabe_heroina: () => <Frasco vidrio="#8A4B2A" etiqueta={["HEROÍNA", "para la tos"]} />,
  jarabe_calmante: () => <Frasco vidrio="#3E7CB1" etiqueta={["CALMANTE", "para bebés"]} />,
  tonico: () => <Frasco vidrio="#3A2418" etiqueta={["TÓNICO", "para el cerebro"]} colorEtiqueta="#F2E2B6" />,
  cuna: (f) => (
    <g {...T}>
      <g transform={`rotate(${Math.sin(f * 0.08) * 4} 0 60)`}>
        <path d="M -96 -10 Q -96 52 0 56 Q 96 52 96 -10 Z" fill={C.madera} />
        <path d="M -96 -10 L -110 -64" fill="none" strokeWidth={8} />
        <circle cx={-34} cy={-24} r={30} fill="#FFF3E2" />
        <path d="M -46 -24 q 5 5 10 0 M -30 -24 q 5 5 10 0" fill="none" strokeWidth={4} />
        <path d="M -8 -20 Q 40 -44 86 -14 L 86 -4 L -8 -4 Z" fill="#8EC5F0" />
        <path d="M -96 -10 L 96 -10" fill="none" strokeWidth={6} />
        <path d="M -60 56 Q 0 84 60 56" fill="none" strokeWidth={8} />
      </g>
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 20) % 60) / 60;
        return <text key={k} x={-10 + t * 40} y={-62 - t * 70} fontSize={28 + k * 6} fontWeight={900} fill={C.tinta} strokeWidth={0} opacity={1 - t} fontFamily="Arial Black, sans-serif">z</text>;
      })}
    </g>
  ),
  cigarrillos_asma: (f) => (
    <g {...T}>
      {[-24, 0, 24].map((x, k) => (
        <g key={x}>
          <rect x={x - 9} y={-92 + k * 10} width={18} height={70} rx={4} fill="#fff" />
          <rect x={x - 9} y={-92 + k * 10} width={18} height={12} rx={4} fill="#E67E22" />
        </g>
      ))}
      <rect x={-58} y={-40} width={116} height={110} rx={8} fill="#4F8A3C" />
      <rect x={-48} y={-18} width={96} height={64} rx={5} fill={C.papelClaro} strokeWidth={4} />
      <text x={0} y={8} textAnchor="middle" fontSize={17} fontWeight={900} fill={C.tinta} strokeWidth={0} fontFamily="Arial Black, sans-serif">PARA EL</text>
      <text x={0} y={34} textAnchor="middle" fontSize={24} fontWeight={900} fill={C.rojo} strokeWidth={0} fontFamily="Arial Black, sans-serif">ASMA</text>
      {[0, 1].map((k) => {
        const t = ((f + k * 22) % 44) / 44;
        return <circle key={k} cx={0 + Math.sin(t * 6) * 10} cy={-96 - t * 70} r={10 + t * 14} fill="#ddd" strokeWidth={3} opacity={0.8 - t * 0.8} />;
      })}
    </g>
  ),
  bolsita: (f) => (
    <g {...T}>
      <path d="M -34 -30 Q -60 40 0 44 Q 60 40 34 -30 Q 0 -40 -34 -30 Z" fill="#8A5A32" />
      <path d="M -26 -34 Q 0 -24 26 -34 L 18 -54 Q 0 -46 -18 -54 Z" fill="#8A5A32" />
      <path d="M -30 -34 Q 0 -26 30 -34" fill="none" stroke={C.oro} strokeWidth={6} />
      {[0, 1, 2, 3].map((k) => {
        const t = ((f + k * 9) % 36) / 36;
        return <circle key={k} cx={-10 + k * 8} cy={-58 - t * 50} r={5 - t * 3} fill="#C9A27A" strokeWidth={0} opacity={1 - t} />;
      })}
    </g>
  ),
};

export const Icono: React.FC<{ tipo: string; f?: number }> = ({ tipo, f = 0 }) => {
  const dibujo = iconos[tipo];
  if (!dibujo) throw new Error(`Icono desconocido: ${tipo}`);
  return <>{dibujo(f)}</>;
};

export const ICONOS = Object.keys(iconos);
