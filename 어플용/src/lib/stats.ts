import type { ItemStatsResult } from "@/types/stats";
import { getTftData } from "./get-tft-data";
import { createMockItemStats } from "./mock-stats";

/** 가짜 통계는 개발 모드(npm run dev)에서 USE_MOCK_STATS=true 일 때만 켜진다. 배포(build/start)에서는 항상 꺼진다. */
export function isMockStatsEnabled(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.USE_MOCK_STATS === "true";
}

/**
 * 아이템 통계를 불러오는 유일한 함수.
 * 화면은 이 함수만 부른다. 통계 출처가 생기면 아래 "나중에 교체" 부분만 바꾸면 된다.
 */
export async function getItemStats(): Promise<ItemStatsResult> {
  if (isMockStatsEnabled()) {
    const data = await getTftData();
    return createMockItemStats(
      data.catalogItems.map((i) => i.apiName),
      data.champions.map((c) => c.apiName),
      data.gameVersion,
      data.updatedAt,
    );
  }

  // ── 나중에 교체 ─────────────────────────────────────────────
  // 예 1) 내 서버 API
  //   "use cache"; cacheLife("hours");   ← 함수 맨 위에 두면 결과를 캐시한다
  //   const res = await fetch(`${process.env.STATS_API_URL}/api/stats/items`);
  //   const body = await res.json();      // { meta: StatsMeta, stats: ItemStat[] }
  //   return { ...body, isMock: false };
  // 예 2) JSON 파일
  //   const body = (await import("@/data/item-stats.json")).default;
  //   return { ...body, isMock: false };
  // ────────────────────────────────────────────────────────────
  return { meta: null, stats: [], isMock: false };
}
