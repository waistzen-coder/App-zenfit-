import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ESCENAS } from "./Escenas";
import { esOscuro } from "./Fondo";
import { Reacciones, Sfx } from "./Piezas";
import { Subtitulos } from "./Subtitulos";
import { ANCHO, C, FUENTE_TEXTO, clamp } from "./tema";
import { Ctx, EscenaCtx, EscenaT, Guion, Timeline, resolver, useEscena } from "./tipos";

/** Convierte los fotogramas absolutos de una escena en relativos a su inicio. */
const relativa = (e: EscenaT): EscenaT => ({
  ...e,
  lineas: e.lineas.map((l) => ({
    ...l, inicio: l.inicio - e.inicio,
    palabras: l.palabras.map((p) => ({ ...p, i: p.i - e.inicio, f: p.f - e.inicio })),
  })),
});

/** Fotogramas (relativos) en que la escena da un golpe: sellos y cifras que aterrizan. */
const golpes = (def: Ctx["def"], t: EscenaT): number[] => {
  const res: number[] = [];
  for (const tx of def.textos ?? []) if (tx.estilo === "sello") res.push(resolver(t, tx.en, tx.retraso ?? 0));
  if (def.tipo === "cifra") res.push(resolver(t, def.en, 24));
  return res;
};

/** Cortes de zoom (como un "jump cut"): cada ~1,3 s, en una palabra con peso, la cámara salta a otro encuadre.
 *  Rompen la monotonía sin cambiar de escena, que es lo que más retiene en los vídeos cortos. */
const cortes = (t: EscenaT, duracion: number): number[] => {
  const res: number[] = [];
  let ultimo = 0;
  for (const l of t.lineas) for (const p of l.palabras) {
    const fuerte = /\d/.test(p.t) || p.t.replace(/[^\p{L}]/gu, "").length >= 5;
    if (fuerte && p.i - ultimo >= 40 && p.i <= duracion - 20) { res.push(p.i); ultimo = p.i; }
  }
  return res;
};
const ENCUADRES = [1.11, 1, 1.06, 1.02];

const DIRECCIONES = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** Cada plano entra con un barrido rápido (desplazamiento + desenfoque), destello y zoom lento; tiembla en los golpes. */
const Plano: React.FC<{ children: React.ReactNode; duracion: number; indice: number }> = ({ children, duracion, indice }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { def, t } = useEscena();
  const primera = indice === 0;
  const s = spring({ frame: f, fps, config: { stiffness: 300, damping: 22 } });
  const [dx, dy] = DIRECCIONES[indice % DIRECCIONES.length];
  const foto = def.tipo === "foto";
  // «cien» y «barcos» son planos secuencia que mueven su propia cámara y enlazan en bucle: aquí no se les añade nada.
  if (def.tipo === "cien" || def.tipo === "barcos") return <AbsoluteFill>{children}</AbsoluteFill>;
  const barrido = primera || foto ? 0 : (1 - s) * 300;
  const desenfoque = primera ? 0 : interpolate(f, [0, 6], [foto ? 8 : 16, 0], clamp);
  const entrada = primera ? interpolate(f, [0, 8], [1.08, 1], clamp) : foto ? interpolate(s, [0, 1], [1.05, 1]) : interpolate(s, [0, 1], [1.14, 1]);
  const lento = def.tipo === "foto" ? 1 : interpolate(f, [0, duracion], indice % 2 ? [1.05, 1] : [1, 1.05], clamp);
  const giro = primera || foto ? 0 : interpolate(s, [0, 1], [indice % 2 ? 3 : -3, 0]);
  // Temblor: al empezar el gancho y en cada golpe de la escena.
  const momentos = useMemo(() => [...(primera ? [0] : []), ...golpes(def, t)], [def, t, primera]);
  let tx = 0, ty = 0;
  for (const g of momentos) {
    const k = f - g;
    if (k >= 0 && k < 12) {
      const a = 1 - k / 12;
      tx += Math.sin(k * 2.7) * 16 * a;
      ty += Math.cos(k * 2.1) * 12 * a;
    }
  }
  const destello = primera ? 0 : interpolate(f, [0, 5], [0.45, 0], clamp);
  // Encuadre por cortes: salto seco (3 fotogramas con un pequeño rebote) al encuadre siguiente.
  // En los planos con foto (POV) no hay saltos de zoom: la cámara se mueve sola, como en mano.
  const saltos = useMemo(() => (def.tipo === "foto" ? [] : cortes(t, duracion)), [def.tipo, t, duracion]);
  let encuadre = 1;
  saltos.forEach((c, j) => {
    if (f < c) return;
    const antes = j ? ENCUADRES[(j - 1) % ENCUADRES.length] : 1;
    const k = spring({ frame: f - c, fps, config: { stiffness: 600, damping: 26 } });
    encuadre = antes + (ENCUADRES[j % ENCUADRES.length] - antes) * k;
  });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{
        transform: `translate(${dx * barrido + tx}px, ${dy * barrido + ty}px) scale(${entrada * lento * encuadre}) rotate(${giro}deg)`,
        transformOrigin: "50% 40%", filter: desenfoque > 0.5 ? `blur(${desenfoque}px)` : undefined,
      }}>
        {children}
      </AbsoluteFill>
      {saltos.map((c, j) => ENCUADRES[j % ENCUADRES.length] > (j ? ENCUADRES[(j - 1) % ENCUADRES.length] : 1) &&
        <Sfx key={c} src="whoosh" en={c} vol={0.1} />)}
      {destello > 0.01 && <AbsoluteFill style={{ background: foto ? "#000" : "#FFFDF2", opacity: foto ? destello * 1.6 : destello }} />}
    </AbsoluteFill>
  );
};

/** Barra de progreso y etiqueta de la serie. La etiqueta solo se ve durante el gancho (y en la portada):
 *  después deja libre la parte de arriba para los textos y los cortes de zoom. */
const Marca: React.FC<{ serie?: string; total: number; finGancho: number }> = ({ serie, total, finGancho }) => {
  const f = useCurrentFrame();
  const visible = interpolate(f, [finGancho - 8, finGancho], [1, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: (f / total) * ANCHO, background: C.rojo, borderRight: `4px solid ${C.tinta}` }} />
      {serie && visible > 0 && (
        <div style={{ position: "absolute", left: ANCHO / 2, top: 190, transform: "translate(-50%,-50%)", fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 30,
          letterSpacing: 2, color: C.papelClaro, background: C.tinta, borderRadius: 30, padding: "8px 26px", whiteSpace: "nowrap", opacity: 0.88 * visible }}>
          ASÍ VIVÍAN · {serie.toUpperCase()}
        </div>
      )}
    </>
  );
};

export const Reel: React.FC<{ guion: Guion; timeline: Timeline; conAudio?: boolean; conSubtitulos?: boolean }> = ({ guion, timeline, conAudio = true, conSubtitulos = true }) => {
  // Música: más baja mientras habla la voz, con transiciones suaves (sin saltos).
  const volumenMusica = useMemo(() => {
    const habla = new Float32Array(timeline.total + 1);
    for (const e of timeline.escenas) for (const l of e.lineas) for (let k = l.inicio; k < l.inicio + l.duracion && k <= timeline.total; k++) habla[k] = 1;
    const suave = new Float32Array(timeline.total + 1);
    let v = 0;
    for (let k = 0; k <= timeline.total; k++) { v += (habla[k] - v) * 0.12; suave[k] = v; }
    return suave;
  }, [timeline]);

  return (
    <AbsoluteFill style={{ background: C.papel }}>
      {timeline.escenas.map((e, k) => {
        const def = guion.escenas.find((d) => d.id === e.id);
        if (!def) throw new Error(`La escena ${e.id} está en el timeline pero no en el guion: vuelve a ejecutar voz.py`);
        const Comp = ESCENAS[def.tipo];
        if (!Comp) throw new Error(`Tipo de escena desconocido: ${def.tipo}`);
        return (
          <Sequence key={e.id} from={e.inicio} durationInFrames={e.duracion} name={`${k + 1}. ${e.id}`}>
            <EscenaCtx.Provider value={{ def, t: relativa(e), oscuro: esOscuro(def.tipo === "gancho" ? (def.fondo === "noche" ? "impacto_noche" : "impacto") : def.fondo), indice: k }}>
              <Plano duracion={e.duracion} indice={k}><Comp /><Reacciones /></Plano>
            </EscenaCtx.Provider>
            {k > 0 && conAudio && <Sfx src="whoosh" en={0} vol={0.28} />}
          </Sequence>
        );
      })}
      {conAudio && timeline.escenas.flatMap((e) => e.lineas).map((l) => (
        <Sequence key={l.id} from={l.inicio} durationInFrames={l.duracion + 2} layout="none">
          <Audio src={staticFile(l.archivo)} />
        </Sequence>
      ))}
      {conAudio && (
        <Audio src={staticFile(guion.musica ?? "musica/fondo.wav")} loop
          volume={(f) => interpolate(f, guion.bucle ? [0, 2, timeline.total - 3, timeline.total] : [0, 8, timeline.total - 25, timeline.total], [0, 1, 1, 0], clamp) * (guion.volumenMusica ?? 1) * (0.2 - 0.12 * (volumenMusica[Math.min(f, timeline.total)] ?? 0))} />
      )}
      {conSubtitulos && <Subtitulos tl={timeline} y={guion.ySubtitulos} />}
      {!guion.sinMarca && <Marca serie={guion.serie} total={timeline.total} finGancho={timeline.escenas[0]?.duracion ?? 90} />}
    </AbsoluteFill>
  );
};
