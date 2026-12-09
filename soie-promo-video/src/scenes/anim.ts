import {interpolate, Easing} from 'remotion';

/** start 프레임부터 dur 프레임 동안 아래에서 떠오르며 나타나는 스타일 */
export const rise = (frame: number, start: number, dur = 18, distance = 40) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return {opacity: p, transform: `translateY(${(1 - p) * distance}px)`};
};

export const multiline = (text: string) => text.split('\n');
