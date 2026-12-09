import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getChampion, getTftData } from "@/lib/get-tft-data";
import { costBorder, costText } from "@/lib/cost";
import { GameIcon } from "@/components/game-icon";

/** 빌드할 때 모든 챔피언 상세 페이지를 미리 만든다 */
export async function generateStaticParams() {
  const data = await getTftData();
  return data.champions.map((c) => ({ apiName: c.apiName }));
}

export async function generateMetadata({ params }: PageProps<"/champions/[apiName]">): Promise<Metadata> {
  const { apiName } = await params;
  const champion = await getChampion(decodeURIComponent(apiName));
  return { title: champion ? champion.name : "챔피언을 찾을 수 없음" };
}

function stat(v: number | null, digits = 0) {
  if (v === null) return "-";
  return digits > 0 ? v.toFixed(digits) : String(Math.round(v));
}

export default async function ChampionPage({ params }: PageProps<"/champions/[apiName]">) {
  const { apiName } = await params;
  const [champion, data] = await Promise.all([getChampion(decodeURIComponent(apiName)), getTftData()]);
  if (!champion) notFound();

  const traits = champion.traits
    .map((name) => data.traits.find((t) => t.name === name))
    .filter((t) => t !== undefined);
  const { stats, ability } = champion;
  const statRows: [string, string][] = [
    ["체력", stat(stats.hp)],
    ["공격력", stat(stats.damage)],
    ["방어력", stat(stats.armor)],
    ["마법 저항력", stat(stats.magicResist)],
    ["공격 속도", stat(stats.attackSpeed, 2)],
    ["사거리", stats.range === null ? "-" : `${stat(stats.range)}칸`],
  ];

  return (
    <div className="flex flex-col gap-4">
      <Link href="/champions" className="w-fit text-[12px] font-medium text-fg-2 hover:text-fg">
        ← 챔피언 사전
      </Link>

      <header className="flex items-center gap-4">
        <GameIcon
          src={champion.icon}
          alt={champion.name}
          className={`size-20 shrink-0 rounded-[4px] border-[1.5px] ${costBorder(champion.cost)}`}
        />
        <div>
          <h1 className="text-[20px] font-bold tracking-[-0.02em]">{champion.name}</h1>
          <p className={`tabular font-medium ${costText(champion.cost)}`}>{champion.cost}코스트</p>
          <p className="text-fg-2">{champion.traits.join(" · ")}</p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <section className="rounded-[8px] border border-line bg-surface p-4">
          <div className="flex items-center gap-3">
            <GameIcon src={ability.icon} alt={ability.name} className="size-9 rounded-[4px] border border-line-strong" />
            <div>
              <h2 className="text-[16px] font-semibold tracking-[-0.01em]">{ability.name || "스킬"}</h2>
              <p className="tabular text-[12px] font-medium text-fg-2">
                마나 {stat(stats.initialMana)} / {stat(stats.mana)}
              </p>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line">{ability.desc || "스킬 설명이 없어요."}</p>
          {ability.values.length > 0 && (
            <details className="mt-3 text-[12px]">
              <summary className="cursor-pointer font-medium text-fg-2 hover:text-fg">스킬 수치 더 보기 (1성 / 2성 / 3성)</summary>
              <table className="tabular mt-2 w-full border-collapse">
                <tbody>
                  {ability.values.map((v) => (
                    <tr key={v.name} className="border-t border-line">
                      <td className="py-1 pr-2 text-fg-3">{v.name}</td>
                      <td className="py-1 text-right">{v.values.map((n) => Math.round(n * 100) / 100).join(" / ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
        </section>

        <section className="rounded-[8px] border border-line bg-surface p-4">
          <h2 className="text-[16px] font-semibold tracking-[-0.01em]">기본 스탯</h2>
          <dl className="tabular mt-2">
            {statRows.map(([label, value]) => (
              <div key={label} className="flex justify-between border-t border-line py-1.5 first:border-t-0">
                <dt className="text-fg-2">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="flex flex-col gap-2">
        <h2 className="text-[16px] font-semibold tracking-[-0.01em]">특성</h2>
        {traits.map((t) => (
          <article key={t.apiName} className="rounded-[8px] border border-line bg-surface p-4">
            <div className="flex items-center gap-2">
              <GameIcon src={t.icon} alt={t.name} className="size-6 rounded-[4px] bg-elevated p-0.5" />
              <h3 className="text-[15px] font-semibold">{t.name}</h3>
            </div>
            {t.desc && <p className="mt-2 whitespace-pre-line text-fg-2">{t.desc}</p>}
            {t.tiers.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1">
                {t.tiers.map((tier) => (
                  <li key={tier.minUnits} className="flex gap-2">
                    <span className="tabular inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-[4px] border border-line-strong px-1 text-[12px] font-medium">
                      {tier.minUnits}
                    </span>
                    <span className="whitespace-pre-line">{tier.text.replace(/^\(\d+\)\s*/, "") || `${tier.minUnits}명 이상`}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
