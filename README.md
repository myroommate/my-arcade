# MY·ARCADE

Claude와 함께 HTML·CSS·JavaScript로 만든 브라우저 작품 모음입니다.
설치할 것 없이 `index.html`을 브라우저로 열면 포트폴리오 페이지가 나오고, 각 카드의 버튼으로 작품을 열 수 있어요.

## 작품

| 작품 | 종류 | 파일 | 한 줄 소개 |
|---|---|---|---|
| NEON STUDY | 3D · 뽀모도로 | `study-with-me/index.html` | 네온 픽셀 서재에서 함께 공부하는 study with me 타이머 |
| 벽돌깨기 | 2D · 아케이드 | `game.html` | 벽돌을 깰수록 크리스마스 사진이 드러나는 5스테이지 벽돌깨기 |
| 내 방 탈출 | 3D · 방탈출 | `3D-GAME/index.html` | 단서를 모아 비밀번호를 풀고 방문을 여는 쿼터뷰 방탈출 |
| 크리스마스 편지 찾기 | 2D · 숨은 편지 찾기 | `개인-작업/크리스마스-편지.html` | 거실에 숨은 가족 편지를 찾아 비밀번호로 여는 크리스마스 메시지 |

## 실행 방법

- **대부분의 작품**: HTML 파일을 더블클릭하면 브라우저에서 바로 열려요.
- **NEON STUDY의 YouTube 음악**: 파일로 연 페이지에서는 YouTube가 재생을 막아요.
  `study-with-me/start.bat`을 더블클릭하면 작은 로컬 서버가 켜지고 페이지 안에서 음악이 재생돼요. (Node.js 필요)
- **크리스마스 편지 만들기**: `개인-작업/index.html`에서 편지와 비밀번호를 정해 새 편지 파일을 만들 수 있어요.

## 폴더 구성

```
my-arcade/
├── index.html          포트폴리오 첫 페이지
├── style.css           포트폴리오 스타일
├── script.js           포트폴리오 동작 (썸네일, 후원하기 창, 폭죽)
├── game.html           벽돌깨기
├── images/             벽돌깨기 배경 사진
├── study-with-me/      NEON STUDY (+ start.bat, serve.mjs 로컬 서버)
├── 3D-GAME/            내 방 탈출
├── 개인-작업/          크리스마스 편지 찾기 / 편지 만들기
└── NOTES.md            벽돌깨기 상세 설명
```

## 사용한 기술

HTML / CSS · JavaScript · Canvas 2D · three.js · SVG 애니메이션 · Web Crypto · Claude Code
