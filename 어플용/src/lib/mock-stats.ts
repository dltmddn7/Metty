/**
 * 레이아웃 확인용 가짜 통계 (개발 모드 + USE_MOCK_STATS=true 일 때만 쓰인다).
 * 실제 통계가 아니다. 새로고침해도 같은 숫자가 나오도록, 무작위 값을 apiName에서 만든다.
 */
import type { ItemStat, ItemStatsResult } from "../types/stats";

/** 문자열 → 0~1 사이 숫자를 계속 뽑아 주는 함수 */
function seededRandom(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (v: number, digits: number) => Math.round(v * 10 ** digits) / 10 ** digits;

function fakeNumbers(rand: () => number, maxGames: number) {
  const avgPlacement = round(3.4 + rand() * 1.8, 2);
  const top4Rate = round(Math.min(0.9, Math.max(0.2, (8.5 - avgPlacement) / 8 + (rand() - 0.5) * 0.08)), 3);
  const winRate = round(top4Rate * (0.18 + rand() * 0.12), 3);
  const games = Math.round(50 + rand() * maxGames);
  return { avgPlacement, top4Rate, winRate, games };
}

export function createMockItemStats(
  itemApiNames: string[],
  championApiNames: string[],
  patch: string | null,
  updatedAt: string,
): ItemStatsResult {
  const stats: ItemStat[] = [];
  for (const itemApiName of itemApiNames) {
    const rand = seededRandom(itemApiName);
    if (rand() < 0.1) continue; // 일부 아이템은 통계가 없는 경우도 보여주기 위해 뺀다
    const main = fakeNumbers(rand, 20000);
    const picked = new Set<string>();
    const count = 3 + Math.floor(rand() * 6);
    while (picked.size < Math.min(count, championApiNames.length)) {
      picked.add(championApiNames[Math.floor(rand() * championApiNames.length)]);
    }
    const topChampions = [...picked]
      .map((championApiName) => ({ championApiName, ...fakeNumbers(rand, main.games / 3) }))
      .sort((a, b) => b.games - a.games);
    stats.push({ itemApiName, ...main, topChampions });
  }

  return {
    meta: {
      patch: patch ?? "00.0",
      minTier: "에메랄드",
      sampleGames: 123456,
      updatedAt,
    },
    stats,
    isMock: true,
  };
}
