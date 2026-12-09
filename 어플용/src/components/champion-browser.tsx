"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { costBorder, costText } from "@/lib/cost";
import { GameIcon } from "./game-icon";

export type ChampionCard = {
  apiName: string;
  name: string;
  cost: number;
  icon: string | null;
  traits: string[];
};

type Sort = "cost" | "name";

const COSTS = [1, 2, 3, 4, 5];
const chip = (on: boolean) =>
  `min-h-9 rounded-[6px] border px-3 font-medium tabular ${
    on ? "border-accent bg-accent/15 text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
  }`;

/** 챔피언 카드 격자 + 코스트·특성 필터, 정렬, 이름 검색 */
export function ChampionBrowser({ champions, traits }: { champions: ChampionCard[]; traits: string[] }) {
  const [costs, setCosts] = useState<number[]>([]);
  const [trait, setTrait] = useState("");
  const [sort, setSort] = useState<Sort>("cost");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const collator = new Intl.Collator("ko");
    const q = query.trim().toLowerCase();
    return champions
      .filter((c) => costs.length === 0 || costs.includes(c.cost))
      .filter((c) => !trait || c.traits.includes(trait))
      .filter((c) => !q || c.name.toLowerCase().includes(q))
      .sort((a, b) =>
        sort === "cost" ? a.cost - b.cost || collator.compare(a.name, b.name) : collator.compare(a.name, b.name),
      );
  }, [champions, costs, trait, sort, query]);

  const toggleCost = (cost: number) =>
    setCosts((cur) => (cur.includes(cost) ? cur.filter((c) => c !== cost) : [...cur, cost]));
  const filtered = costs.length > 0 || trait !== "" || query !== "";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-[8px] border border-line bg-surface p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 text-[12px] font-medium text-fg-3">코스트</span>
          {COSTS.map((cost) => (
            <button
              key={cost}
              type="button"
              aria-pressed={costs.includes(cost)}
              onClick={() => toggleCost(cost)}
              className={chip(costs.includes(cost))}
            >
              <span className={costText(cost)}>●</span> {cost}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="trait" className="w-12 text-[12px] font-medium text-fg-3">
            특성
          </label>
          <select
            id="trait"
            value={trait}
            onChange={(e) => setTrait(e.target.value)}
            className="min-h-9 rounded-[6px] border border-line bg-base px-2 text-fg focus:border-accent focus:outline-none"
          >
            <option value="">전체</option>
            {traits.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="챔피언 이름 검색"
            aria-label="챔피언 이름 검색"
            className="min-h-9 min-w-0 flex-1 rounded-[6px] border border-line bg-base px-3 text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none sm:max-w-64"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 text-[12px] font-medium text-fg-3">정렬</span>
          <button type="button" aria-pressed={sort === "cost"} onClick={() => setSort("cost")} className={chip(sort === "cost")}>
            코스트순
          </button>
          <button type="button" aria-pressed={sort === "name"} onClick={() => setSort("name")} className={chip(sort === "name")}>
            이름순
          </button>
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setCosts([]);
                setTrait("");
                setQuery("");
              }}
              className="ml-auto min-h-9 px-2 text-[12px] font-medium text-fg-2 hover:text-fg"
            >
              필터 초기화
            </button>
          )}
        </div>
      </div>

      <p className="tabular text-[12px] font-medium text-fg-3">{shown.length}명</p>

      {shown.length === 0 ? (
        <p className="rounded-[8px] border border-line p-4 text-fg-2">조건에 맞는 챔피언이 없어요. 필터를 줄여 보세요.</p>
      ) : (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {shown.map((c) => (
            <li key={c.apiName}>
              <Link
                href={`/champions/${c.apiName}`}
                className="flex h-full flex-col items-center gap-1 rounded-[8px] border border-line bg-surface p-2 text-center hover:border-line-strong hover:bg-elevated"
              >
                <GameIcon
                  src={c.icon}
                  alt={c.name}
                  className={`aspect-square w-full max-w-16 rounded-[4px] border-[1.5px] ${costBorder(c.cost)}`}
                />
                <span className="text-[13px] font-semibold leading-tight">{c.name}</span>
                <span className={`tabular text-[12px] font-medium ${costText(c.cost)}`}>{c.cost}코스트</span>
                <span className="text-[11px] leading-tight text-fg-3">{c.traits.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
