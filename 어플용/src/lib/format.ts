/** 통계 숫자 표시. 값이 없으면 "—" */
export const EMPTY = "—";

export function fmtPlacement(v: number | null | undefined): string {
  return typeof v === "number" ? v.toFixed(2) : EMPTY;
}

/** 0~1 비율 → "52.3%" */
export function fmtRate(v: number | null | undefined): string {
  return typeof v === "number" ? `${(v * 100).toFixed(1)}%` : EMPTY;
}

export function fmtCount(v: number | null | undefined): string {
  return typeof v === "number" ? v.toLocaleString("ko-KR") : EMPTY;
}
