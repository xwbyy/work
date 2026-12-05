import React from 'react';
import { Composition } from 'remotion';
import { StudioShowcase } from './compositions/StudioShowcase';
import { ProweddingPromo } from './compositions/ProweddingPromo';
import { PW_FPS, PW_HEIGHT, PW_TOTAL_FRAMES, PW_WIDTH } from './prowedding/tokens';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProweddingPromo"
        component={ProweddingPromo}
        durationInFrames={PW_TOTAL_FRAMES}
        fps={PW_FPS}
        width={PW_WIDTH}
        height={PW_HEIGHT}
      />
      <Composition
        id="StudioShowcase"
        component={StudioShowcase}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
