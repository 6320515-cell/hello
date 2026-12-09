# SOIE 26W 홍보 영상 (Remotion)

인스타그램 릴스·스토리용 세로형(1080×1920, 9:16) 코디 룩 소개 영상 템플릿입니다.

구성 (약 14.5초, 30fps)

1. 타이틀 카드: 시즌, 브랜드명, 메인 문구
2. 룩 슬라이드 3장: 사진 + 룩 번호, 이름, 캡션 (사진이 천천히 확대됨)
3. 엔딩 카드: 안내 문구, 인스타그램 계정, 매장 안내

## 시작하기

```bash
cd soie-promo-video
npm install
npm run dev      # 브라우저에서 Remotion Studio가 열리고 미리보기·수정 가능
npm run render   # out/soie-26w-promo.mp4 로 영상 저장
npm run still    # out/preview.png 로 한 장면만 이미지 저장
```

## 사진 바꾸기

1. 코디 사진을 `public/looks/` 폴더에 넣습니다. (세로 사진 권장, 1080×1920 이상)
2. `src/content.ts` 에서 `image` 값을 파일 이름으로 바꿉니다. 예: `'looks/my-look.jpg'`
   - `https://...` 로 시작하는 인터넷 주소도 쓸 수 있습니다.

지금 들어 있는 `look-1.jpg ~ look-3.jpg` 는 자리 표시용 임시 이미지입니다.

## 글자 바꾸기

`src/content.ts` 한 파일에 모든 문구와 색이 모여 있습니다.

- 줄바꿈은 `\n` 으로 넣습니다. 예: `'포근한 니트에\n와이드 슬랙스로'`
- `looks` 배열에 항목을 추가하거나 빼면 룩 개수와 영상 길이가 자동으로 맞춰집니다.
- `colors` 에서 배경색, 글자색, 포인트 색을 바꿀 수 있습니다.
- Remotion Studio 오른쪽 Props 패널에서 바로 고쳐 보고 저장할 수도 있습니다.

## 길이 조절

`src/timing.ts` 에서 장면별 길이(프레임)를 바꿉니다. 30프레임 = 1초.

## 폰트

`public/fonts/` 에 Noto Sans KR, Noto Serif KR (SIL Open Font License, `OFL.txt` 참고)이 들어 있어
인터넷 연결 없이도 렌더링됩니다. 용량을 줄이려고 자주 쓰는 한글 2,350자와 영문만 담았습니다.
아주 드문 글자(예: 똠, 햏)는 기본 폰트로 표시될 수 있습니다.

## 배경음악

음원은 포함하지 않았습니다. 넣고 싶다면 저작권이 해결된 음원을 `public/` 에 넣고
`src/SoiePromo.tsx` 에 `<Audio src={staticFile('music.mp3')} />` 를 추가하세요.
인스타그램 앱에서 업로드할 때 음악을 붙이는 방법도 있습니다.

## 참고

Remotion은 개인 및 직원 3명 이하 회사는 무료로 쓸 수 있습니다. 자세한 조건은 https://www.remotion.dev/license 를 확인하세요.
