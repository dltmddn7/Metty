import type { Metadata } from "next";
import { getTftData } from "@/lib/get-tft-data";
import { ChampionBrowser, type ChampionCard } from "@/components/champion-browser";

export const metadata: Metadata = { title: "챔피언 사전" };

export default async function ChampionsPage() {
  const data = await getTftData();
  // 목록에는 카드에 필요한 것만 보낸다 (스킬·스탯은 상세 페이지에서)
  const cards: ChampionCard[] = data.champions.map(({ apiName, name, cost, icon, traits }) => ({
    apiName,
    name,
    cost,
    icon,
    traits,
  }));
  const traitNames = data.traits.map((t) => t.name);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-[20px] font-bold tracking-[-0.02em]">챔피언 사전</h1>
      <ChampionBrowser champions={cards} traits={traitNames} />
    </div>
  );
}
