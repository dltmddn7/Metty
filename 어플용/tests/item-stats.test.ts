// 실행: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyItem, type CatalogItem } from "../src/lib/tft-data.ts";
import { findUnmatchedStats, mergeItemStats, toTooltipStats } from "../src/lib/merge-item-stats.ts";
import { createMockItemStats } from "../src/lib/mock-stats.ts";
import type { ItemStat } from "../src/types/stats.ts";

const components = new Set(["TFT_Item_BFSword", "TFT_Item_Spatula"]);

test("classifyItem: apiName 규칙으로 분류", () => {
  const c = (apiName: string, composition?: string[]) => classifyItem({ apiName, name: apiName, composition }, components);
  assert.equal(c("TFT_Item_Deathblade", ["TFT_Item_BFSword", "TFT_Item_BFSword"]), "completed");
  // 상징은 재료 조합이 있어도 상징으로
  assert.equal(c("TFT17_Item_DarkStarEmblemItem", ["TFT_Item_BFSword", "TFT_Item_Spatula"]), "emblem");
  assert.equal(c("TFT5_Item_InfinityEdgeRadiant"), "radiant");
  assert.equal(c("TFT_Item_Artifact_LichBane"), "artifact");
  assert.equal(c("TFT_Item_SupportKnightsVow"), "support");
  // 상점 제공물, 소모품 등은 통계표에 넣지 않는다
  assert.equal(c("TFT17_MarketOffering_RandomEmblem"), null);
  assert.equal(c("TFT_Consumable_ItemRemover"), null);
});

const item = (apiName: string, category: CatalogItem["category"] = "completed"): CatalogItem => ({
  apiName,
  name: apiName,
  desc: "",
  icon: null,
  composition: null,
  category,
});

const stat = (itemApiName: string, avgPlacement: number): ItemStat => ({
  itemApiName,
  avgPlacement,
  top4Rate: 0.55,
  winRate: 0.14,
  games: 1000,
  topChampions: [],
});

test("mergeItemStats: apiName으로 합치고, 통계 없는 아이템은 stat=null", () => {
  const rows = mergeItemStats([item("A"), item("B")], [stat("B", 4.1), stat("Z", 3)]);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].stat, null);
  assert.equal(rows[1].stat?.avgPlacement, 4.1);
  assert.deepEqual(findUnmatchedStats([item("A"), item("B")], [stat("B", 4.1), stat("Z", 3)]), ["Z"]);
});

test("mergeItemStats: 통계가 비어 있어도 아이템 정보는 그대로", () => {
  const rows = mergeItemStats([item("A", "emblem")], []);
  assert.equal(rows[0].name, "A");
  assert.equal(rows[0].category, "emblem");
  assert.equal(rows[0].stat, null);
});

test("toTooltipStats: 평균 등수·Top4만 뽑는다", () => {
  assert.deepEqual(toTooltipStats([stat("B", 4.1)]), { B: { avgPlacement: 4.1, top4Rate: 0.55 } });
});

test("createMockItemStats: 항상 같은 숫자, 범위 안의 값", () => {
  const items = Array.from({ length: 40 }, (_, i) => `Item${i}`);
  const champs = Array.from({ length: 20 }, (_, i) => `Champ${i}`);
  const a = createMockItemStats(items, champs, "16.24", "2026-12-09T00:00:00.000Z");
  const b = createMockItemStats(items, champs, "16.24", "2026-12-09T00:00:00.000Z");
  assert.deepEqual(a, b);
  assert.equal(a.isMock, true);
  assert.ok(a.stats.length > 20 && a.stats.length <= 40);
  for (const s of a.stats) {
    assert.ok(s.avgPlacement! >= 1 && s.avgPlacement! <= 8);
    assert.ok(s.top4Rate! > 0 && s.top4Rate! < 1);
    assert.ok(s.winRate! < s.top4Rate!);
    assert.ok(s.topChampions.length >= 1 && s.topChampions.every((c) => champs.includes(c.championApiName)));
  }
});
