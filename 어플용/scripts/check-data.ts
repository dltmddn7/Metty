// 실행: npm run check:data
// 실제 Community Dragon 데이터를 받아 파싱 결과를 콘솔에 보여준다.
// 데이터 구조가 바뀌었는지 확인할 때 쓴다.
import {
  DATA_URL,
  META_URL,
  parseGameVersion,
  parseTftData,
  recipeKey,
  summarize,
  type RawTftJson,
} from "../src/lib/tft-data.ts";

console.log(`데이터 받는 중... ${DATA_URL}`);
const started = Date.now();
const res = await fetch(DATA_URL);
if (!res.ok) throw new Error(`받기 실패: ${res.status}`);
const raw = (await res.json()) as RawTftJson;
const meta = await fetch(META_URL).then((r) => r.json()).catch(() => null);
console.log(`받기 완료 (${((Date.now() - started) / 1000).toFixed(1)}초)\n`);

const preferred = Number(process.env.TFT_SET_NUMBER);
const data = parseTftData(raw, {
  preferredSetNumber: Number.isFinite(preferred) && preferred > 0 ? preferred : undefined,
  gameVersion: parseGameVersion(meta?.version),
});

console.log(summarize(data));
console.log("\n재료:", data.components.map((c) => c.name).join(", "));

console.log("\n조합표 (행 재료 → 완성 아이템):");
for (const row of data.components) {
  const cells = data.components.map((col) => {
    const id = data.recipes[recipeKey(row.apiName, col.apiName)];
    return id ? data.completedItems.find((i) => i.apiName === id)!.name : "-";
  });
  console.log(`  ${row.name}: ${cells.join(" | ")}`);
}

const costs: Record<number, number> = {};
for (const c of data.champions) costs[c.cost] = (costs[c.cost] ?? 0) + 1;
console.log("\n코스트별 챔피언 수:", costs);

const sample = data.champions.find((c) => c.cost === 4) ?? data.champions[0];
console.log(`\n예시 챔피언: ${sample.name} (${sample.cost}코스트) [${sample.traits.join(", ")}]`);
console.log(`  스킬: ${sample.ability.name} — ${sample.ability.desc}`);
console.log("  스탯:", sample.stats);

const trait = data.traits.find((t) => t.tiers.length >= 3) ?? data.traits[0];
console.log(`\n예시 특성: ${trait.name}\n  ${trait.desc.replace(/\n/g, " ")}`);
for (const tier of trait.tiers) console.log(`  ${tier.text}`);

const leftovers = [
  ...data.completedItems.map((i) => i.desc),
  ...data.champions.map((c) => c.ability.desc),
  ...data.traits.flatMap((t) => [t.desc, ...t.tiers.map((x) => x.text)]),
].filter((t) => /@|<|%i:/.test(t));
console.log(`\n정리 안 된 자리표시자·태그가 남은 설명: ${leftovers.length}개`);
if (leftovers.length) console.log(leftovers.slice(0, 5));
