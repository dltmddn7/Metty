/**
 * 코스트별 색 (globals.css의 --color-cost-N).
 * Tailwind는 클래스 이름을 글자 그대로 찾아야 해서, 문자열을 조립하지 않고 전부 적어 둔다.
 */
const BORDER: Record<number, string> = {
  1: "border-cost-1",
  2: "border-cost-2",
  3: "border-cost-3",
  4: "border-cost-4",
  5: "border-cost-5",
};

const TEXT: Record<number, string> = {
  1: "text-cost-1",
  2: "text-cost-2",
  3: "text-cost-3",
  4: "text-cost-4",
  5: "text-cost-5",
};

export const costBorder = (cost: number) => BORDER[cost] ?? "border-line-strong";
export const costText = (cost: number) => TEXT[cost] ?? "text-fg-2";
