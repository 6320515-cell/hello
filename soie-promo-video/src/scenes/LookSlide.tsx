import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {Look, PromoProps} from '../schema';
import {serif, sans} from '../fonts';
import {rise, multiline} from './anim';
import {LOOK_FRAMES} from '../timing';

const src = (image: string) => (/^https?:\/\//.test(image) ? image : staticFile(image));

export const LookSlide: React.FC<{look: Look; colors: PromoProps['colors']; brand: string}> = ({
  look,
  colors,
  brand,
}) => {
  const frame = useCurrentFrame();
  // 사진이 천천히 확대되는 켄 번즈 효과
  const scale = interpolate(frame, [0, LOOK_FRAMES], [1.0, 1.08]);
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={src(look.image)}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`}}
        />
      </AbsoluteFill>
      {/* 하단 글자가 잘 보이도록 그라데이션 */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 110,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: serif,
          fontSize: 44,
          letterSpacing: 14,
          color: 'white',
          ...rise(frame, 6),
        }}
      >
        {brand}
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, bottom: 200, color: 'white'}}>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 34, letterSpacing: 10, color: '#F1DCC6', ...rise(frame, 10)}}>
          {look.number}
        </div>
        <div style={{fontFamily: serif, fontSize: 110, marginTop: 16, lineHeight: 1.1, ...rise(frame, 16, 20, 50)}}>
          {look.name}
        </div>
        <div style={{height: 3, width: 120, backgroundColor: colors.accent, margin: '36px 0', ...rise(frame, 22)}} />
        <div style={{fontFamily: sans, fontSize: 48, lineHeight: 1.5, ...rise(frame, 26)}}>
          {multiline(look.caption).map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
