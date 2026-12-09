import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// 한글 폰트는 public/fonts/ 에 들어 있어 인터넷 없이도 렌더링됩니다.
// (Noto Sans KR / Noto Serif KR, SIL Open Font License, 자주 쓰는 한글 2,350자 + 영문)
export const sans = 'SOIE Sans';
export const serif = 'SOIE Serif';

loadFont({family: sans, url: staticFile('fonts/NotoSansKR-Regular.woff2'), weight: '400'});
loadFont({family: sans, url: staticFile('fonts/NotoSansKR-Bold.woff2'), weight: '700'});
loadFont({family: serif, url: staticFile('fonts/NotoSerifKR-Medium.woff2'), weight: '500'});
