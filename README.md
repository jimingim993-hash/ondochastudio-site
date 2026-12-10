# 온도차스튜디오 — 공식 스토어 · 매거진 (크림 '온도 기록장' 톤)

크림 종이(`#F4EFE4`) + 딥그린(`#1F3B2F`) + 명조 제목(Noto Serif KR)의 '온도 기록장' 디자인 위에,
같은 톤으로 맞춘 매거진(블로그)을 얹은 배포본입니다. 정적 파일만으로 동작하며 GitHub Pages에 그대로 올라갑니다.

```
index.html               스토어 (헤더 · 히어로 · 스토어 안내 · 상품 그리드 · 푸터)
signal/index.html        마음 신호등 — 3분 감정 체크인 웹앱 (단일 파일 · 저장 없음)
ondo/index.html          오늘 내 마음 몇 도? — 8문항 마음 온도 체크 웹앱 (결과 카드 PNG 저장)
boundary/index.html      다정한 선 긋기 사전 — 거절·경계 문장 72개 웹 사전 (필터 · 원클릭 복사)
laundry/                 밤 11시의 감정 세탁소 — 감정 세탁 단편 게임 PWA (index · guests.json · manifest · sw · 아이콘)
greenhouse/              마음의 온실 — 5일 식물 키우기 게임 PWA
word-temp/               말의 온도 — 거절·선 긋기 대화 시뮬레이션 PWA
blog.html                매거진 목록 (인트로 · 카테고리 필터 · 글 카드)
post.html                글 상세 — post.html?slug=<슬러그>
blog-data.js             글·상품 데이터 (글 추가는 이 파일만 고치면 됩니다)
blog.js                  목록·상세 렌더링 (의존성 없음)
styles.css               크림 '온도 기록장' 디자인 시스템 · 스토어 · 공통 헤더/푸터
blog.css                 매거진 화면 전용 스타일 (styles.css 위에 얹음, 크림 토큰 사용)
script.js                스토어 카테고리 필터 · 헤더 상태
assets/                  로고 · 상품 이미지
preview/                 검수 스크린샷 (배포 제외)
tools/render_blog_preview.py   매거진 스크린샷 + 동작 진단 (배포 제외)
```

## 구성

- 상품 10종: 공부메이트(위젯 / 15,000원~ / 판매중) · 마음의 문턱(게임 / 29,000원~ / 펀딩중) · 2027 HSP 마음돌봄 키트(키트 / 13,000원~ / 판매중) · 온기 타자(위젯 / 무료) · 마음 신호등(키트 / 무료 — `signal/`) · 오늘 내 마음 몇 도?(키트 / 무료 — `ondo/`) · 다정한 선 긋기 사전(키트 / 무료 — `boundary/`) · 밤 11시의 감정 세탁소(게임 / 무료 — `laundry/`) · 마음의 온실(게임 / 무료 — `greenhouse/`) · 말의 온도(게임 / 무료 — `word-temp/`)
- 헤더 우측 `블로그`는 내부 매거진(`blog.html`), `인스타그램`은 `@ondocha.studio`로 연결됩니다.
- 스토어 상단 필터(전체·위젯·게임·키트)와 스토어 탭이 같은 상태를 공유합니다(`data-filter`, `aria-pressed`).
- 모바일(≤760px)은 스토어 헤더의 필터 메뉴를 숨기고 사이트 링크만 남깁니다.
  매거진 화면에서는 `작업 기록장 · 블로그` 메뉴가 남도록 `blog.css`에서 되살립니다.

## 무료 웹 도구 (`signal/` · `ondo/` · `boundary/`)

세 도구 모두 단일 HTML 파일이고 서버 저장·로그인·개인정보 수집이 없습니다.
글꼴만 사이트와 같은 Pretendard Variable · Noto Serif KR을 CDN에서 불러옵니다(실패하면 시스템 글꼴로 대체).

| 주소 | 무엇 | 안에서 되는 일 |
|---|---|---|
| `signal/` | 마음 신호등 | 초록·노랑·빨강 3단계 체크인, 인쇄용 A4 활동지 |
| `ondo/` | 오늘 내 마음 몇 도? | 8문항 → 34.2~38.8℃ · 6유형 결과, 피드(1080×1350)·스토리(1080×1920) 결과 카드 PNG 저장 |
| `boundary/` | 다정한 선 긋기 사전 | 6카테고리 · 24상황 · 72문장, 온도 필터(36.5°·22°·4°), 검색, 문장 원클릭 복사 |

- `ondo/`의 「한계 온도」 결과에는 자살예방상담 109 안내 한 줄이 함께 나옵니다.
- `boundary/` 문장은 모두 창작 문장이고, 실제 인물·상담 내용과 무관합니다.

## 무료 웹 게임 — 설치형 PWA (`laundry/` · `greenhouse/` · `word-temp/`)

세 게임 모두 단일 HTML + `manifest.webmanifest` + `sw.js`로 이루어진 설치형 웹앱(PWA)입니다.
브라우저에서 한 번 열면 홈 화면에 설치해 앱처럼 열 수 있고, `sw.js`가 앱 셸을 캐시해 오프라인에서도 열립니다.

| 주소 | 게임 | 안에서 되는 일 |
|---|---|---|
| `laundry/` | 밤 11시의 감정 세탁소 | 손님 12명 · 도감 12칸 · 영수증 PNG 저장 |
| `greenhouse/` | 마음의 온실 | 식물 6종×3결=18종 도감 · 편지 · 카드 SVG 저장 |
| `word-temp/` | 말의 온도 | 거절·선 긋기 대화 6장면 · 대화 온도 리포트 저장 |

- 게임 기록은 브라우저 안(localStorage)에만 남고 서버로 보내지 않습니다.
- `laundry/guests.json`은 매주 월요일 새 손님이 추가되는 명부입니다. 서비스 워커가 이 파일만 **network-first**로 처리해 캐시에 막히지 않고 새 손님이 바로 반영됩니다(오프라인일 때만 캐시 사용).
- 아이콘은 게임별 `icon-192.png` · `icon-512.png` · `icon-512-maskable.png` 세 장이고, manifest의 `theme_color`/`background_color`는 각 게임 배경색과 맞췄습니다.
- 게임 파일을 고친 뒤에는 `sw.js`의 `CACHE` 이름(`ondocha-<게임>-v1`)의 버전을 올려 주세요. 그래야 이미 설치한 사람에게 새 버전이 내려갑니다.

## 매거진 (블로그)

| 화면 | 주소 | 내용 |
|---|---|---|
| 목록 | `blog.html` / `blog.html?cat=guide` | 인트로 · 카테고리 필터(전체 · 만드는 이야기 · 사용 가이드 · 공지·업데이트) · 글 카드 |
| 상세 | `post.html?slug=studymate-guide` | 제목 · 카테고리/작성일 · 본문 · 관련 상품 카드 · 목록으로 |

- 글 주소는 `post.html?slug=…` 형식이라 GitHub Pages에서 새로고침·직접 공유가 그대로 동작합니다. 없는 슬러그면 "글을 찾을 수 없습니다" 화면이 나옵니다.
- 글 하단 관련 상품 카드는 글마다 `related: ["studymate", "maeum"]`처럼 상품 키를 적으면 자동으로 붙습니다.
- HSP 키트는 크몽 승인에 맞춰 `blog-data.js`의 `status: "sale"`로 열어 두었습니다(`https://kmong.com/gig/886540`).
  다시 닫아야 하면 `"review"`로 바꾸면 버튼이 `크몽 심사 중`(비활성)으로 돌아갑니다.
- 네이버 블로그 주소는 `blog-data.js`의 `site.naverBlogUrl` 한 곳에서 관리합니다(`https://blog.naver.com/ondocha-studio`).
  비우면 링크가 나타나지 않고, 넣으면 매거진 푸터에 보조 링크로 붙습니다. 매거진 인트로와 스토어 푸터에도 같은 주소가 들어 있습니다.

### 글 추가하기

`blog-data.js`의 `posts` 배열 맨 앞에 객체 하나를 더합니다. (목록·필터 개수·상세·관련 카드가 모두 자동 반영)

```js
{
  slug: "my-new-post",              // 주소에 쓰는 짧은 이름 (중복 금지)
  category: "making",               // making | guide | notice
  title: "제목",
  excerpt: "목록 카드에 보이는 한두 줄 요약",
  date: "2026-12-20",
  lead: "상세 화면 제목 아래 큰 설명문 (선택)",
  thumb: { src: "assets/…jpg", alt: "", fit: "cover" }, // 없으면 글자 표지가 그려집니다
  related: ["studymate"],
  body: `<p>본문 HTML — h2 · p · ul · ol · blockquote · strong · a</p>`
}
```

## 로컬에서 보기

```bash
cd work-ondochastudio-cream
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 검수 스크린샷 다시 뽑기

```bash
cd work-ondochastudio-cream
export LD_LIBRARY_PATH=$HOME/chrome-deps/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
python3 tools/render_blog_preview.py
```

`preview/`에 스크린샷과 콘솔 오류·가로 스크롤·필터/링크 동작 진단이 함께 출력됩니다.

| 파일 | 내용 |
|---|---|
| `blog-desktop-list.png` | 매거진 목록 (1440, 전체) |
| `blog-desktop-post.png` | 글 상세 + 하단 상품 카드 (1440, 전체) |
| `blog-desktop-post-guide.png` | 사용 가이드 글 상단 (1440, 뷰포트) |
| `blog-mobile-list.png` | 매거진 목록 (390, 전체) |
| `blog-mobile-post.png` | 글 상세 하단 상품 카드 (390) |
| `store-top.png` · `store-footer.png` · `store-footer-mobile.png` | 스토어(크림) 헤더·푸터 확인용 |

## GitHub Pages 배포

1. 저장소 `jimingim993-hash/ondochastudio-site`의 `main` 브랜치 루트에 아래 파일만 올립니다.
   `index.html`, `blog.html`, `post.html`, `blog-data.js`, `blog.js`, `styles.css`, `blog.css`, `script.js`, `assets/`, `signal/`, `ondo/`, `boundary/`, `laundry/`, `greenhouse/`, `word-temp/`, `README.md`, `sitemap.xml`, `robots.txt`
   (`preview/`, `tools/`는 올리지 않습니다.)
2. Settings → Pages → Source `Deploy from a branch` → Branch `main` / `/ (root)`.
3. `https://jimingim993-hash.github.io/ondochastudio-site/` 로 열립니다.

## 표기 원칙

- 스튜디오명 `온도차스튜디오`, 제작자 `감쟈`만 사용합니다. 실명·전화번호·이메일·학교명은 넣지 않았습니다.
- 결제·구매는 크몽·텀블벅으로 연결되며, 이 사이트에서 직접 결제하지 않습니다.
- 매거진 글은 확인된 사실만 적습니다. 펀딩 금액·후원자 수처럼 수시로 바뀌는 수치는 글에 넣지 않고 텀블벅 링크로 넘깁니다.
