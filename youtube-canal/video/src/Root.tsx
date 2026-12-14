import React from "react";
import { Composition } from "remotion";
import { Reel } from "./motor/Reel";
import { ALTO, ANCHO, FPS } from "./motor/tema";
import { REELS } from "./reels";
import { LADO_PERFIL, Perfil } from "./Perfil";

// Portada: el reel sin voz ni subtítulos. render.mjs saca el fotograma 30, con el titular ya completo.
const Portada: React.FC<React.ComponentProps<typeof Reel>> = (p) => <Reel {...p} conAudio={false} conSubtitulos={false} />;

export const Root: React.FC = () => (
  <>
    {REELS.map(({ guion, timeline }) => (
      <React.Fragment key={guion.id}>
        <Composition id={`Reel-${guion.id}`} component={Reel} durationInFrames={timeline.total} fps={FPS} width={ANCHO} height={ALTO}
          defaultProps={{ guion, timeline }} />
        <Composition id={`Portada-${guion.id}`} component={Portada} durationInFrames={timeline.total} fps={FPS} width={ANCHO} height={ALTO}
          defaultProps={{ guion, timeline }} />
      </React.Fragment>
    ))}
    <Composition id="Perfil" component={Perfil} durationInFrames={1} fps={FPS} width={LADO_PERFIL} height={LADO_PERFIL} defaultProps={{ conTexto: true }} />
    <Composition id="Perfil-sin-texto" component={Perfil} durationInFrames={1} fps={FPS} width={LADO_PERFIL} height={LADO_PERFIL} defaultProps={{ conTexto: false }} />
  </>
);
