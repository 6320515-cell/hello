// 장면 길이 (프레임, 30fps 기준: 30 = 1초)
export const FPS = 30;
export const TITLE_FRAMES = 75;
export const LOOK_FRAMES = 105;
export const ENDING_FRAMES = 105;
export const TRANSITION_FRAMES = 15;

export const totalDuration = (lookCount: number) =>
  TITLE_FRAMES + LOOK_FRAMES * lookCount + ENDING_FRAMES - TRANSITION_FRAMES * (lookCount + 1);
