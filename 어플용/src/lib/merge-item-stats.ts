/**
 * 아이템 정적 정보(이름·아이콘·재료)와 통계를 itemApiName으로 합친다.
 * Next.js에 의존하지 않는 순수 함수 (테스트에서 바로 불러 쓴다).
 */
import type { CatalogItem } from "./tft-data";
import type { ItemStat } from "../types/stats";

export type ItemStatRow = CatalogItem & { stat: ItemStat | null };

export function mergeItemStats(items: CatalogItem[], stats: ItemStat[]): ItemStatRow[] {
  const byId = new Map(stats.map((s) => [s.itemApiName, s]));
  return items.map((item) => ({ ...item, stat: byId.get(item.apiName) ?? null }));
}

/** 통계에는 있는데 아이템 목록에는 없는 apiName (패치가 달라 이름이 바뀐 경우 등) */
export function findUnmatchedStats(items: CatalogItem[], stats: ItemStat[]): string[] {
  const known = new Set(items.map((i) => i.apiName));
  return stats.map((s) => s.itemApiName).filter((id) => !known.has(id));
}

/** 조합표 툴팁에 쓰는 짧은 통계: apiName → 평균 등수, Top4 비율 */
export type TooltipStat = { avgPlacement: number | null; top4Rate: number | null };

export function toTooltipStats(stats: ItemStat[]): Record<string, TooltipStat> {
  return Object.fromEntries(
    stats.map((s) => [s.itemApiName, { avgPlacement: s.avgPlacement, top4Rate: s.top4Rate }]),
  );
}
