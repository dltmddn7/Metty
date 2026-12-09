"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto">
      {NAV_ITEMS.map((item) => {
        if (!item.ready) {
          return (
            <span
              key={item.href}
              className="flex min-h-9 shrink-0 cursor-default items-center gap-1 rounded-[6px] px-3 text-fg-3"
            >
              {item.label}
              <span className="rounded-[4px] border border-line px-1 text-[11px]">준비 중</span>
            </span>
          );
        }
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex min-h-9 shrink-0 items-center rounded-[6px] px-3 font-medium ${
              active ? "bg-elevated text-fg" : "text-fg-2 hover:bg-elevated hover:text-fg"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
