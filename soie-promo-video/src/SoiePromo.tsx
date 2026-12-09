import {AbsoluteFill} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {PromoProps} from './schema';
import {TitleCard} from './scenes/TitleCard';
import {LookSlide} from './scenes/LookSlide';
import {EndingCard} from './scenes/EndingCard';
import {TITLE_FRAMES, LOOK_FRAMES, ENDING_FRAMES, TRANSITION_FRAMES} from './timing';


const timing = linearTiming({durationInFrames: TRANSITION_FRAMES});

export const SoiePromo: React.FC<PromoProps> = (props) => {
  const {looks, colors} = props;
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={TITLE_FRAMES}>
          <TitleCard {...props} />
        </TransitionSeries.Sequence>
        {looks.flatMap((look, i) => [
          <TransitionSeries.Transition
            key={`t-${i}`}
            presentation={i === 0 ? fade() : slide({direction: 'from-right'})}
            timing={timing}
          />,
          <TransitionSeries.Sequence key={`l-${i}`} durationInFrames={LOOK_FRAMES}>
            <LookSlide look={look} colors={colors} brand={props.brand} />
          </TransitionSeries.Sequence>,
        ])}
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={ENDING_FRAMES}>
          <EndingCard {...props} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
