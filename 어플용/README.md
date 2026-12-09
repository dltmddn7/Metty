# Metty — TFT 정보 사이트 (Next.js)

롤체(TFT) **아이템 조합표**와 **챔피언 사전**을 보여주는 사이트입니다.
데이터베이스나 API 키 없이, 공개 데이터(Community Dragon)만 사용합니다.

## 실행 방법

처음 한 번만 부품을 설치합니다.

```bash
npm install
```

| 하고 싶은 것 | 명령어 | 설명 |
|---|---|---|
| 개발하면서 보기 | `npm run dev` | http://localhost:3000 에서 열립니다. 파일을 저장하면 바로 반영됩니다. |
| 실제 배포용으로 만들기 | `npm run build` | 데이터를 받아서 모든 페이지를 미리 만듭니다. |
| 만든 결과 열어 보기 | `npm run start` | `build` 다음에 실행합니다. |
| 파싱 테스트 | `npm test` | 작은 가짜 데이터로 파싱 규칙을 확인합니다. |
| 실제 데이터 확인 | `npm run check:data` | 실제 데이터를 받아서 세트 번호, 조합표, 챔피언 수 등을 콘솔에 보여줍니다. |
| 코드 검사 | `npm run lint` | |

세트를 직접 고르고 싶으면 환경 변수를 지정합니다. 예: `TFT_SET_NUMBER=17 npm run build`

통계표 레이아웃을 가짜 숫자로 확인하려면 (개발 모드에서만 동작, 배포에서는 항상 꺼짐):

```bash
# macOS/Linux, Git Bash
USE_MOCK_STATS=true npm run dev
# Windows PowerShell
$env:USE_MOCK_STATS="true"; npm run dev
```

## 폴더 구조

```
src/
├─ app/                          페이지 (주소 = 폴더 이름)
│  ├─ layout.tsx                 모든 페이지 공통 틀: 상단 메뉴, 하단 고지문
│  ├─ page.tsx                   /            첫 화면
│  ├─ items/layout.tsx           /items 공통 "조합표 | 통계" 탭
│  ├─ items/page.tsx             /items       아이템 조합표
│  ├─ items/stats/page.tsx       /items/stats 아이템 통계표
│  ├─ champions/page.tsx         /champions   챔피언 사전
│  ├─ champions/[apiName]/page.tsx  /champions/TFT17_Jinx 같은 상세 페이지
│  └─ globals.css                색·글꼴 (디자인 변수는 여기 한 곳)
├─ components/                   화면 부품
│  ├─ site-nav.tsx               상단 메뉴
│  ├─ site-footer.tsx            세트 번호·갱신 날짜·라이엇 고지문
│  ├─ game-icon.tsx              게임 아이콘 (못 불러오면 이름 글자로 대체)
│  ├─ item-matrix.tsx            조합표 격자 (재료 클릭 강조)
│  ├─ item-tooltip.tsx           아이템 툴팁
│  ├─ item-list.tsx              완성 아이템 카드 + 검색
│  ├─ items-tabs.tsx             "조합표 | 통계" 탭
│  ├─ item-stats-table.tsx       통계표 (분류 탭, 정렬, 검색, 펼치기)
│  └─ champion-browser.tsx       챔피언 카드 + 필터·정렬·검색
├─ types/stats.ts                통계 데이터 모양 (ItemStat, StatsMeta)
└─ lib/
   ├─ tft-data.ts                ★ 데이터 파싱 (데이터 소스 관련 코드는 전부 여기)
   ├─ get-tft-data.ts            데이터 받기 + 하루 1회 재검증 캐시
   ├─ stats.ts                   ★ 통계 불러오기 getItemStats() (통계 출처는 여기만 바꾼다)
   ├─ merge-item-stats.ts        아이템 정보 + 통계를 apiName으로 합치기
   ├─ mock-stats.ts              개발용 가짜 통계
   ├─ format.ts                  통계 숫자 표시 (없으면 "—")
   ├─ nav.ts                     상단 메뉴 목록
   └─ cost.ts                    코스트별 색
tests/tft-data.test.ts           파싱 테스트
tests/item-stats.test.ts         아이템 분류·통계 합치기·가짜 통계 테스트
scripts/check-data.ts            실제 데이터 확인용 스크립트
```

## 데이터는 어떻게 만들어지나요

1. `npm run build`를 하면 `get-tft-data.ts`가 Community Dragon의 `ko_kr.json`(약 24MB)을 받습니다.
2. `tft-data.ts`의 `parseTftData`가 필요한 것만 골라 작은 모양으로 바꿉니다.
   - **세트 고르기**: 데이터에는 터보·더블업·PvE·이벤트 모드가 섞여 있고 순서도 뒤죽박죽입니다.
     그래서 `mutator`가 정확히 `TFTSet{번호}`이고 그 번호로 시작하는 챔피언이 20명 이상인 세트 중 번호가 가장 높은 것을 고릅니다.
     (2026-12 기준: 세트 18은 몬스터 기물만 있는 특별 모드라 제외되고 세트 17이 선택됩니다.)
   - **아이템**: 그 세트의 아이템 목록(`setData[].items`)에 있는 것만 씁니다. 그러지 않으면 지난 시즌 상징이나 특별 모드용 "오염된" 아이템이 조합표에 섞입니다.
   - **챔피언**: 코스트 1~5, 특성이 있고, 이름이 `TFT{세트번호}_`로 시작하는 유닛만 씁니다 (소환물·훈련용 더미 제외).
   - **설명의 `@변수@`**: 아이템은 `effects`, 특성은 단계별 `variables`, 스킬은 1·2·3성 수치로 채웁니다. 값을 모르면 지우고, 뒤에 "의"가 오면 "일정량"으로 바꿉니다.
   - **아이콘 주소**: 소문자로 바꾸고 `.tex` → `.png`로 바꾼 뒤 `https://raw.communitydragon.org/latest/game/`을 앞에 붙입니다.
3. 빌드할 때 콘솔에 `[tft-data] 세트 17 · 재료 10개 · 조합 55/55칸 · 챔피언 64명 …` 같은 요약이 찍힙니다.
4. 페이지는 정적으로 만들어지고, `cacheLife("days")` 설정으로 하루에 한 번 새 데이터를 확인합니다.

데이터 소스를 바꾸고 싶으면 `src/lib/tft-data.ts`만 고치면 됩니다. 화면 코드는 `TftData` 모양만 알고 있습니다.

## 아이템 통계표 (/items/stats)

지금은 매치 통계가 없어서 화면과 데이터 구조만 있습니다.

- **아이템 정보**(이름·아이콘·재료)는 Community Dragon 데이터로 항상 보입니다.
- **통계 칸**은 데이터가 없으면 "—"로 표시하고, 표 위에 "통계 데이터 준비 중" 안내가 나옵니다. 정렬은 이름순으로만 됩니다.
- **아이템 분류 탭**: 원본의 `tags`는 해시값이라 읽을 수 없어서 apiName 규칙으로 나눕니다 (`classifyItem`).
  완성 아이템(재료 2개) · 상징(`…EmblemItem`) · 유물(`…Item_Artifact_…`) · 찬란한 아이템(`TFT5_Item_…Radiant`) · 지원 아이템(`…Support…`).
  상점 제공물·소모품 등은 넣지 않습니다.

### 통계를 연결하는 방법

1. 통계를 `src/types/stats.ts`의 모양으로 만듭니다.
   - `ItemStat`: `itemApiName`, `avgPlacement`(1~8), `top4Rate`·`winRate`(**0~1 소수**, 예: 0.523), `games`, `topChampions[]`
   - `StatsMeta`: `patch`, `minTier`, `sampleGames`, `updatedAt`
2. `src/lib/stats.ts`의 `getItemStats()` 안쪽 "나중에 교체" 부분만 바꿉니다. (서버 API 예시, JSON 파일 예시가 주석으로 있습니다.)
3. 화면 코드는 그대로입니다. 숫자가 채워지면 정렬이 켜지고, 조합표 툴팁에도 평균 등수와 Top4 비율이 함께 나옵니다.
4. 통계의 `itemApiName`이 아이템 목록에 없으면 빌드/실행 로그에 `[stats] 아이템 목록에 없는 통계 …` 경고가 찍힙니다.

## 새 페이지 추가하기 (티어덱, 증강체 등)

1. `src/app/decks/page.tsx`처럼 폴더와 `page.tsx`를 만듭니다.
2. 필요한 데이터가 있으면 `tft-data.ts`에 파싱을 추가하고 `TftData`에 필드를 늘립니다.
   (증강체는 원본의 `setData[].augments`와 `items[].isAugment`에 있습니다.)
3. `src/lib/nav.ts`의 메뉴 항목에서 `ready`를 `true`로 바꾸면 상단 메뉴에 링크가 생깁니다.

## 참고

- 이 프로젝트의 Next.js(16.5)는 `cacheComponents`가 켜져 있어서, 캐시를 `"use cache"`와 `cacheLife`로 설정합니다.
- 없는 챔피언 주소(`/champions/없는이름`)는 "찾을 수 없음" 화면을 보여줍니다. 다만 페이지를 나눠 보내는(스트리밍) 방식이라 HTTP 상태 코드는 200으로 나갑니다.
- 고지문: 이 사이트는 Riot Games의 공식 사이트가 아니며, Riot Games 또는 그 계열사의 견해를 반영하지 않습니다. 전략적 팀 전투 및 관련 자산은 Riot Games, Inc.의 상표 또는 등록 상표입니다.
