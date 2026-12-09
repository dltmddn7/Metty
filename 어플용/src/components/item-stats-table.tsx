"use client";

import { Fragment, useMemo, useState } from "react";
import type { Item, ItemCategory } from "@/lib/tft-data";
import type { ItemStatRow } from "@/lib/merge-item-stats";
import { costBorder } from "@/lib/cost";
import { fmtCount, fmtPlacement, fmtRate } from "@/lib/format";
import { GameIcon } from "./game-icon";

export type ChampionInfo = { name: string; icon: string | null; cost: number };

type SortKey = "name" | "avgPlacement" | "top4Rate" | "winRate" | "games";
type Sort = { key: SortKey; dir: "asc" | "desc" };

/** 처음 눌렀을 때의 정렬 방향: 평균 등수는 낮을수록, 나머지는 높을수록 좋다 */
const DEFAULT_DIR: Record<SortKey, "asc" | "desc"> = {
  name: "asc",
  avgPlacement: "asc",
  top4Rate: "desc",
  winRate: "desc",
  games: "desc",
};

/** 눌러서 정렬하는 표 머리칸. 통계가 없으면 누를 수 없다. */
function SortHeader({
  k,
  label,
  className,
  sort,
  hasStats,
  onSort,
}: {
  k: SortKey;
  label: string;
  className: string;
  sort: Sort;
  hasStats: boolean;
  onSort: (key: SortKey) => void;
}) {
  const active = hasStats && sort.key === k;
  return (
    <th
      scope="col"
      className={`px-2 py-2 text-right font-medium ${className}`}
      aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        disabled={!hasStats}
        onClick={() => onSort(k)}
        title={hasStats ? `${label}(으)로 정렬` : "통계가 준비되면 정렬할 수 있어요"}
        className={`inline-flex min-h-9 items-center gap-1 whitespace-nowrap ${
          active ? "text-fg" : "text-fg-3"
        } enabled:hover:text-fg disabled:cursor-default`}
      >
        {label}
        <span aria-hidden className="w-2 text-[10px]">
          {active ? (sort.dir === "asc" ? "▲" : "▼") : ""}
        </span>
      </button>
    </th>
  );
}

type Props = {
  rows: ItemStatRow[];
  categories: { id: ItemCategory; label: string; count: number }[];
  components: Record<string, Item>;
  champions: Record<string, ChampionInfo>;
  hasStats: boolean;
};

export function ItemStatsTable({ rows, categories, components, champions, hasStats }: Props) {
  const [category, setCategory] = useState<ItemCategory>(categories[0]?.id ?? "completed");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>(hasStats ? { key: "avgPlacement", dir: "asc" } : { key: "name", dir: "asc" });
  const [open, setOpen] = useState<string | null>(null);

  const shown = useMemo(() => {
    const collator = new Intl.Collator("ko");
    const q = query.trim().toLowerCase();
    // 통계가 없으면 이름순으로만 정렬한다
    const active: Sort = hasStats ? sort : { key: "name", dir: "asc" };
    const sign = active.dir === "asc" ? 1 : -1;
    return rows
      .filter((r) => r.category === category)
      .filter((r) => !q || r.name.toLowerCase().includes(q))
      .sort((a, b) => {
        if (active.key === "name") return sign * collator.compare(a.name, b.name);
        const va = a.stat?.[active.key] ?? null;
        const vb = b.stat?.[active.key] ?? null;
        if (va === null && vb === null) return collator.compare(a.name, b.name);
        if (va === null) return 1; // 값 없는 줄은 항상 맨 아래
        if (vb === null) return -1;
        return sign * (va - vb) || collator.compare(a.name, b.name);
      });
  }, [rows, category, query, sort, hasStats]);

  const sortBy = (key: SortKey) =>
    setSort((cur) =>
      cur.key === key ? { key, dir: cur.dir === "asc" ? "desc" : "asc" } : { key, dir: DEFAULT_DIR[key] },
    );

  const header = (k: SortKey, label: string, className = "") => (
    <SortHeader k={k} label={label} className={className} sort={sort} hasStats={hasStats} onSort={sortBy} />
  );

  const champ = (id: string) => champions[id] ?? { name: id, icon: null, cost: 0 };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" className="flex flex-wrap gap-1">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={category === c.id}
              onClick={() => {
                setCategory(c.id);
                setOpen(null);
              }}
              className={`min-h-9 rounded-[6px] border px-3 font-medium ${
                category === c.id
                  ? "border-accent bg-accent/15 text-fg"
                  : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
              }`}
            >
              {c.label} <span className="tabular text-[12px] text-fg-3">{c.count}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="아이템 이름 검색"
          aria-label="아이템 이름 검색"
          className="min-h-9 w-full rounded-[6px] border border-line bg-surface px-3 text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none sm:w-64"
        />
      </div>

      <div className="overflow-x-auto rounded-[8px] border border-line bg-surface">
        <table className="tabular w-full border-collapse">
          <thead className="border-b border-line text-[12px]">
            <tr>
              <th scope="col" className="w-10 px-2 py-2 text-center font-medium text-fg-3">
                순위
              </th>
              <th scope="col" className="px-2 py-2 text-left font-medium text-fg-3">
                아이템
              </th>
              <th scope="col" className="hidden px-2 py-2 text-left font-medium text-fg-3 md:table-cell">
                재료
              </th>
              {header("avgPlacement", "평균 등수")}
              {header("top4Rate", "Top4")}
              {header("winRate", "1등", "hidden sm:table-cell")}
              {header("games", "게임 수", "hidden sm:table-cell")}
              <th scope="col" className="hidden px-2 py-2 text-left font-medium text-fg-3 lg:table-cell">
                추천 챔피언
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-6 text-center text-fg-2">
                  “{query}”와 이름이 맞는 아이템이 없어요.
                </td>
              </tr>
            )}
            {shown.map((row, index) => {
              const s = row.stat;
              const isOpen = open === row.apiName;
              const parts = row.composition?.map((id) => components[id]).filter(Boolean) ?? [];
              return (
                <Fragment key={row.apiName}>
                  <tr
                    onClick={() => setOpen(isOpen ? null : row.apiName)}
                    className={`cursor-pointer border-t border-line first:border-t-0 ${
                      isOpen ? "bg-elevated" : "hover:bg-elevated"
                    }`}
                  >
                    <td className="px-2 py-2 text-center text-fg-3">{s && hasStats ? index + 1 : "—"}</td>
                    <td className="px-2 py-2">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpen(isOpen ? null : row.apiName);
                        }}
                        className="flex min-h-9 items-center gap-2 text-left"
                      >
                        <GameIcon
                          src={row.icon}
                          alt={row.name}
                          className="size-9 shrink-0 rounded-[4px] border border-line-strong"
                        />
                        <span className="font-semibold">{row.name}</span>
                      </button>
                    </td>
                    <td className="hidden px-2 py-2 md:table-cell">
                      {parts.length === 2 ? (
                        <span className="flex items-center gap-1">
                          <GameIcon src={parts[0].icon} alt={parts[0].name} className="size-6 rounded-[4px]" />
                          <span className="text-fg-3">+</span>
                          <GameIcon src={parts[1].icon} alt={parts[1].name} className="size-6 rounded-[4px]" />
                        </span>
                      ) : (
                        <span className="text-fg-3">—</span>
                      )}
                    </td>
                    <td className="px-2 py-2 text-right">{fmtPlacement(s?.avgPlacement)}</td>
                    <td className="px-2 py-2 text-right">{fmtRate(s?.top4Rate)}</td>
                    <td className="hidden px-2 py-2 text-right sm:table-cell">{fmtRate(s?.winRate)}</td>
                    <td className="hidden px-2 py-2 text-right sm:table-cell">{fmtCount(s?.games)}</td>
                    <td className="hidden px-2 py-2 lg:table-cell">
                      {s && s.topChampions.length > 0 ? (
                        <span className="flex gap-1">
                          {s.topChampions.slice(0, 5).map((c) => {
                            const info = champ(c.championApiName);
                            return (
                              <GameIcon
                                key={c.championApiName}
                                src={info.icon}
                                alt={info.name}
                                className={`size-7 rounded-[4px] border-[1.5px] ${costBorder(info.cost)}`}
                              />
                            );
                          })}
                        </span>
                      ) : (
                        <span className="text-fg-3">—</span>
                      )}
                    </td>
                  </tr>

                  {isOpen && (
                    <tr className="border-t border-line bg-base">
                      <td colSpan={8} className="px-3 py-3">
                        <div className="flex flex-col gap-3">
                          {/* 작은 화면에서 숨겨진 칸을 여기서 보여준다 */}
                          <dl className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-medium text-fg-2 sm:hidden">
                            <div>
                              <dt className="inline text-fg-3">1등 </dt>
                              <dd className="inline">{fmtRate(s?.winRate)}</dd>
                            </div>
                            <div>
                              <dt className="inline text-fg-3">게임 수 </dt>
                              <dd className="inline">{fmtCount(s?.games)}</dd>
                            </div>
                          </dl>
                          {parts.length === 2 && (
                            <p className="flex items-center gap-1 text-[12px] font-medium text-fg-2 md:hidden">
                              <GameIcon src={parts[0].icon} alt={parts[0].name} className="size-5 rounded-[4px]" />
                              {parts[0].name}
                              <span className="text-fg-3">+</span>
                              <GameIcon src={parts[1].icon} alt={parts[1].name} className="size-5 rounded-[4px]" />
                              {parts[1].name}
                            </p>
                          )}
                          {row.desc && <p className="whitespace-pre-line text-fg-2">{row.desc}</p>}

                          <div>
                            <h3 className="mb-1 text-[15px] font-semibold">이 아이템을 많이 드는 챔피언</h3>
                            {s && s.topChampions.length > 0 ? (
                              <table className="w-full border-collapse">
                                <thead className="text-[12px] text-fg-3">
                                  <tr>
                                    <th scope="col" className="py-1 pr-2 text-left font-medium">챔피언</th>
                                    <th scope="col" className="px-2 py-1 text-right font-medium">평균 등수</th>
                                    <th scope="col" className="px-2 py-1 text-right font-medium">Top4</th>
                                    <th scope="col" className="px-2 py-1 text-right font-medium">1등</th>
                                    <th scope="col" className="py-1 pl-2 text-right font-medium">게임 수</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {s.topChampions.map((c) => {
                                    const info = champ(c.championApiName);
                                    return (
                                      <tr key={c.championApiName} className="border-t border-line">
                                        <td className="py-1 pr-2">
                                          <span className="flex items-center gap-2">
                                            <GameIcon
                                              src={info.icon}
                                              alt={info.name}
                                              className={`size-7 rounded-[4px] border-[1.5px] ${costBorder(info.cost)}`}
                                            />
                                            {info.name}
                                          </span>
                                        </td>
                                        <td className="px-2 py-1 text-right">{fmtPlacement(c.avgPlacement)}</td>
                                        <td className="px-2 py-1 text-right">{fmtRate(c.top4Rate)}</td>
                                        <td className="px-2 py-1 text-right">{fmtRate(c.winRate)}</td>
                                        <td className="py-1 pl-2 text-right">{fmtCount(c.games)}</td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            ) : (
                              <p className="text-fg-3">통계 데이터 준비 중이에요.</p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
