/**
 * TFT 데이터 파싱 (데이터 소스에 대한 지식은 전부 이 파일에만 둔다)
 *
 * Community Dragon의 ko_kr.json 원본을 받아서, 화면에서 쓰기 좋은 작은 모양(TftData)으로 바꾼다.
 * 데이터 소스를 바꾸고 싶으면 이 파일의 parseTftData만 새로 맞추면 된다.
 * 이 파일은 Next.js에 의존하지 않는다 (Node 테스트에서 바로 불러 쓸 수 있게).
 */

export const CDRAGON_BASE = "https://raw.communitydragon.org/latest";
export const DATA_URL = `${CDRAGON_BASE}/cdragon/tft/ko_kr.json`;
export const META_URL = `${CDRAGON_BASE}/content-metadata.json`;

/* ------------------------------------------------------------------ */
/* 원본(raw) 모양 — 실제 JSON을 받아 확인한 필드만 적었다              */
/* ------------------------------------------------------------------ */

type RawNumberMap = Record<string, number | string | null | undefined>;

export type RawItem = {
  apiName: string;
  name: string;
  desc?: string | null;
  icon?: string | null;
  composition?: string[] | null;
  effects?: RawNumberMap | null;
};

export type RawAbility = {
  name?: string | null;
  desc?: string | null;
  icon?: string | null;
  variables?: { name: string; value: (number | null)[] | null }[] | null;
};

export type RawChampion = {
  apiName: string;
  name: string;
  cost: number;
  icon?: string | null;
  squareIcon?: string | null;
  tileIcon?: string | null;
  traits?: string[] | null;
  ability?: RawAbility | null;
  stats?: Record<string, number | null> | null;
};

export type RawTraitEffect = {
  minUnits: number;
  maxUnits: number;
  style: number;
  variables?: RawNumberMap | null;
};

export type RawTrait = {
  apiName: string;
  name: string;
  desc?: string | null;
  icon?: string | null;
  effects?: RawTraitEffect[] | null;
};

export type RawSet = {
  number: number;
  mutator: string;
  name: string;
  champions?: RawChampion[] | null;
  traits?: RawTrait[] | null;
  items?: string[] | null;
};

export type RawTftJson = {
  items: RawItem[];
  setData: RawSet[];
};

/* ------------------------------------------------------------------ */
/* 화면에서 쓰는 모양                                                  */
/* ------------------------------------------------------------------ */

export type Item = {
  apiName: string;
  name: string;
  desc: string;
  icon: string | null;
  /** 완성 아이템이면 재료 2개의 apiName, 기본 재료면 null */
  composition: [string, string] | null;
};

/**
 * 아이템 분류. 원본의 tags는 해시값({7ea41d13} 등)이라 읽을 수 없어서 apiName 규칙으로 나눈다.
 * (2026-12 세트 17 기준 확인: 완성 39 · 상징 19 · 유물 41 · 찬란한 37 · 지원 2)
 */
export type ItemCategory = "completed" | "emblem" | "artifact" | "radiant" | "support";

export const ITEM_CATEGORIES: { id: ItemCategory; label: string }[] = [
  { id: "completed", label: "완성 아이템" },
  { id: "emblem", label: "상징" },
  { id: "artifact", label: "유물" },
  { id: "radiant", label: "찬란한 아이템" },
  { id: "support", label: "지원 아이템" },
];

export type CatalogItem = Item & { category: ItemCategory };

export type TraitTier = {
  minUnits: number;
  maxUnits: number | null;
  /** 게임 내 배지 단계 (1 브론즈 ~ 5 이상: 프리즘 등) */
  style: number;
  text: string;
};

export type Trait = {
  apiName: string;
  name: string;
  icon: string | null;
  desc: string;
  tiers: TraitTier[];
};

export type ChampionStats = {
  hp: number | null;
  damage: number | null;
  armor: number | null;
  magicResist: number | null;
  attackSpeed: number | null;
  range: number | null;
  mana: number | null;
  initialMana: number | null;
};

export type AbilityValue = { name: string; values: number[] };

export type Champion = {
  apiName: string;
  name: string;
  cost: number;
  icon: string | null;
  /** 특성 이름 (한국어) */
  traits: string[];
  ability: {
    name: string;
    icon: string | null;
    desc: string;
    /** 1성/2성/3성 수치 */
    values: AbilityValue[];
  };
  stats: ChampionStats;
};

export type TftData = {
  setNumber: number;
  setName: string;
  mutator: string;
  /** 게임 클라이언트 버전 (예: "16.24"), 모르면 null */
  gameVersion: string | null;
  /** 데이터 갱신 시각 (ISO 문자열) */
  updatedAt: string;
  /** 기본 재료 (조합표의 가로·세로 축) */
  components: Item[];
  /** 기본 재료 2개로 만드는 완성 아이템 */
  completedItems: Item[];
  /** recipeKey(재료A, 재료B) → 완성 아이템 apiName */
  recipes: Record<string, string>;
  /** 통계표에 쓰는 아이템 전체 (완성·상징·유물·찬란한·지원), 분류 순서 → 이름순 */
  catalogItems: CatalogItem[];
  champions: Champion[];
  traits: Trait[];
};

/* ------------------------------------------------------------------ */
/* 작은 도우미                                                         */
/* ------------------------------------------------------------------ */

/** icon 경로 → 실제 이미지 주소. "ASSETS/.../x.tex" → ".../game/assets/.../x.png" */
export function iconUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const path = raw.toLowerCase().replace(/\.(tex|dds)$/, ".png");
  return `${CDRAGON_BASE}/game/${path}`;
}

/** 재료 순서와 상관없이 같은 키가 나오게 한다 */
export function recipeKey(a: string, b: string): string {
  return [a, b].sort().join("+");
}

/** content-metadata.json의 "16.24.8451217+branch..." → "16.24" */
export function parseGameVersion(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const m = raw.match(/^(\d+)\.(\d+)/);
  return m ? `${m[1]}.${m[2]}` : null;
}

function formatNumber(v: number): string {
  const rounded = Math.round(v * 100) / 100;
  return String(rounded);
}

type Lookup = (name: string) => number | number[] | undefined;

/** 이름을 대소문자 구분 없이 찾는 lookup을 만든다. 숫자가 아닌 값은 무시한다. */
function makeLookup(...maps: (RawNumberMap | null | undefined)[]): Lookup {
  const table = new Map<string, number>();
  for (const map of maps) {
    if (!map) continue;
    for (const [k, v] of Object.entries(map)) {
      if (typeof v === "number" && Number.isFinite(v)) table.set(k.toLowerCase(), v);
    }
  }
  return (name) => table.get(name.toLowerCase());
}

/**
 * 설명 안의 @변수@, @변수*100@ 자리표시자를 값으로 채운다.
 * 값을 모르면 자리표시자를 지운다 (바로 뒤의 % 기호도 같이).
 * 지운 자리 바로 뒤에 "의"가 오면 문장이 깨지지 않게 "일정량"으로 바꾼다 ("일정량의 물리 피해").
 */
export function fillPlaceholders(text: string, lookup: Lookup): string {
  return text.replace(/@([^@*]+)(?:\*([\d.]+))?@(%?)(?=((?:<[^>]*>|\([^)]*\))*\s*의)?)/g, (_m, name: string, mult: string | undefined, pct: string, before의: string | undefined) => {
    const value = lookup(name.trim());
    if (value === undefined) return before의 ? "일정량" : "";
    const factor = mult ? Number(mult) : 1;
    const shown = Array.isArray(value)
      ? value.map((v) => formatNumber(v * factor)).join("/")
      : formatNumber(value * factor);
    return shown + pct;
  });
}

/** 게임용 태그(<TFTBonus>, <br> 등)와 아이콘 표시(%i:scaleAD%)를 정리해 평범한 글로 만든다 */
export function cleanText(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/%i:[^%]*%/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ +([.,)])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim();
}

/* ------------------------------------------------------------------ */
/* 세트 고르기                                                         */
/* ------------------------------------------------------------------ */

/** 상점에 실제로 나오는 챔피언인지: 코스트 1~5, 특성 있음, 이름이 "TFT{세트번호}_"로 시작 */
export function isPlayableChampion(c: RawChampion, setNumber: number): boolean {
  return (
    c.cost >= 1 &&
    c.cost <= 5 &&
    Array.isArray(c.traits) &&
    c.traits.length > 0 &&
    c.apiName.startsWith(`TFT${setNumber}_`)
  );
}

/**
 * 가장 최신 "정규" 세트를 고른다.
 * - setData에는 터보·더블업·PvE·이벤트 모드도 섞여 있고 순서도 뒤죽박죽이다.
 * - mutator가 정확히 "TFTSet{숫자}"이고, 그 세트 번호로 시작하는 챔피언이 20명 이상인 것만 후보로 본다.
 *   (예: TFTSet18은 몬스터 기물만 있는 특별 모드라 제외된다)
 * - preferredNumber를 주면 그 번호를 우선 고른다.
 */
export function pickCurrentSet(sets: RawSet[], preferredNumber?: number): RawSet {
  const candidates = sets.filter((s) => {
    if (!/^TFTSet\d+$/.test(s.mutator)) return false;
    const playable = (s.champions ?? []).filter((c) => isPlayableChampion(c, s.number));
    return playable.length >= 20 && (s.traits ?? []).length > 0;
  });
  if (candidates.length === 0) throw new Error("정규 세트를 찾지 못했습니다. 데이터 구조가 바뀌었는지 확인하세요.");
  if (preferredNumber !== undefined) {
    const preferred = candidates.find((s) => s.number === preferredNumber);
    if (preferred) return preferred;
  }
  return [...candidates].sort((a, b) => b.number - a.number)[0];
}

/* ------------------------------------------------------------------ */
/* 아이템                                                              */
/* ------------------------------------------------------------------ */

/** 조합표에서 보기 익숙한 재료 순서. 여기에 없는 재료(새 시즌 재료 등)는 뒤에 붙는다. */
// 조합표 순서: 공격 재료 → 방어 재료 → 마법 재료 → 체력·치명타 → 특수 재료
const COMPONENT_ORDER = [
  "TFT_Item_BFSword",
  "TFT_Item_RecurveBow",
  "TFT_Item_ChainVest",
  "TFT_Item_NegatronCloak",
  "TFT_Item_NeedlesslyLargeRod",
  "TFT_Item_TearOfTheGoddess",
  "TFT_Item_GiantsBelt",
  "TFT_Item_SparringGloves",
  "TFT_Item_Spatula",
  "TFT_Item_FryingPan",
];

export function toItem(raw: RawItem): Item {
  const comp = raw.composition && raw.composition.length === 2 ? raw.composition : null;
  return {
    apiName: raw.apiName,
    name: raw.name,
    desc: cleanText(fillPlaceholders(raw.desc ?? "", makeLookup(raw.effects))),
    icon: iconUrl(raw.icon),
    composition: comp ? [comp[0], comp[1]] : null,
  };
}

/** 아이템 하나의 분류. 통계표에 넣지 않을 것(상점 제공물, 소모품 등)은 null */
export function classifyItem(raw: RawItem, componentIds: Set<string>): ItemCategory | null {
  const id = raw.apiName;
  if (/^TFT\d+_Item_\w+EmblemItem$/.test(id)) return "emblem";
  const comp = raw.composition;
  if (Array.isArray(comp) && comp.length === 2 && comp.every((c) => componentIds.has(c))) return "completed";
  if (/^TFT5_Item_\w+Radiant$/.test(id)) return "radiant";
  if (/^TFT\d*_Item_Artifact_/.test(id)) return "artifact";
  if (/^TFT\d*_Item_\w*Support\w*$/.test(id)) return "support";
  return null;
}

function parseItems(allItems: RawItem[], set: RawSet) {
  // 이 세트에서 쓰는 아이템만 (지난 시즌 상징, 특별 모드용 "오염된" 아이템 제외)
  const inSet = new Set(set.items ?? []);
  const setItems = inSet.size > 0 ? allItems.filter((i) => inSet.has(i.apiName)) : allItems;
  const byApi = new Map(setItems.map((i) => [i.apiName, i]));

  const twoPart = setItems.filter((i) => i.composition && i.composition.length === 2);
  const componentIds = new Set(twoPart.flatMap((i) => i.composition as string[]));
  const orderedIds = [
    ...COMPONENT_ORDER.filter((id) => componentIds.has(id)),
    ...[...componentIds].filter((id) => !COMPONENT_ORDER.includes(id)).sort(),
  ];
  const components = orderedIds
    .map((id) => byApi.get(id) ?? allItems.find((i) => i.apiName === id))
    .filter((i): i is RawItem => Boolean(i))
    .map(toItem);
  const componentSet = new Set(components.map((c) => c.apiName));

  const recipes: Record<string, string> = {};
  const completedItems: Item[] = [];
  const duplicates: string[] = [];
  for (const raw of twoPart) {
    const [a, b] = raw.composition as string[];
    if (!componentSet.has(a) || !componentSet.has(b)) continue;
    const key = recipeKey(a, b);
    if (recipes[key]) {
      duplicates.push(`${key}: ${recipes[key]} / ${raw.apiName}`);
      continue;
    }
    recipes[key] = raw.apiName;
    completedItems.push(toItem(raw));
  }

  const order = ITEM_CATEGORIES.map((c) => c.id);
  const collator = new Intl.Collator("ko");
  const seen = new Set<string>();
  const catalogItems: CatalogItem[] = [];
  for (const raw of setItems) {
    const category = classifyItem(raw, componentSet);
    if (!category || seen.has(raw.apiName)) continue;
    seen.add(raw.apiName);
    catalogItems.push({ ...toItem(raw), category });
  }
  catalogItems.sort(
    (a, b) => order.indexOf(a.category) - order.indexOf(b.category) || collator.compare(a.name, b.name),
  );

  return { components, completedItems, recipes, catalogItems, duplicates };
}

/* ------------------------------------------------------------------ */
/* 특성                                                                */
/* ------------------------------------------------------------------ */

function parseTrait(raw: RawTrait): Trait {
  const effects = raw.effects ?? [];
  const desc = raw.desc ?? "";

  // 단계별 줄: <row>…</row>가 단계 수만큼 있거나, <expandRow>…</expandRow> 하나를 단계마다 펼친다
  const rowTemplates = [...desc.matchAll(/<row>([\s\S]*?)<\/row>/gi)].map((m) => m[1]);
  const expand = desc.match(/<expandRow>([\s\S]*?)<\/expandRow>/i)?.[1];
  const baseText = desc
    .replace(/<row>[\s\S]*?<\/row>/gi, "")
    .replace(/<expandRow>[\s\S]*?<\/expandRow>/gi, "");

  const tiers: TraitTier[] = effects.map((e, i) => {
    const template = rowTemplates[i] ?? expand ?? "";
    const lookup = makeLookup(e.variables, { MinUnits: e.minUnits, MaxUnits: e.maxUnits });
    const text = cleanText(fillPlaceholders(template, lookup));
    return {
      minUnits: e.minUnits,
      maxUnits: e.maxUnits >= 100 ? null : e.maxUnits,
      style: e.style,
      text,
    };
  });

  const first = effects[0];
  const baseLookup = makeLookup(first?.variables, first ? { MinUnits: first.minUnits } : null);
  return {
    apiName: raw.apiName,
    name: raw.name,
    icon: iconUrl(raw.icon),
    desc: cleanText(fillPlaceholders(baseText, baseLookup)),
    tiers,
  };
}

/* ------------------------------------------------------------------ */
/* 챔피언                                                              */
/* ------------------------------------------------------------------ */

function num(v: number | null | undefined): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function parseChampion(raw: RawChampion): Champion {
  const ability = raw.ability ?? {};
  // value 배열의 1·2·3번 칸이 1성·2성·3성 수치다
  const values: AbilityValue[] = (ability.variables ?? [])
    .filter((v) => Array.isArray(v.value))
    .map((v) => ({
      name: v.name,
      values: [1, 2, 3].map((star) => Number((v.value as (number | null)[])[star] ?? 0)),
    }));
  const valueTable = new Map(values.map((v) => [v.name.toLowerCase(), v.values]));
  const lookup: Lookup = (name) => {
    const stars = valueTable.get(name.toLowerCase());
    if (!stars) return undefined;
    return stars.every((s) => s === stars[0]) ? stars[0] : stars;
  };

  const s = raw.stats ?? {};
  return {
    apiName: raw.apiName,
    name: raw.name,
    cost: raw.cost,
    icon: iconUrl(raw.tileIcon ?? raw.squareIcon ?? raw.icon),
    traits: raw.traits ?? [],
    ability: {
      name: ability.name ?? "",
      icon: iconUrl(ability.icon),
      desc: cleanText(fillPlaceholders(ability.desc ?? "", lookup)),
      values,
    },
    stats: {
      hp: num(s.hp),
      damage: num(s.damage),
      armor: num(s.armor),
      magicResist: num(s.magicResist),
      attackSpeed: num(s.attackSpeed),
      range: num(s.range),
      mana: num(s.mana),
      initialMana: num(s.initialMana),
    },
  };
}

/* ------------------------------------------------------------------ */
/* 전체                                                                */
/* ------------------------------------------------------------------ */

export type ParseOptions = {
  preferredSetNumber?: number;
  gameVersion?: string | null;
  updatedAt?: string;
};

export function parseTftData(raw: RawTftJson, options: ParseOptions = {}): TftData {
  if (!raw || !Array.isArray(raw.items) || !Array.isArray(raw.setData)) {
    throw new Error("예상한 데이터 구조(items, setData)가 아닙니다.");
  }
  const set = pickCurrentSet(raw.setData, options.preferredSetNumber);
  const { components, completedItems, recipes, catalogItems, duplicates } = parseItems(raw.items, set);
  if (duplicates.length > 0) {
    console.warn(`[tft-data] 같은 재료 조합에 아이템이 여러 개라 첫 번째만 사용: ${duplicates.join(", ")}`);
  }

  const collator = new Intl.Collator("ko");
  const champions = (set.champions ?? [])
    .filter((c) => isPlayableChampion(c, set.number))
    .map(parseChampion)
    .sort((a, b) => a.cost - b.cost || collator.compare(a.name, b.name));

  // 실제 챔피언이 가진 특성만 남긴다 (고유 특성 포함)
  const usedTraitNames = new Set(champions.flatMap((c) => c.traits));
  const traits = (set.traits ?? [])
    .filter((t) => usedTraitNames.has(t.name))
    .map(parseTrait)
    .sort((a, b) => collator.compare(a.name, b.name));

  return {
    setNumber: set.number,
    setName: set.name,
    mutator: set.mutator,
    gameVersion: options.gameVersion ?? null,
    updatedAt: options.updatedAt ?? new Date().toISOString(),
    components,
    completedItems,
    recipes,
    catalogItems,
    champions,
    traits,
  };
}

/** 콘솔 확인용 한 줄 요약 */
export function summarize(data: TftData): string {
  const recipeCount = Object.keys(data.recipes).length;
  const expected = (data.components.length * (data.components.length + 1)) / 2;
  return [
    `[tft-data] 세트 ${data.setNumber} (${data.mutator})`,
    `버전 ${data.gameVersion ?? "알 수 없음"}`,
    `재료 ${data.components.length}개`,
    `조합 ${recipeCount}/${expected}칸`,
    `통계표 아이템 ${ITEM_CATEGORIES.map((c) => `${c.label} ${data.catalogItems.filter((i) => i.category === c.id).length}`).join("/")}`,
    `챔피언 ${data.champions.length}명`,
    `특성 ${data.traits.length}개`,
  ].join(" · ");
}
