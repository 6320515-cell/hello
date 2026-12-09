import {Composition} from 'remotion';
import {SoiePromo} from './SoiePromo';
import {FPS, totalDuration} from './timing';
import {promoSchema} from './schema';
import {defaultContent} from './content';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SoiePromo"
      component={SoiePromo}
      schema={promoSchema}
      defaultProps={defaultContent}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={totalDuration(defaultContent.looks.length)}
      calculateMetadata={({props}) => ({
        durationInFrames: totalDuration(props.looks.length),
      })}
    />
  );
};
