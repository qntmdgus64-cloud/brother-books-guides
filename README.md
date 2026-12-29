# Bori & Pine Books — Color Reference Guides (공용 QR 가이드 허브)

Bori & Pine Books 컬러링북 구매자 전용 **컬러 정답지(QR 가이드)**를 한 곳에 묶어 무료 GitHub Pages로 서빙하는 공용 저장소입니다.
성인 독립 단행본 시리즈(《Warm Rooms & Rainy Windows》, 《Flour, Butter & Morning Light》, 《Plump Succulents & Glass Gardens》 …)와 앞으로 나올 모든 단행본이 이 저장소 하나를 같이 씁니다.

- Hub: https://qntmdgus64-cloud.github.io/brother-books-guides/
- Pages: `main` 브랜치 `/ (root)`, Deploy from a branch, HTTPS 강제
- 호스팅 비용: **0원** (GitHub Pages 무료 한도 — 권장 저장소 용량 1 GB, 월 트래픽 100 GB)

> ⚠️ **기존 QR 저장소는 건드리지 않습니다.**
> `k-daily-color-guide`, `seoul-seasons-color-guide`, `k-daily-kids-color-guide`, `animal-coloring-color-guide`(및 `moodstore`, `Sonbal`)는 이미 출간·제출된 종이책 PDF에 QR 주소가 박혀 있으므로 수정·이동·삭제·설정 변경 금지입니다. 새 책만 이 저장소에 추가합니다.

---

## 저장소 구조

```
/
├─ .nojekyll              # Jekyll 빌드 생략 (속도·실패 방지, _assets 폴더를 그대로 서빙하기 위한 필수 파일)
├─ robots.txt             # 검색엔진 전체 차단 (Disallow: /)
├─ index.html             # 브랜드 허브 — 책 목록 없음, QR 안내만. noindex,nofollow,noarchive + no-referrer
├─ _assets/
│   ├─ guide.css          # 모든 책이 공용으로 쓰는 경량 CSS (시스템 폰트·다크/라이트·인쇄 차단·보호 규칙)
│   └─ guide.js           # 공용 보호 스크립트 (우클릭·드래그·복사·단축키 차단, PrintScreen 순간 블러, lazy 로딩 보조)
├─ README.md
└─ <slug>/                # 책 1권 = 폴더 1개
    ├─ index.html         # 그 책의 컬러 가이드 페이지
    ├─ scenes.json        # (선택) 장면 번호·제목·캡션 메타데이터
    └─ img/
        └─ 01.webp … NN.webp   # 750px 워터마크 WebP
```

### 하위 폴더(slug) 규칙

- URL은 `https://qntmdgus64-cloud.github.io/brother-books-guides/<slug>/` — QR 코드에는 **이 `<slug>/` 주소**를 넣습니다.
- slug는 소문자 영문·숫자·하이픈만, 짧고 책 제목이 드러나게 (예: `warm-rooms`, `morning-bakery`, `succulents`). 한 번 QR에 박히면 바꾸지 않습니다.
- 허브(`index.html`)에는 책 목록을 노출하지 않습니다. 구매 전 다른 책 도안 미리보기를 막기 위해서입니다(구매자는 책 안 QR로만 자기 책 페이지에 들어옴).

| 예정 slug | 책 | 비고 |
| --- | --- | --- |
| `warm-rooms` | Warm Rooms & Rainy Windows (성인 ①) | 40장면 |
| `morning-bakery` | Flour, Butter & Morning Light (성인 ②) | 44장면 |
| `succulents` | Plump Succulents & Glass Gardens (성인 ③) | 44장면 |

---

## 새 책 추가 절차 (매번 같은 순서)

1. `work/brother-books-guides` 로컬 클론을 최신(`git pull --ff-only`)으로 맞춥니다.
2. `<slug>/index.html`을 만들고 **공용 자산을 상대 경로로** 연결합니다:
   ```html
   <link rel="stylesheet" href="../_assets/guide.css">
   ...
   <script src="../_assets/guide.js" defer></script>
   ```
   머리 부분에 `noindex,nofollow,noarchive` · `referrer=no-referrer` · `theme-color=#f8f4ec` 메타도 함께 넣습니다.
3. 이미지 `img/01.webp … img/NN.webp` 준비 (아래 **이미지 표준**).
4. 장면 `<figure>`는 기존 가이드와 같은 마크업으로:
   ```html
   <figure id="s01">
     <div class="num"><b>01</b><h3>장면 제목</h3></div>
     <div class="img-wrap">
       <img draggable="false" src="img/01.webp" alt="Color reference for scene 1: 장면 제목"
            loading="lazy" width="750" height="560">
       <div class="img-shield" aria-hidden="true"></div>
     </div>
     <figcaption><p>한두 줄 설명(선택)</p></figcaption>
   </figure>
   ```
   (`guide.js`가 `loading="lazy"`·`draggable=false`·shield 누락분을 자동 보정하지만, 마크업에 미리 넣어 두면 JS 없이도 보호됩니다.)
5. **한 커밋으로** `main`에 푸시: `git add <slug> && git commit -m "Add <Book title> guide at /<slug>/" && git push origin main`.
6. 1~2분 뒤 `https://qntmdgus64-cloud.github.io/brother-books-guides/<slug>/` HTTP 200 확인 후, 그 주소로 QR를 만들어 본문 앞쪽 페이지에 넣습니다.

---

## 이미지 표준 (용량·화질·보안)

| 항목 | 기준 |
| --- | --- |
| 포맷 | **WebP** (lossy, 품질 **75~80**) |
| 가로 크기 | **750px** (2:2.5 등 원본 비율 유지, 750px 폭 기준) |
| 장당 목표 용량 | 60~260 KB (장면당 평균 ~130 KB) |
| **권당 목표** | **3~6 MB** (40~48장면 기준) |
| 워터마크 | 전 이미지에 **적용** (장당 1개, 저대비·반복 패턴) |
| 원본 PNG/JPG | 저장소에 올리지 않음 (작업용은 워크스페이스에만) |

### 대용량 바이너리 재커밋 금지

이미지는 용량이 커서 같은 파일을 여러 번 덮어쓰며 커밋하면 저장소 이력이 그대로 불어납니다.

- 재업로드는 **반드시 단일 커밋(squash)**으로: amend 또는 `git reset --soft origin/main` 후 다시 커밋 → `git push --force-with-lease origin main` (아직 QR를 배포하지 않은 폴더에 한해).
- 이미 QR가 배포된 책을 고칠 때는 **그 폴더만** 새 파일로 교체하고 한 커밋으로 정리합니다. 과거 이력을 되돌려 다시 쓰지 않습니다.
- 한 커밋에는 한 책만 넣습니다.

---

## 무료 한도 관리 (GitHub Pages)

| 한도 | 값 | 이 저장소 기준 |
| --- | --- | --- |
| 권장 저장소 용량 | 1 GB | 권당 3~6 MB → **약 150~250권** |
| 월 대역폭(soft) | 100 GB / 월 | 장당 ~130 KB, 지연 로딩 → 월 수십만 페이지뷰 여유 |
| 빌드 | 시간당 10회(soft) | 책 추가 시 1커밋 = 1빌드 |

- 대용량(1 GB)이 차면 **2호기 저장소**를 하나 더 만들어 새 책부터 옮겨 붙이면 됩니다. 도메인만 다르고 비용은 그대로 0원.
- 월 대역폭이 걱정되면 원인은 대개 이미지 크기 — 이 표준(750px WebP, 품질 75~80)을 지키면 됩니다.

---

## 보안·노출 방지 요약

- `robots.txt` 전체 Disallow + 모든 페이지 `<meta name="robots" content="noindex,nofollow,noarchive">` → 검색엔진 미노출.
- `<meta name="referrer" content="no-referrer">` → 유입 경로 노출 차단.
- 허브는 책 목록을 게시하지 않음 — 도안 미리보기 노출 없음.
- CSS: `user-select:none`, `-webkit-touch-callout:none`, 이미지에 `pointer-events:none`, `-webkit-user-drag:none`, `.img-wrap` 위 `.img-shield` 오버레이, 인쇄 시 `body{display:none}` + 안내 문구.
- JS: 우클릭·드래그·선택·복사·잘라내기 차단, `Ctrl/Cmd+S·P·U·C`, `Ctrl+Shift+I·J·C`, `F12` 차단, `PrintScreen` 순간 블러+클립보드 비우기 시도, 탭 비활성 시 블러, 이미지 `loading="lazy"` 보조.
- 저장소는 **Public**이므로 원가·주문정보·개인정보는 절대 올리지 않습니다. (정적 가이드 파일만)

---

## 참고: 기존 가이드와의 관계

이 저장소의 CSS/JS는 `k-daily-color-guide/vol3/`의 보호 수준(우클릭 차단, 드래그·복사·단축키 차단, 탭 비활성 블러, 인쇄 차단, 이미지 shield)을 그대로 이어받아 **공용 파일로 분리**하고, 무거운 인라인 스타일을 걷어내 재사용 가능하게 만든 것입니다. 기존 저장소는 읽기만 했고 어떤 파일도 수정하지 않았습니다.
