import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";

const DESCRIPTIONS: Record<string, string> = {
  "/items": "재료 두 개를 합치면 무엇이 되는지 한눈에 봐요.",
  "/champions": "이번 시즌 챔피언의 코스트, 특성, 스킬을 찾아봐요.",
  "/decks": "추천 덱을 티어별로 정리할 예정이에요.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-[20px] font-bold tracking-[-0.02em]">Metty</h1>
      <ul className="grid gap-2 sm:grid-cols-3">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            {item.ready ? (
              <Link
                href={item.href}
                className="block h-full rounded-[8px] border border-line bg-surface p-4 hover:border-line-strong hover:bg-elevated"
              >
                <span className="text-[15px] font-semibold">{item.label}</span>
                <p className="mt-1 text-fg-2">{DESCRIPTIONS[item.href]}</p>
              </Link>
            ) : (
              <div className="h-full rounded-[8px] border border-line p-4 text-fg-3">
                <span className="text-[15px] font-semibold">{item.label}</span>
                <span className="ml-2 rounded-[4px] border border-line px-1 text-[11px]">준비 중</span>
                <p className="mt-1">{DESCRIPTIONS[item.href]}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
