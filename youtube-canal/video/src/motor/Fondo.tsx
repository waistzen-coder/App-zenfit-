import React, { useContext } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ALTO, ANCHO, C, SUELO, TONOS, semilla } from "./tema";
import { EscenaCtx } from "./tipos";

export const esOscuro = (fondo?: string) => fondo === "noche" || fondo === "impacto_noche";

/** Rayos de sol que giran detrás de la escena: dan movimiento constante y dirigen la mirada al centro. */
const Rayos: React.FC<{ color: string; opacidad: number; velocidad?: number; cx?: number; cy?: number; n?: number }> = ({ color, opacidad, velocidad = 0.12, cx = ANCHO / 2, cy = 820, n = 18 }) => {
  const f = useCurrentFrame();
  const r = 2200;
  const paso = 360 / n;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${f * velocidad})`} opacity={opacidad}>
      {Array.from({ length: n }).map((_, k) => {
        const a1 = ((k * paso) * Math.PI) / 180;
        const a2 = ((k * paso + paso / 2) * Math.PI) / 180;
        return <path key={k} d={`M 0 0 L ${Math.cos(a1) * r} ${Math.sin(a1) * r} L ${Math.cos(a2) * r} ${Math.sin(a2) * r} Z`} fill={color} />;
      })}
    </g>
  );
};

/** Motas de luz que suben despacio. */
const Motas: React.FC<{ color: string; opacidad: number }> = ({ color, opacidad }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={opacidad}>
      {Array.from({ length: 16 }).map((_, k) => {
        const vel = 0.8 + semilla(`mv${k}`) * 1.6;
        const x = semilla(`mx${k}`) * ANCHO + Math.sin(f * 0.04 + k) * 24;
        const y = ALTO - ((semilla(`my${k}`) * ALTO + f * vel) % (ALTO + 100));
        const r = 4 + (k % 4) * 3;
        return k % 3 === 0
          ? <path key={k} d={`M ${x} ${y - r * 1.8} L ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 1.8} ${y} L ${x + r * 0.5} ${y + r * 0.5} L ${x} ${y + r * 1.8} L ${x - r * 0.5} ${y + r * 0.5} L ${x - r * 1.8} ${y} L ${x - r * 0.5} ${y - r * 0.5} Z`} fill={color} />
          : <circle key={k} cx={x} cy={y} r={r * 0.7} fill={color} />;
      })}
    </g>
  );
};

const Estaca: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <path d={`M ${x - 9} ${y} L ${x - 9} ${y - h} L ${x} ${y - h - 16} L ${x + 9} ${y - h} L ${x + 9} ${y} Z`} />
);

const Suelo: React.FC<{ color?: string; linea?: string }> = ({ color = "#EADDC4", linea = C.tinta }) => (
  <g>
    <path d={`M 0 ${SUELO} Q 270 ${SUELO - 10} 540 ${SUELO} T 1080 ${SUELO} L 1080 ${ALTO} L 0 ${ALTO} Z`} fill={color} />
    <path d={`M -10 ${SUELO} Q 270 ${SUELO - 10} 540 ${SUELO} T 1090 ${SUELO}`} fill="none" stroke={linea} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
    {[90, 260, 700, 930].map((x) => (
      <path key={x} d={`M ${x} ${SUELO + 34} l 6 -18 M ${x + 10} ${SUELO + 34} l 2 -22 M ${x + 20} ${SUELO + 34} l -4 -16`} stroke={linea} strokeWidth={4} strokeLinecap="round" opacity={0.35} />
    ))}
  </g>
);

export const Fondo: React.FC<{ tipo?: string; rayos?: string }> = ({ tipo = "papel", rayos }) => {
  const f = useCurrentFrame();
  const ctx = useContext(EscenaCtx);
  const impacto = tipo === "impacto" || tipo === "impacto_noche";
  const noche = tipo === "noche" || tipo === "impacto_noche";
  const nieve = tipo === "nieve";
  const tono = TONOS[(ctx?.indice ?? 0) % TONOS.length];
  const base = noche ? C.azulNoche : nieve ? C.nieve : tono.base;
  const colorSuelo = noche ? "#232A48" : nieve ? "#FFFFFF" : tono.suelo;
  return (
    <AbsoluteFill>
      <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`}>
        <defs>
          <radialGradient id="vineta" cx="50%" cy="45%" r="75%">
            <stop offset="60%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#5A3D1E" stopOpacity={noche ? 0.45 : 0.22} />
          </radialGradient>
          <radialGradient id="luz" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity={0.95} />
            <stop offset="55%" stopColor="#F4D9A4" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#F4D9A4" stopOpacity={0} />
          </radialGradient>
          <filter id="grano">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width={ANCHO} height={ALTO} fill={base} />
        {impacto && !noche && (
          <>
            <radialGradient id="impacto" cx="50%" cy="42%" r="70%">
              <stop offset="0%" stopColor="#FF6A3D" />
              <stop offset="55%" stopColor="#D7322A" />
              <stop offset="100%" stopColor="#7E1714" />
            </radialGradient>
            <rect width={ANCHO} height={ALTO} fill="url(#impacto)" />
          </>
        )}
        {impacto
          ? <Rayos color={noche ? "#FFD25A" : "#FFC53D"} opacidad={noche ? 0.16 : 0.32} velocidad={0.5} />
          : <Rayos color={rayos ?? (noche ? "#9FB0FF" : nieve ? "#FFFFFF" : tono.rayos)} opacidad={rayos ? 0.75 : noche ? 0.06 : 0.55} />}
        {noche && (
          <g>
            <rect width={ANCHO} height={ALTO} fill="#2C365F" opacity={0.5} />
            {Array.from({ length: 34 }).map((_, k) => {
              const x = semilla(`x${k}`) * ANCHO;
              const y = 120 + semilla(`y${k}`) * 820;
              const brillo = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.08 + k));
              return <circle key={k} cx={x} cy={y} r={2 + (k % 3)} fill="#FFF6D8" opacity={brillo} />;
            })}
            <circle cx={950} cy={870} r={52} fill="#FFF3CF" />
            <circle cx={972} cy={856} r={46} fill="#2C365F" opacity={0.9} />
            <ellipse cx={540} cy={SUELO - 250} rx={560} ry={560} fill="url(#luz)" />
          </g>
        )}
        {tipo === "pompeya" && (
          <g strokeLinejoin="round">
            <g opacity={0.42}>
              {Array.from({ length: 7 }).map((_, k) => {
                const t = ((f * 0.6 + k * 40) % 280) / 280;
                return <circle key={k} cx={560 + Math.sin(k * 1.7 + f * 0.02) * 30 + t * 90} cy={SUELO - 640 - t * 420} r={40 + t * 90}
                  fill="#8E8579" opacity={0.85 - t * 0.7} />;
              })}
              <path d={`M 60 ${SUELO - 190} Q 330 ${SUELO - 420} 470 ${SUELO - 630} L 520 ${SUELO - 610} L 560 ${SUELO - 645} L 640 ${SUELO - 625} Q 790 ${SUELO - 420} 1040 ${SUELO - 190} Z`}
                fill="#A9927A" stroke={C.tinta} strokeWidth={5} />
              <path d={`M 470 ${SUELO - 630} L 520 ${SUELO - 610} L 560 ${SUELO - 645} L 640 ${SUELO - 625} L 600 ${SUELO - 570} L 520 ${SUELO - 575} Z`} fill="#7D6A58" />
            </g>
            <g opacity={0.5} stroke={C.tinta} strokeWidth={5}>
              {[[-20, 230, "#E9D2AC"], [190, 300, "#D98F6C"], [420, 250, "#EBD9B8"], [640, 320, "#E0A774"], [870, 240, "#E9D2AC"]].map(([x, h, color]) => (
                <g key={x as number}>
                  <rect x={x as number} y={SUELO - (h as number)} width={230} height={h as number} fill={color as string} />
                  <rect x={(x as number) - 8} y={SUELO - (h as number) - 22} width={246} height={26} fill="#B5533A" />
                  <rect x={(x as number) + 80} y={SUELO - 130} width={70} height={130} fill="#5B3A26" />
                  <rect x={(x as number) + 28} y={SUELO - (h as number) + 40} width={36} height={44} fill="#5B3A26" />
                  <rect x={(x as number) + 166} y={SUELO - (h as number) + 40} width={36} height={44} fill="#5B3A26" />
                </g>
              ))}
            </g>
          </g>
        )}
        {tipo === "egipto" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            <g opacity={0.5}>
              {/* sol */}
              <circle cx={860} cy={SUELO - 780} r={78} fill="#FFC53D" />
              <circle cx={860} cy={SUELO - 780} r={108 + Math.sin(f * 0.1) * 6} fill="none" stroke="#FFC53D" strokeWidth={6} opacity={0.6} />
              {/* acantilados de Tebas con el pico en forma de pirámide (el Qurn) */}
              <path d={`M -10 ${SUELO - 330} L 110 ${SUELO - 420} L 250 ${SUELO - 450} L 330 ${SUELO - 560} L 420 ${SUELO - 740} L 520 ${SUELO - 560} L 640 ${SUELO - 470} L 800 ${SUELO - 430} L 940 ${SUELO - 380} L 1090 ${SUELO - 350} L 1090 ${SUELO} L -10 ${SUELO} Z`} fill="#D9A66B" />
              <path d={`M 420 ${SUELO - 740} L 470 ${SUELO - 560} L 440 ${SUELO - 470}`} fill="none" strokeWidth={4} />
              {[[-10, 330, 1090, 300], [-10, 250, 1090, 230]].map(([x1, y1, x2, y2], k) => (
                <path key={k} d={`M ${x1} ${SUELO - y1} Q 540 ${SUELO - y1 - 40} ${x2} ${SUELO - y2}`} fill="none" strokeWidth={3} opacity={0.7} />
              ))}
              {/* casas de adobe del poblado */}
              {([[-20, 200, 170], [170, 170, 210], [330, 220, 150]] as const).map(([x, w, h], k) => (
                <g key={k}>
                  <rect x={x} y={SUELO - h} width={w} height={h} fill="#E6C08A" />
                  <rect x={x + w * 0.38} y={SUELO - 92} width={w * 0.24} height={92} fill="#6B4A2E" />
                  <rect x={x + 24} y={SUELO - h + 30} width={26} height={22} fill="#6B4A2E" />
                  <path d={`M ${x + w - 40} ${SUELO - h} l 0 -26 l 30 0 l 0 26`} fill="#E6C08A" />
                </g>
              ))}
              {/* pilono de un templo */}
              <path d={`M 640 ${SUELO} L 660 ${SUELO - 360} L 790 ${SUELO - 360} L 800 ${SUELO} Z`} fill="#EFD9AE" />
              <path d={`M 880 ${SUELO} L 890 ${SUELO - 360} L 1020 ${SUELO - 360} L 1040 ${SUELO} Z`} fill="#EFD9AE" />
              <rect x={800} y={SUELO - 250} width={80} height={250} fill="#EFD9AE" />
              <rect x={818} y={SUELO - 190} width={44} height={190} fill="#6B4A2E" />
              <rect x={650} y={SUELO - 384} width={150} height={26} fill="#EFD9AE" />
              <rect x={880} y={SUELO - 384} width={150} height={26} fill="#EFD9AE" />
              {[700, 740, 930, 970].map((x) => <path key={x} d={`M ${x} ${SUELO - 300} l 0 60 M ${x - 12} ${SUELO - 280} l 24 0`} fill="none" strokeWidth={4} />)}
            </g>
            {/* palmeras */}
            <g opacity={0.55}>
              {([[560, 330, -6], [1010, 300, 5]] as const).map(([x, h, inc], k) => (
                <g key={k}>
                  <path d={`M ${x} ${SUELO} Q ${x + inc * 3} ${SUELO - h / 2} ${x + inc * 5} ${SUELO - h}`} fill="none" stroke={C.madera} strokeWidth={18} />
                  {[-150, -110, -70, -30, 10].map((a, j) => {
                    const ang = ((a + Math.sin(f * 0.06 + j + k) * 4) * Math.PI) / 180;
                    const cx = x + inc * 5;
                    const cy = SUELO - h;
                    return <path key={j} d={`M ${cx} ${cy} Q ${cx + Math.cos(ang) * 70} ${cy + Math.sin(ang) * 70 - 30} ${cx + Math.cos(ang) * 130} ${cy + Math.sin(ang) * 130 + 30}`}
                      fill="none" stroke={C.verde} strokeWidth={16} strokeLinecap="round" />;
                  })}
                </g>
              ))}
            </g>
          </g>
        )}
        {tipo === "ur" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            <g opacity={0.5}>
              <circle cx={180} cy={SUELO - 800} r={74} fill="#FFC53D" />
              <circle cx={180} cy={SUELO - 800} r={104 + Math.sin(f * 0.1) * 6} fill="none" stroke="#FFC53D" strokeWidth={6} opacity={0.6} />
              {/* zigurat de Ur: tres terrazas y escalera central */}
              {([[300, 1040, 230], [400, 940, 160], [480, 860, 120]] as const).map(([x1, x2, h], k) => {
                const base = SUELO - [0, 230, 390][k];
                return (
                  <g key={k}>
                    <path d={`M ${x1} ${base} L ${x1 + 26} ${base - h} L ${x2 - 26} ${base - h} L ${x2} ${base} Z`} fill={["#C99A62", "#D4A872", "#DDB580"][k]} />
                    {Array.from({ length: Math.floor((x2 - x1 - 80) / 60) }).map((_, j) => (
                      <line key={j} x1={x1 + 60 + j * 60} y1={base - 12} x2={x1 + 60 + j * 60} y2={base - h + 14} strokeWidth={3} opacity={0.45} />
                    ))}
                  </g>
                );
              })}
              <path d={`M 640 ${SUELO} L 700 ${SUELO} L 690 ${SUELO - 510} L 650 ${SUELO - 510} Z`} fill="#B98550" />
              {Array.from({ length: 12 }).map((_, j) => <line key={j} x1={642 + j * 0.8} y1={SUELO - 40 - j * 40} x2={698 - j * 0.8} y2={SUELO - 40 - j * 40} strokeWidth={3} />)}
              <rect x={600} y={SUELO - 590} width={140} height={80} fill="#E6C08A" />
              <rect x={648} y={SUELO - 570} width={44} height={60} fill="#6B4A2E" />
              {/* casas de adobe */}
              {([[-20, 190, 170], [150, 160, 120]] as const).map(([x, w, h], k) => (
                <g key={k}>
                  <rect x={x} y={SUELO - h} width={w} height={h} fill="#E6C08A" />
                  <rect x={x + w * 0.38} y={SUELO - 86} width={w * 0.24} height={86} fill="#6B4A2E" />
                  <rect x={x + 22} y={SUELO - h + 26} width={24} height={20} fill="#6B4A2E" />
                </g>
              ))}
            </g>
            <g opacity={0.55}>
              {([[250, 300, -5], [1030, 280, 4]] as const).map(([x, h, inc], k) => (
                <g key={k}>
                  <path d={`M ${x} ${SUELO} Q ${x + inc * 3} ${SUELO - h / 2} ${x + inc * 5} ${SUELO - h}`} fill="none" stroke={C.madera} strokeWidth={18} />
                  {[-150, -110, -70, -30, 10].map((a, j) => {
                    const ang = ((a + Math.sin(f * 0.06 + j + k) * 4) * Math.PI) / 180;
                    const cx = x + inc * 5;
                    const cy = SUELO - h;
                    return <path key={j} d={`M ${cx} ${cy} Q ${cx + Math.cos(ang) * 70} ${cy + Math.sin(ang) * 70 - 30} ${cx + Math.cos(ang) * 130} ${cy + Math.sin(ang) * 130 + 30}`}
                      fill="none" stroke={C.verde} strokeWidth={16} strokeLinecap="round" />;
                  })}
                </g>
              ))}
            </g>
          </g>
        )}
        {tipo === "palacio" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            {/* sala de un palacio Tudor: vidriera emplomada, tapiz con la rosa y zócalo de madera */}
            <defs>
              <clipPath id="vidriera-palacio">
                <path d={`M 80 ${SUELO - 420} L 80 ${SUELO - 840} Q 205 ${SUELO - 990} 330 ${SUELO - 840} L 330 ${SUELO - 420} Z`} />
              </clipPath>
            </defs>
            <path d={`M 80 ${SUELO - 420} L 330 ${SUELO - 420} L 520 ${SUELO} L 40 ${SUELO} Z`} fill="#fff" opacity={0.16 + Math.sin(f * 0.05) * 0.04} stroke="none" />
            <g opacity={0.55}>
              <path d={`M 64 ${SUELO - 404} L 64 ${SUELO - 846} Q 205 ${SUELO - 1012} 346 ${SUELO - 846} L 346 ${SUELO - 404} Z`} fill="#B8A27A" />
              <path d={`M 80 ${SUELO - 420} L 80 ${SUELO - 840} Q 205 ${SUELO - 990} 330 ${SUELO - 840} L 330 ${SUELO - 420} Z`} fill="#D8EEF7" />
              <g clipPath="url(#vidriera-palacio)" strokeWidth={3} opacity={0.8}>
                {Array.from({ length: 14 }).map((_, k) => (
                  <g key={k}>
                    <line x1={-200 + k * 60} y1={SUELO - 420} x2={400 + k * 60} y2={SUELO - 1020} />
                    <line x1={-200 + k * 60} y1={SUELO - 1020} x2={400 + k * 60} y2={SUELO - 420} />
                  </g>
                ))}
              </g>
              <line x1={205} y1={SUELO - 420} x2={205} y2={SUELO - 914} strokeWidth={9} />
              <line x1={80} y1={SUELO - 640} x2={330} y2={SUELO - 640} strokeWidth={9} />
              {/* tapiz con la rosa Tudor */}
              <rect x={690} y={SUELO - 984} width={360} height={18} rx={9} fill={C.madera} />
              <path d={`M 716 ${SUELO - 966} L 1024 ${SUELO - 966} L 1024 ${SUELO - 440} L 716 ${SUELO - 440} Z`} fill={C.rojoOscuro} />
              <path d={`M 740 ${SUELO - 942} L 1000 ${SUELO - 942} L 1000 ${SUELO - 464} L 740 ${SUELO - 464} Z`} fill="none" stroke={C.oro} strokeWidth={8} />
              <g transform={`translate(870 ${SUELO - 700}) rotate(${Math.sin(f * 0.03) * 2})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 50} cy={-Math.cos((a * Math.PI) / 180) * 50} r={52} fill={C.rojo} />
                ))}
                {[36, 108, 180, 252, 324].map((a) => (
                  <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 24} cy={-Math.cos((a * Math.PI) / 180) * 24} r={28} fill={C.papelClaro} />
                ))}
                <circle r={16} fill={C.oro} />
              </g>
              {Array.from({ length: 13 }).map((_, k) => (
                <line key={k} x1={724 + k * 24} y1={SUELO - 440} x2={724 + k * 24} y2={SUELO - 410 + Math.sin(f * 0.1 + k) * 3} stroke={C.oro} strokeWidth={6} />
              ))}
              {/* zócalo de madera con paneles «de pliegues» */}
              <rect x={-10} y={SUELO - 356} width={1100} height={26} fill="#6E4426" />
              <rect x={-10} y={SUELO - 330} width={1100} height={340} fill="#8A5A32" />
              {Array.from({ length: 8 }).map((_, k) => (
                <g key={k}>
                  <rect x={18 + k * 134} y={SUELO - 306} width={110} height={270} rx={6} fill={C.madera} />
                  {[-24, 0, 24].map((d) => (
                    <path key={d} d={`M ${73 + k * 134 + d} ${SUELO - 286} q 8 12 0 24 L ${73 + k * 134 + d} ${SUELO - 80} q -8 12 0 24`} fill="none" strokeWidth={3} opacity={0.5} />
                  ))}
                </g>
              ))}
            </g>
          </g>
        )}
        {tipo === "fabrica" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            {/* calle obrera británica: casas de ladrillo adosadas y chimenea de fábrica */}
            <g opacity={0.5}>
              <rect x={860} y={SUELO - 980} width={90} height={560} fill="#9C4A33" />
              {[0, 1, 2].map((k) => {
                const t = ((f * 0.6 + k * 40) % 120) / 120;
                return <circle key={k} cx={905 + t * 60} cy={SUELO - 1010 - t * 160} r={34 + t * 40} fill="#B8B2A8" opacity={0.8 - t * 0.6} />;
              })}
              <rect x={600} y={SUELO - 560} width={480} height={200} fill="#8A7A6A" />
              {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={630 + k * 90} y={SUELO - 520} width={50} height={60} fill="#E8D49A" />)}
              {[0, 1, 2, 3].map((k) => {
                const x = -20 + k * 280;
                return (
                  <g key={k}>
                    <rect x={x} y={SUELO - 470} width={270} height={470} fill={k % 2 ? "#B5563A" : "#A84E35"} />
                    <path d={`M ${x - 10} ${SUELO - 470} L ${x + 135} ${SUELO - 540} L ${x + 280} ${SUELO - 470} Z`} fill="#5E4A3E" />
                    <rect x={x + 180} y={SUELO - 590} width={34} height={70} fill="#8A3E2A" />
                    {[[30, 330], [150, 330], [30, 170]].map(([dx, dy], j) => (
                      <g key={j}>
                        <rect x={x + dx} y={SUELO - dy} width={80} height={100} fill={(k + j) % 3 === 0 ? "#F4D77A" : "#3B3F55"} />
                        <line x1={x + dx + 40} y1={SUELO - dy} x2={x + dx + 40} y2={SUELO - dy + 100} strokeWidth={4} />
                        <line x1={x + dx} y1={SUELO - dy + 50} x2={x + dx + 80} y2={SUELO - dy + 50} strokeWidth={4} />
                      </g>
                    ))}
                    <rect x={x + 160} y={SUELO - 150} width={70} height={150} fill="#4A3A30" />
                    {Array.from({ length: 6 }).map((_, j) => (
                      <line key={j} x1={x} y1={SUELO - 440 + j * 70} x2={x + 270} y2={SUELO - 440 + j * 70} strokeWidth={2} opacity={0.35} />
                    ))}
                  </g>
                );
              })}
            </g>
          </g>
        )}
        {tipo === "botica" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            {/* botica de hacia 1900: estanterías con frascos de colores y mostrador de madera */}
            <g opacity={0.55}>
              <rect x={-10} y={SUELO - 1010} width={1100} height={700} fill="#E9D9B8" stroke="none" />
              {[0, 1, 2].map((fila) => {
                const y = SUELO - 820 + fila * 170;
                return (
                  <g key={fila}>
                    <rect x={-10} y={y} width={1100} height={20} fill={C.madera} />
                    {Array.from({ length: 9 }).map((_, k) => {
                      const x = 50 + k * 120 + (fila % 2) * 40;
                      const col = ["#8A4B2A", "#3E7CB1", "#4F8A3C", "#B03A2E", "#D9A441", "#6B3F8E"][(k + fila * 2) % 6];
                      const alto = 70 + ((k * 7 + fila * 3) % 4) * 18;
                      return (k + fila) % 3 === 0 ? (
                        <g key={k}>
                          <rect x={x - 30} y={y - alto + 10} width={60} height={alto - 10} rx={10} fill="#F4EEE0" />
                          <rect x={x - 34} y={y - alto} width={68} height={16} rx={5} fill={col} />
                          <rect x={x - 20} y={y - alto + 34} width={40} height={22} rx={3} fill="#fff" strokeWidth={3} />
                        </g>
                      ) : (
                        <g key={k}>
                          <path d={`M ${x - 26} ${y} L ${x - 26} ${y - alto + 34} Q ${x - 26} ${y - alto + 14} ${x - 10} ${y - alto + 10} L ${x - 10} ${y - alto} L ${x + 10} ${y - alto} L ${x + 10} ${y - alto + 10} Q ${x + 26} ${y - alto + 14} ${x + 26} ${y - alto + 34} L ${x + 26} ${y} Z`} fill={col} />
                          <rect x={x - 12} y={y - alto - 12} width={24} height={14} rx={3} fill={C.maderaClara} />
                          <rect x={x - 18} y={y - alto * 0.55} width={36} height={22} rx={3} fill="#fff" strokeWidth={3} />
                          <line x1={x - 16} y1={y - alto + 40} x2={x - 16} y2={y - 14} stroke="#fff" strokeWidth={5} opacity={0.5} />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
              {/* cartel de la botica */}
              <g transform={`translate(${ANCHO / 2} ${SUELO - 940}) rotate(${Math.sin(f * 0.04) * 1.5})`}>
                <rect x={-200} y={-54} width={400} height={92} rx={12} fill="#2F5D50" />
                <rect x={-186} y={-42} width={372} height={68} rx={8} fill="none" stroke={C.oro} strokeWidth={4} />
                <text x={0} y={12} textAnchor="middle" fontSize={50} fontWeight={900} fill={C.oroClaro} stroke="none" fontFamily="Georgia, serif" letterSpacing={6}>BOTICA</text>
              </g>
              {/* mostrador */}
              <rect x={-10} y={SUELO - 330} width={1100} height={28} fill="#6E4426" />
              <rect x={-10} y={SUELO - 302} width={1100} height={310} fill="#8A5A32" />
              {Array.from({ length: 6 }).map((_, k) => (
                <rect key={k} x={26 + k * 180} y={SUELO - 280} width={150} height={240} rx={8} fill={C.madera} />
              ))}
            </g>
          </g>
        )}
        {tipo === "insulas" && (
          <g strokeLinejoin="round" stroke={C.tinta} strokeWidth={5}>
            {/* bloques de pisos (ínsulas): tiendas abajo, ventanas pequeñas arriba */}
            <g opacity={0.5}>
              {([[-30, 250, 640, "#E2B37A"], [215, 230, 760, "#EBD9B8"], [440, 250, 700, "#C9774F"], [685, 230, 800, "#E2B37A"], [910, 220, 620, "#EBD9B8"]] as const).map(([x, w, h, color], k) => {
                const pisos = Math.floor((h - 150) / 120);
                return (
                  <g key={k}>
                    <rect x={x} y={SUELO - h} width={w} height={h} fill={color} />
                    <rect x={x - 10} y={SUELO - h - 24} width={w + 20} height={28} fill="#B5533A" />
                    {[0, 1].map((t) => (
                      <path key={t} d={`M ${x + 22 + t * (w / 2)} ${SUELO} L ${x + 22 + t * (w / 2)} ${SUELO - 100} Q ${x + w / 4 + t * (w / 2)} ${SUELO - 140} ${x + w / 2 - 22 + t * (w / 2)} ${SUELO - 100} L ${x + w / 2 - 22 + t * (w / 2)} ${SUELO} Z`} fill="#5B3A26" />
                    ))}
                    {Array.from({ length: pisos }).map((_, p) => [0, 1, 2].map((v) => (
                      <rect key={`${p}-${v}`} x={x + 30 + v * ((w - 90) / 2)} y={SUELO - 230 - p * 120} width={30} height={46} fill="#5B3A26" />
                    )))}
                  </g>
                );
              })}
              {/* balcón de madera y ropa tendida */}
              <rect x={440} y={SUELO - 365} width={250} height={16} fill={C.madera} />
              {[460, 510, 560, 610, 660].map((x) => <line key={x} x1={x} y1={SUELO - 349} x2={x} y2={SUELO - 300} strokeWidth={4} />)}
              <path d={`M 215 ${SUELO - 520} Q 330 ${SUELO - 480} 440 ${SUELO - 520}`} fill="none" strokeWidth={3} />
              {[250, 300, 350, 395].map((x, k) => (
                <rect key={x} x={x} y={SUELO - 510 + Math.abs(k - 1.5) * -6} width={30} height={40 + (k % 2) * 14} fill={[C.rojo, C.azul, "#F3E6CF", C.oro][k]} strokeWidth={3}
                  transform={`rotate(${Math.sin(f * 0.08 + k) * 5} ${x + 15} ${SUELO - 510})`} />
              ))}
              {/* grietas y puntales de madera */}
              <path d={`M 760 ${SUELO - 760} l 18 46 l -14 30 l 22 52 l -12 40`} fill="none" strokeWidth={4} />
              <path d={`M 60 ${SUELO - 590} l -12 38 l 16 26 l -10 44`} fill="none" strokeWidth={4} />
              <path d={`M 1000 ${SUELO} L 935 ${SUELO - 300}`} stroke={C.madera} strokeWidth={14} />
              <path d={`M 1050 ${SUELO} L 960 ${SUELO - 420}`} stroke={C.madera} strokeWidth={14} />
            </g>
          </g>
        )}
        {tipo === "termas" && (
          <g strokeLinejoin="round">
            {/* muro con arcos y columnas */}
            <g opacity={0.5} stroke={C.tinta} strokeWidth={5}>
              <rect x={-10} y={SUELO - 640} width={1100} height={540} fill="#E9C9A0" />
              {[0, 1, 2, 3].map((k) => {
                const x = 20 + k * 280;
                return (
                  <g key={k}>
                    <path d={`M ${x + 50} ${SUELO - 110} L ${x + 50} ${SUELO - 420} A 90 90 0 0 1 ${x + 230} ${SUELO - 420} L ${x + 230} ${SUELO - 110} Z`} fill="#B85A3C" />
                    <path d={`M ${x + 78} ${SUELO - 110} L ${x + 78} ${SUELO - 410} A 62 62 0 0 1 ${x + 202} ${SUELO - 410} L ${x + 202} ${SUELO - 110} Z`} fill="#7FB6C9" opacity={0.8} />
                  </g>
                );
              })}
              {[0, 1, 2, 3, 4].map((k) => {
                const x = 20 + k * 280 - 25;
                return (
                  <g key={k} fill="#F3E6CF">
                    <rect x={x} y={SUELO - 600} width={50} height={490} />
                    <rect x={x - 12} y={SUELO - 620} width={74} height={26} />
                    <rect x={x - 12} y={SUELO - 136} width={74} height={26} />
                    <line x1={x + 17} y1={SUELO - 590} x2={x + 17} y2={SUELO - 140} strokeWidth={3} />
                    <line x1={x + 33} y1={SUELO - 590} x2={x + 33} y2={SUELO - 140} strokeWidth={3} />
                  </g>
                );
              })}
              <rect x={-10} y={SUELO - 680} width={1100} height={44} fill="#F3E6CF" />
            </g>
            {/* piscina al fondo, con ondas */}
            <g>
              <rect x={-10} y={SUELO - 112} width={1100} height={26} fill="#F3E6CF" stroke={C.tinta} strokeWidth={5} opacity={0.7} />
              <rect x={-10} y={SUELO - 86} width={1100} height={90} fill="#4FA3C7" opacity={0.75} />
              {Array.from({ length: 9 }).map((_, k) => {
                const x = ((k * 140 + f * 1.4) % 1220) - 70;
                const y = SUELO - 64 + (k % 3) * 22;
                return <path key={k} d={`M ${x} ${y} q 20 -10 40 0 t 40 0`} fill="none" stroke="#DDF2FC" strokeWidth={5} strokeLinecap="round" opacity={0.85} />;
              })}
            </g>
            {/* vapor */}
            <g opacity={0.5}>
              {Array.from({ length: 8 }).map((_, k) => {
                const t = ((f * 0.7 + k * 37) % 220) / 220;
                const x = 70 + k * 135 + Math.sin(f * 0.04 + k) * 26;
                return <circle key={k} cx={x} cy={SUELO - 90 - t * 520} r={30 + t * 60} fill="#FFFFFF" opacity={0.9 - t * 0.9} />;
              })}
            </g>
          </g>
        )}
        {tipo === "campamento" && (
          <g opacity={0.33} fill="#D9C7A4" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round">
            {Array.from({ length: 30 }).map((_, k) => <Estaca key={k} x={k * 38} y={SUELO - 70} h={70 + (k % 3) * 6} />)}
            <path d={`M 40 ${SUELO - 4} L 150 ${SUELO - 150} L 260 ${SUELO - 4} Z`} fill="#E6D6B4" />
            <path d={`M 150 ${SUELO - 150} L 128 ${SUELO - 4} L 172 ${SUELO - 4} Z`} fill={C.madera} />
            <path d={`M 840 ${SUELO - 4} L 950 ${SUELO - 140} L 1060 ${SUELO - 4} Z`} fill="#E6D6B4" />
            <path d={`M 950 ${SUELO - 140} L 930 ${SUELO - 4} L 970 ${SUELO - 4} Z`} fill={C.madera} />
          </g>
        )}
        {tipo === "fuerte" && (
          <g opacity={0.35} fill="#D7CCB6" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round">
            <path d={`M 0 ${SUELO} L 0 ${SUELO - 330} ${Array.from({ length: 14 }).map((_, k) => `L ${k * 80 + 20} ${SUELO - 330} L ${k * 80 + 20} ${SUELO - 360} L ${k * 80 + 60} ${SUELO - 360} L ${k * 80 + 60} ${SUELO - 330}`).join(" ")} L 1080 ${SUELO - 330} L 1080 ${SUELO} Z`} />
            {Array.from({ length: 6 }).map((_, fila) => (
              <path key={fila} d={`M 0 ${SUELO - 55 * (fila + 1)} L 1080 ${SUELO - 55 * (fila + 1)}`} fill="none" strokeWidth={3} />
            ))}
            {Array.from({ length: 6 }).map((_, fila) =>
              Array.from({ length: 9 }).map((__, k) => (
                <line key={`${fila}-${k}`} x1={k * 125 + (fila % 2) * 62} y1={SUELO - 55 * fila} x2={k * 125 + (fila % 2) * 62} y2={SUELO - 55 * (fila + 1)} strokeWidth={3} />
              )),
            )}
            <rect x={780} y={SUELO - 520} width={180} height={520} />
            <path d={`M 770 ${SUELO - 520} L 870 ${SUELO - 600} L 970 ${SUELO - 520} Z`} fill={C.rojo} />
            <rect x={850} y={SUELO - 440} width={40} height={60} rx={20} fill={C.tinta} />
          </g>
        )}
        {nieve && (
          <g>
            {Array.from({ length: 70 }).map((_, k) => {
              const vel = 2 + semilla(`v${k}`) * 3;
              const x = (semilla(`n${k}`) * ANCHO + Math.sin(f * 0.05 + k) * 20) % ANCHO;
              const y = (semilla(`m${k}`) * ALTO + f * vel) % ALTO;
              return <circle key={k} cx={x} cy={y} r={4 + (k % 4) * 2} fill="#fff" stroke="#B9CCDA" strokeWidth={2} />;
            })}
          </g>
        )}
        {!impacto && <Suelo color={colorSuelo} linea={noche ? "#9AA3C7" : C.tinta} />}
        {impacto && <Suelo color={noche ? "#141A33" : "#6E1510"} linea={noche ? "#9AA3C7" : C.tinta} />}
        <Motas color={noche || impacto ? "#FFE9A8" : "#FFFFFF"} opacidad={noche || impacto ? 0.55 : 0.7} />
        <rect width={ANCHO} height={ALTO} filter="url(#grano)" opacity={noche ? 0.07 : 0.09} />
        <rect width={ANCHO} height={ALTO} fill="url(#vineta)" />
      </svg>
    </AbsoluteFill>
  );
};
