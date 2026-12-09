import type { Metadata } from "next";
import { getTftData } from "@/lib/get-tft-data";
import { getItemStats } from "@/lib/stats";
import { toTooltipStats } from "@/lib/merge-item-stats";
import { ItemMatrix } from "@/components/item-matrix";
import { ItemList } from "@/components/item-list";

export const metadata: Metadata = { title: "아이템 조합표" };

export default async function ItemsPage() {
  const [data, { stats }] = await Promise.all([getTftData(), getItemStats()]);
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h1 className="text-[20px] font-bold tracking-[-0.02em]">아이템 조합표</h1>
        <ItemMatrix
          components={data.components}
          completedItems={data.completedItems}
          recipes={data.recipes}
          tooltipStats={toTooltipStats(stats)}
        />
      </section>
      <section>
        <ItemList items={data.completedItems} components={data.components} />
      </section>
    </div>
  );
}
