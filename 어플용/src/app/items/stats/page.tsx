import type { Metadata } from "next";
import { getTftData } from "@/lib/get-tft-data";
import { getItemStats } from "@/lib/stats";
import { findUnmatchedStats, mergeItemStats } from "@/lib/merge-item-stats";
import { ITEM_CATEGORIES } from "@/lib/tft-data";
import { fmtCount } from "@/lib/format";
import { ItemStatsTable, type ChampionInfo } from "@/components/item-stats-table";

export const metadata: Metadata = { title: "아이템 통계" };

export default async function ItemStatsPage() {
  const [data, result] = await Promise.all([getTftData(), getItemStats()]);
  const { meta, stats, isMock } = result;

  const rows = mergeItemStats(data.catalogItems, stats);
  const unmatched = findUnmatchedStats(data.catalogItems, stats);
  if (unmatched.length > 0) {
    console.warn(`[stats] 아이템 목록에 없는 통계 ${unmatched.length}개: ${unmatched.slice(0, 10).join(", ")}`);
  }

  const categories = ITEM_CATEGORIES.map((c) => ({
    ...c,
    count: data.catalogItems.filter((i) => i.category === c.id).length,
  })).filter((c) => c.count > 0);
  const components = Object.fromEntries(data.components.map((c) => [c.apiName, c]));
  const champions: Record<string, ChampionInfo> = Object.fromEntries(
    data.champions.map((c) => [c.apiName, { name: c.name, icon: c.icon, cost: c.cost }]),
  );
  const hasStats = stats.length > 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-[20px] font-bold tracking-[-0.02em]">아이템 통계</h1>
        <p className="tabular text-[12px] font-medium text-fg-2">
          통계 기준: 패치 {meta?.patch ?? "—"} · 티어 {meta?.minTier ?? "—"} 이상 · 표본 {fmtCount(meta?.sampleGames)}게임
        </p>
      </div>

      {isMock && (
        <p className="rounded-[8px] border border-tier-s/50 bg-tier-s/10 px-3 py-2 text-[12px] font-medium text-tier-s">
          개발용 가짜 통계예요 (USE_MOCK_STATS=true). 실제 게임 데이터가 아니에요.
        </p>
      )}
      {!hasStats && (
        <p className="rounded-[8px] border border-line bg-surface px-3 py-2 text-fg-2">
          <span className="font-semibold text-fg">통계 데이터 준비 중</span> — 지금은 아이템 정보만 보여드려요. 통계가
          연결되면 평균 등수와 Top4 비율이 채워져요.
        </p>
      )}

      <ItemStatsTable
        rows={rows}
        categories={categories}
        components={components}
        champions={champions}
        hasStats={hasStats}
      />
    </div>
  );
}
