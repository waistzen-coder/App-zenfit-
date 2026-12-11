import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ESCENAS } from "./Escenas";
import { esOscuro } from "./Fondo";
import { Sfx } from "./Piezas";
import { Subtitulos } from "./Subtitulos";
import { ANCHO, C, FUENTE_TEXTO, clamp } from "./tema";
import { EscenaCtx, EscenaT, Guion, Timeline } from "./tipos";

/** Convierte los fotogramas absolutos de una escena en relativos a su inicio. */
const relativa = (e: EscenaT): EscenaT => ({
  ...e,
  lineas: e.lineas.map((l) => ({
    ...l, inicio: l.inicio - e.inicio,
    palabras: l.palabras.map((p) => ({ ...p, i: p.i - e.inicio, f: p.f - e.inicio })),
  })),
});

/** Entrada de cada escena: golpe de zoom y un leve barrido, más un zoom lento continuo. */
const Plano: React.FC<{ children: React.ReactNode; duracion: number; primera: boolean }> = ({ children, duracion, primera }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { stiffness: 260, damping: 18 } });
  const entrada = primera ? 1 : interpolate(s, [0, 1], [1.12, 1]);
  const lento = interpolate(f, [0, duracion], [1, 1.035], clamp);
  const giro = primera ? 0 : interpolate(s, [0, 1], [-2.5, 0]);
  return (
    <AbsoluteFill style={{ transform: `scale(${entrada * lento}) rotate(${giro}deg)`, transformOrigin: "50% 45%" }}>
      {children}
    </AbsoluteFill>
  );
};

const Marca: React.FC<{ serie?: string; total: number }> = ({ serie, total }) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: (f / total) * ANCHO, background: C.rojo, borderRight: `4px solid ${C.tinta}` }} />
      {serie && (
        <div style={{ position: "absolute", left: ANCHO / 2, top: 190, transform: "translate(-50%,-50%)", fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 30,
          letterSpacing: 2, color: C.papelClaro, background: C.tinta, borderRadius: 30, padding: "8px 26px", whiteSpace: "nowrap", opacity: 0.88 }}>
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
            <EscenaCtx.Provider value={{ def, t: relativa(e), oscuro: esOscuro(def.fondo) }}>
              <Plano duracion={e.duracion} primera={k === 0}><Comp /></Plano>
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
        <Audio src={staticFile("musica/fondo.wav")} loop
          volume={(f) => interpolate(f, [0, 8, timeline.total - 25, timeline.total], [0, 1, 1, 0], clamp) * (0.2 - 0.12 * (volumenMusica[Math.min(f, timeline.total)] ?? 0))} />
      )}
      {conSubtitulos && <Subtitulos tl={timeline} />}
      <Marca serie={guion.serie} total={timeline.total} />
    </AbsoluteFill>
  );
};
