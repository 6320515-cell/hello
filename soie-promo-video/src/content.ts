// ============================================================
//  여기만 고치면 영상 내용이 바뀝니다.
//  - 이미지는 public/looks/ 폴더에 넣고 파일 이름만 적어 주세요.
//  - Remotion Studio(npm run dev) 오른쪽 패널에서도 바로 수정할 수 있어요.
// ============================================================
import {PromoProps} from './schema';

export const defaultContent: PromoProps = {
  brand: 'SOIE',
  season: '26 WINTER',
  title: '이번 겨울,\n가장 나다운 코디',
  subtitle: 'SOIE 26W 코디 룩북',
  looks: [
    {
      image: 'looks/look-1.jpg',
      number: 'LOOK 01',
      name: 'Cozy Knit',
      caption: '포근한 니트에\n와이드 슬랙스로 여유롭게',
    },
    {
      image: 'looks/look-2.jpg',
      number: 'LOOK 02',
      name: 'Street Layer',
      caption: '패딩 베스트를 겹쳐\n가볍고 따뜻하게',
    },
    {
      image: 'looks/look-3.jpg',
      number: 'LOOK 03',
      name: 'Soft Beige',
      caption: '베이지 톤온톤으로\n부드럽고 단정하게',
    },
  ],
  endingTitle: '지금 SOIE에서 만나보세요',
  endingHandle: '@soie_yeosu_singishop',
  endingNote: '여수 신기동 매장 · DM 문의 환영',
  colors: {
    background: '#F4EEE6',
    text: '#2B2420',
    accent: '#A0785A',
  },
};
