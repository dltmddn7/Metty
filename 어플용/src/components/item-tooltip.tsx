"use client";

import type { Item } from "@/lib/tft-data";
import type { TooltipStat } from "@/lib/merge-item-stats";
import { fmtPlacement, fmtRate } from "@/lib/format";
import { GameIcon } from "./game-icon";

export type TooltipState = { item: Item; rect: DOMRect } | null;

const WIDTH = 288;

/** 아이콘 아래(공간이 없으면 위)에 뜨는 아이템 설명 상자 */
export function ItemTooltip({
  state,
  componentsById,
  stat,
}: {
  state: TooltipState;
  componentsById: Record<string, Item>;
  /** 통계가 있을 때만 평균 등수·Top4 비율을 보여준다 */
  stat?: TooltipStat;
}) {
  if (!state) return null;
  const { item, rect } = state;
  const left = Math.min(Math.max(8, rect.left + rect.width / 2 - WIDTH / 2), window.innerWidth - WIDTH - 8);
  const below = rect.bottom + 220 < window.innerHeight;
  const style = below
    ? { left, top: rect.bottom + 8, width: WIDTH }
    : { left, bottom: window.innerHeight - rect.top + 8, width: WIDTH };
  const parts = item.composition?.map((id) => componentsById[id]).filter(Boolean) ?? [];

  return (
    <div
      role="tooltip"
      style={style}
      className="pointer-events-none fixed z-50 rounded-[8px] border border-line-strong bg-elevated p-3 shadow-lg shadow-black/40"
    >
      <div className="flex items-center gap-2">
        <GameIcon src={item.icon} alt={item.name} className="size-9 rounded-[4px] border border-line-strong" />
        <span className="text-[15px] font-semibold">{item.name}</span>
      </div>
      {parts.length === 2 && (
        <div className="mt-2 flex items-center gap-1 text-[12px] font-medium text-fg-2">
          <GameIcon src={parts[0].icon} alt={parts[0].name} className="size-5 rounded-[4px]" />
          {parts[0].name}
          <span className="px-1 text-fg-3">+</span>
          <GameIcon src={parts[1].icon} alt={parts[1].name} className="size-5 rounded-[4px]" />
          {parts[1].name}
        </div>
      )}
      {stat && (
        <dl className="tabular mt-2 flex gap-4 text-[12px] font-medium">
          <div>
            <dt className="inline text-fg-3">평균 등수 </dt>
            <dd className="inline">{fmtPlacement(stat.avgPlacement)}</dd>
          </div>
          <div>
            <dt className="inline text-fg-3">Top4 </dt>
            <dd className="inline">{fmtRate(stat.top4Rate)}</dd>
          </div>
        </dl>
      )}
      {item.desc && <p className="mt-2 whitespace-pre-line text-fg-2">{item.desc}</p>}
    </div>
  );
}
