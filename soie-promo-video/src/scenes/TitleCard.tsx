import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {PromoProps} from '../schema';
import {serif, sans} from '../fonts';
import {rise, multiline} from './anim';

export const TitleCard: React.FC<PromoProps> = ({brand, season, title, subtitle, colors}) => {
  const frame = useCurrentFrame();
  const lineWidth = interpolate(frame, [8, 34], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 100,
      }}
    >
      <div style={{fontFamily: sans, fontWeight: 700, fontSize: 40, letterSpacing: 18, color: colors.accent, ...rise(frame, 0)}}>
        {season}
      </div>
      <div style={{fontFamily: serif, fontSize: 200, letterSpacing: 24, marginTop: 30, ...rise(frame, 4, 22, 60)}}>
        {brand}
      </div>
      <div style={{height: 3, width: lineWidth, backgroundColor: colors.accent, margin: '50px 0'}} />
      <div style={{fontFamily: serif, fontSize: 76, lineHeight: 1.4, ...rise(frame, 18)}}>
        {multiline(title).map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div style={{fontFamily: sans, fontSize: 38, marginTop: 50, ...rise(frame, 28)}}>
        <span style={{opacity: 0.7}}>{subtitle}</span>
      </div>
    </AbsoluteFill>
  );
};
