"use client";

import { useMemo, useState } from "react";
import type { Item } from "@/lib/tft-data";
import { GameIcon } from "./game-icon";

/** 완성 아이템 카드 목록 + 이름 검색 */
export function ItemList({ items, components }: { items: Item[]; components: Item[] }) {
  const [query, setQuery] = useState("");
  const componentsById = useMemo(() => Object.fromEntries(components.map((c) => [c.apiName, c])), [components]);

  const q = query.trim().toLowerCase();
  const shown = q ? items.filter((i) => i.name.toLowerCase().includes(q)) : items;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[16px] font-semibold tracking-[-0.01em]">
          완성 아이템 <span className="tabular text-fg-3">{shown.length}</span>
        </h2>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="아이템 이름 검색"
          aria-label="아이템 이름 검색"
          className="min-h-9 w-full rounded-[6px] border border-line bg-surface px-3 text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none sm:w-64"
        />
      </div>

      {shown.length === 0 ? (
        <p className="rounded-[8px] border border-line p-4 text-fg-2">“{query}”와 이름이 맞는 아이템이 없어요.</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => {
            const parts = item.composition?.map((id) => componentsById[id]).filter(Boolean) ?? [];
            return (
              <li key={item.apiName} className="flex gap-3 rounded-[8px] border border-line bg-surface p-3">
                <GameIcon
                  src={item.icon}
                  alt={item.name}
                  className="size-9 shrink-0 rounded-[4px] border border-line-strong"
                />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold">{item.name}</h3>
                  {parts.length === 2 && (
                    <div className="mt-1 flex flex-wrap items-center gap-1 text-[12px] font-medium text-fg-2">
                      <GameIcon src={parts[0].icon} alt={parts[0].name} className="size-5 rounded-[4px]" />
                      {parts[0].name}
                      <span className="text-fg-3">+</span>
                      <GameIcon src={parts[1].icon} alt={parts[1].name} className="size-5 rounded-[4px]" />
                      {parts[1].name}
                    </div>
                  )}
                  {item.desc && <p className="mt-2 whitespace-pre-line text-fg-2">{item.desc}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
