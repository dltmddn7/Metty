"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/items", label: "조합표" },
  { href: "/items/stats", label: "통계" },
];

/** 아이템 페이지 상단의 "조합표 | 통계" 탭 */
export function ItemsTabs() {
  const pathname = usePathname();
  return (
    <div role="tablist" className="flex w-fit gap-1 rounded-[8px] border border-line bg-surface p-1">
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            role="tab"
            aria-selected={active}
            className={`flex min-h-9 items-center rounded-[6px] px-4 font-medium ${
              active ? "bg-elevated text-fg" : "text-fg-2 hover:text-fg"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
