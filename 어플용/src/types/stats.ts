/**
 * 아이템 통계 데이터 모양.
 * 나중에 Riot API로 모은 데이터를 이 모양으로 만들어 넣으면 화면에 숫자가 채워진다.
 *
 * 비율(top4Rate, winRate)은 0~1 사이 소수로 저장한다. (예: 52.3% → 0.523)
 * 평균 등수(avgPlacement)는 1~8 사이 숫자. 낮을수록 좋다.
 */

export type ItemChampionStat = {
  championApiName: string;
  avgPlacement: number;
  top4Rate: number;
  winRate: number;
  games: number;
};

export type ItemStat = {
  itemApiName: string;
  avgPlacement: number | null;
  top4Rate: number | null;
  winRate: number | null;
  games: number | null;
  /** 이 아이템을 많이 드는 챔피언 (게임 수 많은 순) */
  topChampions: ItemChampionStat[];
};

export type StatsMeta = {
  /** 통계 기준 패치 (예: "16.24") */
  patch: string;
  /** 표본 최소 티어 (예: "다이아몬드") */
  minTier: string;
  /** 표본 게임 수 */
  sampleGames: number;
  /** 통계 집계 시각 (ISO 문자열) */
  updatedAt: string;
};

export type ItemStatsResult = {
  /** 통계가 아직 없으면 null */
  meta: StatsMeta | null;
  stats: ItemStat[];
  /** 개발용 가짜 데이터인지 */
  isMock: boolean;
};
