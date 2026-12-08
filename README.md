# 온도차스튜디오 — 공식 스토어 (미니멀 자사몰 시안)

순백 + 블랙 + 연회색의 모던·미니멀 자사몰 스타일 원페이지 스토어. 정적 파일만으로 동작하며 GitHub Pages에 그대로 올릴 수 있습니다.

```
index.html               한 페이지 (헤더 · 히어로 · 스토어 안내 · 상품 그리드 · 푸터)
styles.css               디자인 시스템 · 반응형 (1440 / 768 / 390)
script.js                카테고리 필터 · 헤더 상태 (의존성 없음)
assets/                  로고 · 상품 이미지
preview/                 검수 스크린샷
tools/render_preview.py  로컬 서버를 띄워 스크린샷 + 진단을 다시 뽑는 스크립트 (Playwright)
_archive-2026-12-03-cream/  이전 크림·감성 톤 포트폴리오 시안 (폐기본 보관)
```

## 구성

- 상품 3종: 공부메이트(위젯 / 15,000원~ / 판매중) · 마음의 문턱(게임 / 29,000원~ / 펀딩중) · 2027 HSP 마음돌봄 키트(키트 / 13,000원~ / 판매중 — 크몽 #886540)
- 상단 고정 헤더와 스토어 탭이 같은 필터 상태를 공유합니다(`data-filter`, `aria-pressed`).
  헤더에서 누르면 필터 + 스토어로 스크롤, 탭에서 누르면 필터만.
- 모바일(≤760px)은 헤더 메뉴를 숨기고, 스토어 탭바가 헤더 아래에 붙어 가로 스크롤됩니다.

## 로컬에서 보기

```bash
cd work-ondochastudio
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 검수 스크린샷 다시 뽑기

```bash
cd work-ondochastudio
python3 tools/render_preview.py
```

스크립트가 8765 포트에 로컬 서버를 직접 띄우고(끝나면 종료) Chromium으로 찍습니다.
`preview/`에 데스크톱(1440) · 태블릿(768) · 모바일(390) 스크린샷과 콘솔 오류·가로 스크롤·필터 동작 진단이 함께 출력됩니다.

| 파일 | 내용 |
|---|---|
| `desktop-01-hero.png` | 헤더 + 히어로 배너 + 스토어 헤드 |
| `desktop-02-products.png` | 카테고리 탭 + 3열 상품 그리드 |
| `desktop-03-footer.png` | 푸터 |
| `mobile-01-hero.png` / `mobile-02-products.png` / `mobile-03-footer.png` | 모바일 |
| `desktop-full.png` / `mobile-full.png` | 전체 페이지 |
| `tablet-01-products.png` | 768px 2열 그리드 (참고) |

## GitHub Pages 배포 (지민 님 컨펌 후)

1. 새 저장소(예: `ondochastudio-site`)를 만들고 `index.html`, `styles.css`, `script.js`, `assets/`만 올립니다. (`preview/`, `tools/`, `_archive-*`는 올리지 않아도 됩니다.)
2. Settings → Pages → Source `Deploy from a branch` → Branch `main` / `/ (root)` → Save.
3. 잠시 뒤 `https://jimingim993-hash.github.io/ondochastudio-site/` 로 열립니다.
4. 저장소 이름을 `jimingim993-hash.github.io`로 만들면 주소가 `https://jimingim993-hash.github.io/`가 됩니다.
5. 도메인을 붙일 경우 `og:image`를 절대 주소로 바꿔 주세요(현재는 상대 경로).

## 수록한 실제 자산

| 파일 | 원본 | 설명 |
|---|---|---|
| `assets/logo-mark.png` | `downloads/tumblbug/logo-ondocha-3.png`에서 심볼만 크롭 | 헤더·파비콘용 28px 심볼 (딥그린이 남는 유일한 지점) |
| `assets/logo-ondocha.png` | `downloads/tumblbug/logo-ondocha-3.png` | 11-26에 고른 딥그린 `ONDOCHA` 워드마크 로고 |
| `assets/maeum-threshold-cover.jpg` | `downloads/tumblbug/cover-1200x1200.png` | 『마음의 문턱』 텀블벅 대표 이미지 |
| `assets/studymate-widget.png` | 2026-12-03 라이트 모드 실사용 화면 캡처 | 공부메이트 위젯 화면 |
| `assets/hsp-kit-page.jpg` | HSP 키트 PDF 표지·기록지 | 2027 감정 연력 기록지 |
| `assets/counseling-room.jpg` | 게임 속 상담실 배경 | 이번 시안에서는 사용하지 않음 |

## 표기 원칙

- 스튜디오명 `온도차스튜디오`, 제작자 `감쟈`만 사용합니다. 실명·전화번호·이메일·학교명은 넣지 않았습니다.
- HSP 키트는 크몽 승인 완료(2026-12-08) → `판매중` + 크몽 구매 링크(https://kmong.com/gig/886540).
- 결제·구매는 크몽·텀블벅으로 연결되며, 이 사이트에서 직접 결제하지 않습니다.
