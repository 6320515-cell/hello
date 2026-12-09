import {AbsoluteFill, useCurrentFrame, spring, useVideoConfig} from 'remotion';
import {PromoProps} from '../schema';
import {serif, sans} from '../fonts';
import {rise, multiline} from './anim';

export const EndingCard: React.FC<PromoProps> = ({brand, endingTitle, endingHandle, endingNote, colors}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - 20, fps, config: {damping: 14}});
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.text,
        color: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 100,
      }}
    >
      <div style={{fontFamily: serif, fontSize: 160, letterSpacing: 22, ...rise(frame, 0, 22, 60)}}>{brand}</div>
      <div style={{fontFamily: serif, fontSize: 64, lineHeight: 1.45, marginTop: 60, ...rise(frame, 10)}}>
        {multiline(endingTitle).map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div
        style={{
          marginTop: 80,
          padding: '28px 56px',
          borderRadius: 999,
          backgroundColor: colors.accent,
          color: 'white',
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 46,
          transform: `scale(${pop})`,
          opacity: Math.min(1, pop),
        }}
      >
        {endingHandle}
      </div>
      <div style={{fontFamily: sans, fontSize: 36, marginTop: 50, ...rise(frame, 30)}}>
        <span style={{opacity: 0.75}}>{endingNote}</span>
      </div>
    </AbsoluteFill>
  );
};
