/**
 * 상단 메뉴 목록. 새 페이지(티어덱, 증강체 등)를 만들면 여기에 한 줄 추가하고 ready를 true로 바꾼다.
 */
export type NavItem = { href: string; label: string; ready: boolean };

export const NAV_ITEMS: NavItem[] = [
  { href: "/items", label: "아이템 조합표", ready: true },
  { href: "/champions", label: "챔피언 사전", ready: true },
  { href: "/decks", label: "티어덱", ready: false },
  // { href: "/augments", label: "증강체", ready: false },
];
