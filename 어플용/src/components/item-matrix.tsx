"use client";

import { useEffect, useMemo, useState } from "react";
import { recipeKey, type Item } from "@/lib/tft-data";
import type { TooltipStat } from "@/lib/merge-item-stats";
import { GameIcon } from "./game-icon";
import { ItemTooltip, type TooltipState } from "./item-tooltip";

type Props = {
  components: Item[];
  completedItems: Item[];
  recipes: Record<string, string>;
  /** 통계가 있으면 툴팁에 평균 등수·Top4 비율을 함께 보여준다 */
  tooltipStats?: Record<string, TooltipStat>;
};

/**
 * 재료 × 재료 격자형 조합표.
 * - 칸에 마우스를 올리거나(휴대폰은 탭) 포커스하면 툴팁
 * - 가로·세로 축의 재료를 누르면 그 재료가 들어간 행과 열만 선명하게, 나머지는 흐리게
 */
export function ItemMatrix({ components, completedItems, recipes, tooltipStats = {} }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>(null);

  const itemsById = useMemo(() => Object.fromEntries(completedItems.map((i) => [i.apiName, i])), [completedItems]);
  const componentsById = useMemo(() => Object.fromEntries(components.map((i) => [i.apiName, i])), [components]);

  // 스크롤하면 툴팁 위치가 어긋나므로 닫는다
  useEffect(() => {
    const close = () => setTooltip(null);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);

  const show = (item: Item) => (e: React.SyntheticEvent<HTMLElement>) =>
    setTooltip({ item, rect: e.currentTarget.getBoundingClientRect() });
  const hide = () => setTooltip(null);
  const toggle = (id: string) => setSelected((cur) => (cur === id ? null : id));

  const columns = { gridTemplateColumns: `repeat(${components.length + 1}, minmax(0, 1fr))` };
  const axis = (item: Item, key: string) => (
    <AxisButton
      key={key}
      item={item}
      selected={selected}
      onToggle={toggle}
      onShow={show(item)}
      onHide={hide}
    />
  );

  return (
    <div className="flex flex-col gap-2">
      <p className="text-fg-2">
        {selected
          ? `${componentsById[selected]?.name}이(가) 들어가는 조합만 선명하게 보여요. 같은 재료를 한 번 더 누르면 해제돼요.`
          : "가로·세로의 재료를 누르면 그 재료로 만드는 아이템만 강조돼요. 칸에 마우스를 올리면 설명이 나와요."}
      </p>

      <div className="rounded-[8px] border border-line bg-surface p-2 sm:p-3">
        <div className="grid items-center gap-1" style={columns}>
          <span className="text-center text-[12px] font-medium text-fg-3">조합</span>
          {components.map((col) => axis(col, `col-${col.apiName}`))}

          {components.map((row) => (
            <div key={`row-${row.apiName}`} className="contents">
              {axis(row, "axis")}
              {components.map((col) => {
                const id = recipes[recipeKey(row.apiName, col.apiName)];
                const item = id ? itemsById[id] : undefined;
                if (!item) {
                  return (
                    <span key={col.apiName} className="text-center text-fg-3">
                      -
                    </span>
                  );
                }
                const related = !selected || row.apiName === selected || col.apiName === selected;
                return (
                  <button
                    key={col.apiName}
                    type="button"
                    aria-label={`${item.name} (${row.name} + ${col.name})`}
                    onMouseEnter={show(item)}
                    onMouseLeave={hide}
                    onFocus={show(item)}
                    onBlur={hide}
                    className={`aspect-square w-full max-w-11 justify-self-center rounded-[4px] border transition-opacity ${
                      selected && related ? "border-accent" : "border-line-strong"
                    } ${related ? "opacity-100" : "opacity-25"} ${row.apiName === col.apiName ? "bg-elevated" : ""}`}
                  >
                    <GameIcon src={item.icon} alt={item.name} className="size-full rounded-[3px]" />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <ItemTooltip
        state={tooltip}
        componentsById={componentsById}
        stat={tooltip ? tooltipStats[tooltip.item.apiName] : undefined}
      />
    </div>
  );
}

/** 가로·세로 축의 재료 버튼: 누르면 그 재료로 강조, 마우스를 올리면 툴팁 */
function AxisButton({
  item,
  selected,
  onToggle,
  onShow,
  onHide,
}: {
  item: Item;
  selected: string | null;
  onToggle: (id: string) => void;
  onShow: (e: React.SyntheticEvent<HTMLElement>) => void;
  onHide: () => void;
}) {
  const active = selected === item.apiName;
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${item.name} 재료로 강조`}
      onClick={() => onToggle(item.apiName)}
      onMouseEnter={onShow}
      onMouseLeave={onHide}
      onFocus={onShow}
      onBlur={onHide}
      className={`flex aspect-square w-full max-w-11 items-center justify-center justify-self-center rounded-[6px] border p-0.5 ${
        active ? "border-accent bg-accent/20" : "border-transparent hover:border-line-strong"
      } ${selected && !active ? "opacity-60" : ""}`}
    >
      <GameIcon src={item.icon} alt={item.name} className="size-full rounded-[4px] border border-line-strong" />
    </button>
  );
}
