# Design: CVD 노트

사이트 전체가 따르는 고정된 디자인 체계입니다. 새 페이지를 만들거나 기존 페이지를 고칠 때, 그리고 Hallmark를 돌릴 때 이 파일을 먼저 읽습니다. 바꿀 때는 일부러 바꾸고, 이 파일을 먼저 고칩니다. 잠근 날: 2027-01-01.

## System
- 장르: editorial. 임상의가 지침 비교와 계산 도구를 찾아 쓰는 참고 노트입니다. 계산기 부분은 앱 화면 규칙을 따릅니다.
- 페이지 모양: 머리 띠(kicker, h1, 리드, 선택적으로 요약 수치나 도구) → 섹션 바 → 본문 띠(`.band`, 번갈아 `.alt`) → 출처와 면책 문구가 든 footer.
- 테마: custom (vibe: "조용한 흰 바탕, 분야 색 하나, 큰 제목").
- 참조 구현: vault의 `tools/periop_site/kit.html`. 그 첫 `<style>` 블록이 토큰과 컴포넌트의 원본입니다.

## Tokens
모든 색과 글꼴은 `:root` 토큰으로만 씁니다. `light-dark()`가 OS 테마를 따르고, 토글이 `:root[data-theme=light|dark]`를 정합니다.

역할 이름은 모든 분야가 같습니다: `--bg --card --ink --mute --line --field --panel --hero --acc --accf`, 지침 색 `--esc/--escf --aha/--ahaf --kse/--ksef`, 상태 색 `--red/--redf --ok/--okf`.

분야별 값 (밝게 / 어둡게):

| 역할 | 수술 전 평가 `periop` | 판막질환 `vhd`, 허브 | 폐고혈압 `ph` |
|---|---|---|---|
| --bg | #ffffff / #0f1314 | #ffffff / #0f1114 | #ffffff / #141012 |
| --card | #ffffff / #161b1c | #ffffff / #171a1f | #ffffff / #1c1619 |
| --ink | #141a1b / #eaf0f0 | #16181d / #eceef1 | #1b1416 / #f3ecec |
| --mute | #525d5f / #a9b5b6 | #575c67 / #a7acb6 | #5d5457 / #b9adaf |
| --line | #dde3e2 / #2a3335 | #e4e1db / #2b2f36 | #e7dcda / #3a2c30 |
| --field | #7f8b8c / #6a7779 | #81858e / #6b707b | #8a8084 / #7a6e73 |
| --panel | #f2f6f5 / #151c1d | #f5f3ef / #181b20 | #f6f0ef / #1f181b |
| --hero | #e3f1ee / #122220 | #fbe1e5 / #3b1820 | #f8e7e5 / #24161a |
| --acc | #0b6b61 / #4cc4b3 | #c8102e / #ff5a6c | #9b1c31 / #e0566c |

허브는 판막질환 중립색을 쓰되 `--acc`는 `--ink`, `--hero`는 `--panel`입니다. 허브의 각 분야 묶음만 그 분야의 `--acc`로 표시합니다.

상태 색은 사이트 공통입니다: `--red` #b3192f / #ff6b7d (fill #fbe0e4 / #3d1820), `--ok` #1f7a3a / #5fd081 (fill #dcf1e2 / #15301d). 판막질환은 강조색과 위험 표시가 모두 빨강이므로, 위험 표시에는 항상 글자("3: Harm", "고위험")를 붙입니다.

**폐고혈압 전용 토큰** (`ph/assets/site.css`, 2027-01-01 결정). 차트와 위험도 표시가 많은 분야라 따로 두고, 다른 분야에서는 쓰지 않습니다.
- 차트 범주 색 `--series-1..4`: 파랑 #2a78d6 / #3987e5, 주황 #eb6834 / #d95926, 청록 #1baf7a / #199e70, 노랑 #eda100 / #c98500. CCB 경로는 `--series-6` #008300. 순서를 바꾸지 않습니다. 차트 파랑은 범주 색이지 유럽 지침 색이 아닙니다.
- 히트맵 단계 `--seq-100`~`--seq-700`: 파랑 한 색상, 밝음 → 진함.
- ESC/ERS 위험도 4단계 바탕: `--status-good` #0ca30c, `--status-warning` #fab219 / #e3a008, `--status-serious` #ec835a, `--status-critical` #d03b3b. 그 위 글자는 바탕 밝기로 고릅니다: 초록·노랑·주황 위는 `--on-light` #1b1416, 빨강 위는 `--on-dark` 흰색. 단계 이름 글자를 항상 함께 붙이고, 본문 글자색으로는 쓰지 않습니다(글자는 `--ok`, `--red`, `--warn`).
- 주의 글자와 바탕: `--warn` #8a5300 / #f0b84a, `--warnf` #fdf1d8 / #35270c.
- 색 바탕 위 글자(2027-01-01 결정, 4.5:1 이상): `--on-light`는 주황·청록·노랑 계열과 `--seq-100`~`--seq-400` 위, `--on-dark`는 `--series-6`과 `--seq-500` 이상 위. 파랑 `--series-1` 바탕은 어느 글자로도 4.5:1이 안 되므로, 글자를 얹는 파랑 바탕은 `--series-1-text`를 쓰고 글자는 `--on`.
- 파랑·주황을 글자색으로 쓸 때: `--series-1-text` #1f64b8 / #6ea8f2, `--series-2-text` #b84a17 / #f08a5d(카드와 패널 위 4.5:1 이상). 점·막대·선 같은 표식은 `--series-*` 그대로 씁니다.

## 지침 색 (사이트 공통, 2027-01-01 결정)

| 지침 | 토큰 | 글자 색 | 바탕 색 |
|---|---|---|---|
| 미국 ACC/AHA | --aha / --ahaf | #9a4a06 / #f0a060 | #f8e7d6 / #35230f |
| 유럽 ESC, ESC/EACTS, ESC/ERS | --esc / --escf | #1d58b0 / #79a9f2 | #e1eafa / #17233a |
| 한국 KSE, KSC, 급여 고시 | --kse / --ksef | #0b6b61 / #4cc4b3 | #d5ece8 / #14312d |

- 그 밖의 단체(ASE/EACVI, WSPH 등)에는 지침 색을 쓰지 않고 `--ink`와 `--mute`만 씁니다.
- matplotlib 그림도 같은 밝은 값을 씁니다: US #9A4A06, EU #1D58B0, KR #0B6B61. 사이트의 연대기 그림(`wiki/_outputs/vhd-guideline-trial-timeline.py`)은 2027-01-01에 바꿨고, 파랑과 겹치지 않게 비열등 버블을 보라(#6B4FA0)로 옮겼습니다.
- 위키에만 있는 `tavi-teer-guideline-timeline.py`는 아직 옛 색이고, 그 안의 NHIS 파랑(#1F4E9C)이 새 유럽 파랑과 겹칩니다. `tavi-rct-landscape.py`, `mteer-rct-landscape.py`의 자주색은 지침 색이 아니라 강조색입니다.

**권고 등급 색 (COR ladder).** 여러 지침의 등급을 한 표에서 비교하는 칸에만 씁니다. 바탕 색에 글자 색을 함께 지정합니다.
- `--cor-1` #1c7c4a (흰 글자)
- `--cor-2a` #f2b134, `--cor-2b` #e8743b (글자 #1b2733)
- `--cor-3` #c0392b (흰 글자)
- `--cor-none` #e6eaee / #33373b
- `--cor-kr` #d5ecec / #1d4b4d

본문 안의 권고 표시는 지침 색 칩(`.chip.esc/.aha/.kse`, 해로움은 `.harm`)으로 씁니다. 한 요소에 두 방식을 섞지 않습니다.

## Type
- 제목: Archivo 700/800, 한글은 Noto Sans KR. 본문: Source Sans 3 400/600/700 + Noto Sans KR 400/700. 대체 글꼴: system-ui, "Malgun Gothic".
- 크기:
  - 본문 17px/1.62, `.lead` 19px, `.small` 14px, `.src` 13.5px
  - h1 clamp(32px, 4.8vw, 50px) 800, h2 clamp(23px, 2.9vw, 32px) 800, h3 19px, h4 16px
- 가장 작은 글자는 12px입니다. 사이트 바 토글이 12px, 칩이 12.5px이고, SVG 라벨도 12px 이상입니다.
- SVG 그림의 글자는 viewBox 단위로 12 이상이고, 그림에 `min-width`를 viewBox 폭만큼 줍니다. 휴대폰에서는 그림을 줄이지 않고 스크롤 상자(`.scrollx` 등) 안에서 옆으로 넘겨 봅니다. 그래야 글자가 화면에서도 12px 이상입니다. 2027-01-01 결정.
- 한글은 `word-break: keep-all`, 제목은 `text-wrap: balance`를 씁니다.

## Layout
- `.wrap` 최대 1240px, 가운데 정렬. `.band` 위아래 clamp(28px, 4vw, 56px), 좌우 max(5vw, 16px).
- 본문 글은 콘텐츠 폭 전체를 씁니다. p, li, `.lead`, 안내 상자에 max-width를 두지 않습니다.
- 도구가 있는 첫 화면은 `.split`(7:5, 900px 이하에서 1단), 나란한 카드는 `.cols`와 `.pair`를 씁니다.
- 320px 화면에서도 페이지가 옆으로 넓어지면 안 됩니다. 넓은 표와 SVG 순서도는 `.scrollx`로 감싸고, 기록형 표는 `.stack`(600px 이하에서 카드형)을 씁니다.

## Chrome
- **사이트 바** `header.sitebar`
  - 내용: ← CVD 노트, 분야 이름, 분야의 모든 페이지 탭(`aria-current=page`), 🌙 다크모드 버튼.
  - 701px 이상에서는 위에 고정되고, 700px 이하에서는 고정하지 않습니다. 허브는 제목과 토글만 둡니다.
  - 700px 이하에서는 탭을 줄바꿈해 모두 보이게 하고(가로 스크롤은 쓰지 않음), 다크모드 버튼은 첫 줄 오른쪽에 둡니다. 2027-01-01 결정.
  - 탭 목록은 빌드 스크립트의 `TABS`가 원본입니다(`tools/publish_{periop,vhd,ph}_pages.py`).
- **섹션 바** `nav.scroll`
  - 페이지 안의 섹션 링크입니다. 사이트 바 바로 아래(`top: var(--sbh)`)에 고정됩니다.
  - 휴대폰에서는 한 줄로 두고 옆으로 스크롤합니다. 이 두 막대 말고는 `top:0`에 고정하는 요소를 두지 않습니다.
- **테마 저장 키**는 사이트 전체가 `ph-theme` 하나입니다.
- **footer**: 출처(전체 인용 + DOI 링크)와 면책 문구를 둡니다. 작성자 표시와 이해상충 문구는 넣지 않습니다.

## Controls
- 높이 44px 이상. 테두리: 입력칸 `--field`, 나머지 `--line`.
- 모서리: 입력칸 8, 버튼 10, 세그먼트·탭 묶음 12(안쪽 9), 도구 카드 14, 칩 6.
- 선택된 세그먼트와 탭은 `--ink` 바탕에 `--bg` 글자입니다. `.btn`은 카드 바탕에 테두리를 둡니다.
- 상태: `:focus-visible`은 3px `--esc` 외곽선(offset 2px), `:active`는 translateY(1px), `:disabled`는 불투명도 .45입니다.
- 결과 표시는 `.out`(`aria-live=polite`)이고, 위험하면 `.hi`, 안심이면 `.ok`를 붙입니다.

## Motion
- 성격: still. 등장 효과는 없습니다. hover에서는 색만 바뀌고, 움직임은 `transform`과 `opacity`만 씁니다.
- `prefers-reduced-motion: reduce`이면 모든 전환을 끕니다.

## Content rules
- 글은 한국어로 쓰고, 시험·약물·검사·점수 이름은 영어 그대로 둡니다. 각 섹션은 `<p class="src">출처: …</p>`로 끝납니다.
- 모든 페이지에 `<meta name="description">`과 noindex를 넣습니다. 외부 JS는 쓰지 않습니다.
- 같은 분야 안의 링크는 파일 이름만 쓰고, 다른 분야는 `../vhd/…`처럼 씁니다.
- 논문이나 제조사 그림은 출처를 캡션으로 답니다. 공개 사이트에는 공개 라이선스 그림만 올리고, 아니면 DOI로 링크합니다.
- 위키 내부 문서 이름이나 파일 경로를 공개 페이지에 노출하지 않습니다.

## 일부러 유지하는 것 (Hallmark 기본값과 다른 점)
Hallmark 검사에서 지적돼도 고치지 않습니다.
- 제목 위 `.kicker`(분야 색, 14px 700, 대문자 변환 없음)
- 한국어 나열에 쓰는 가운뎃점
- 🌙/☀️ 테마 버튼
- 왼쪽 선 강조 상자(`.out`, `.callout`)
- 대문자 약어(ESC, TAVI)
- CSS의 Hallmark 도장 줄
- 단어 수, 첫 화면 크기, 섹션 수 기준(참고 페이지는 길 수밖에 없음)

## Files
- 공용: `assets/kit.css`에 토큰(분야는 `<html data-field="hub|vhd|ph">`로 고름), 기본 스타일, chrome, 컴포넌트를 둡니다. `assets/site.js`에는 테마 토글, 섹션 바의 `--sbh` 측정과 현재 섹션 표시를 둡니다.
- 분야 전용: `vhd/assets/site.css`, `ph/assets/site.css`. 분야 전용 컴포넌트만 두고, 색은 토큰으로만 씁니다.
- 위키에서 빌드하는 페이지는 kit CSS를 페이지 안에 복사해 둡니다. 위키 안에서 단독으로도 열려야 하기 때문입니다. 대상은 수술 전 평가 7개, 판막질환 4개, 신장질환-PH입니다. 이 페이지들의 값도 이 파일과 같아야 하고, 토큰 이름이 다른 곳은 다음에 고칠 때 맞춥니다.

## Variants
없음. 한 페이지만 다르게 해야 할 때는 여기 적고 씁니다.

**이미 kit인 페이지에 남은 어긋남** (다음에 고칠 때 맞춤)
- 인공판막 협착, 인공판막 역류: `.tabbar`가 `top:0`에 고정됩니다. 섹션 바로 바꿀 대상입니다.
- 판막질환 4개와 신장질환-PH: 토큰 이름이 다릅니다(`--red`를 강조색으로 씀).
- 신장질환-PH: 입력칸 테두리 `--edge`의 대비가 낮습니다.

## Exports
토큰의 원본은 `assets/kit.css`입니다(restyle 2단계에서 만듦). 그 전까지는 위 표가 원본입니다.
