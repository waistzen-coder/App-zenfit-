import React from "react";
import { Composition, Freeze } from "remotion";
import { Reel } from "./motor/Reel";
import { ALTO, ANCHO, FPS } from "./motor/tema";
import { REELS } from "./reels";

const Portada: React.FC<React.ComponentProps<typeof Reel>> = (p) => (
  <Freeze frame={26}><Reel {...p} conAudio={false} conSubtitulos={false} /></Freeze>
);

export const Root: React.FC = () => (
  <>
    {REELS.map(({ guion, timeline }) => (
      <React.Fragment key={guion.id}>
        <Composition id={`Reel-${guion.id}`} component={Reel} durationInFrames={timeline.total} fps={FPS} width={ANCHO} height={ALTO}
          defaultProps={{ guion, timeline }} />
        <Composition id={`Portada-${guion.id}`} component={Portada} durationInFrames={1} fps={FPS} width={ANCHO} height={ALTO}
          defaultProps={{ guion, timeline }} />
      </React.Fragment>
    ))}
  </>
);
