import { ItemsTabs } from "@/components/items-tabs";

/** /items 와 /items/stats 가 함께 쓰는 틀 (상단 탭) */
export default function ItemsLayout({ children }: LayoutProps<"/items">) {
  return (
    <div className="flex flex-col gap-4">
      <ItemsTabs />
      {children}
    </div>
  );
}
