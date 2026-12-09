// 실행: npm run export:html-items  (어플용 폴더에서)
// HTML 사이트(Metty 폴더)의 아이템 조합표가 쓰는 data/items.json 과 data/items.js 를 만든다.
// 원본 게임 데이터(약 25MB)에서 조합표에 필요한 것만 골라 작은 파일로 저장한다.
// 새 시즌·패치가 나오면 이 명령을 다시 실행하면 된다.
import { writeFile, mkdir, readFile } from "node:fs/promises";
import {
  DATA_URL,
  META_URL,
  parseGameVersion,
  parseTftData,
  recipeKey,
  toItem,
  type RawTftJson,
} from "../src/lib/tft-data.ts";

const OUT_DIR = new URL("../../data/", import.meta.url);

console.log(`데이터 받는 중... ${DATA_URL}`);
const res = await fetch(DATA_URL);
if (!res.ok) throw new Error(`받기 실패: ${res.status}`);
const raw = (await res.json()) as RawTftJson;
const meta = await fetch(META_URL).then((r) => r.json()).catch(() => null);

const preferred = Number(process.env.TFT_SET_NUMBER);
const data = parseTftData(raw, {
  preferredSetNumber: Number.isFinite(preferred) && preferred > 0 ? preferred : undefined,
  gameVersion: parseGameVersion(meta?.version),
  updatedAt: res.headers.get("last-modified") ?? new Date().toUTCString(),
});

// 아이템 기본 능력치. 설명 글에는 빠져 있고 effects 숫자에만 들어 있어서 따로 만든다.
// [effects 이름, 화면 이름, 숫자를 바꾸는 방법]
const STAT_LABELS: [string, string, (v: number) => string][] = [
  ["AD", "공격력", (v) => `+${Math.round(v * 100)}%`],
  ["AP", "주문력", (v) => `+${Math.round(v)}`],
  ["AS", "공격 속도", (v) => `+${Math.round(v)}%`],
  ["Armor", "방어력", (v) => `+${Math.round(v)}`],
  ["MagicResist", "마법 저항력", (v) => `+${Math.round(v)}`],
  ["Health", "체력", (v) => `+${Math.round(v)}`],
  ["CritChance", "치명타 확률", (v) => `+${Math.round(v)}%`],
  ["ManaRegen", "마나 회복", (v) => `+${Math.round(v)}`],
  ["BonusDamage", "피해량", (v) => `+${Math.round(v * 100)}%`],
];
const rawById = new Map(raw.items.map((i) => [i.apiName, i]));

function statsOf(apiName: string): string[] {
  const effects = rawById.get(apiName)?.effects ?? {};
  const out: string[] = [];
  for (const [key, label, fmt] of STAT_LABELS) {
    const v = effects[key];
    if (typeof v === "number" && v !== 0) out.push(`${label} ${fmt(v)}`);
  }
  return out;
}

// {{TFT_Keyword_…}} 처럼 화면에 보이면 안 되는 글자를 지우고 빈 줄을 정리한다.
const tidy = (text: string) =>
  text.replace(/\{\{[^}]*\}\}/g, "").replace(/\n{3,}/g, "\n\n").trim();

const pick = (i: { apiName: string; name: string; icon: string | null; desc: string }) => ({
  id: i.apiName,
  name: i.name,
  icon: i.icon,
  desc: tidy(i.desc),
  stats: statsOf(i.apiName),
});

const out = {
  setNumber: data.setNumber,
  gameVersion: data.gameVersion,
  updatedAt: data.updatedAt,
  components: data.components.map(pick),
  items: data.completedItems.map((i) => ({ ...pick(i), from: i.composition })),
  recipes: data.recipes,
  // 탭으로 보여줄 종류별 목록 (상징 · 유물 · 찬란한)
  catalog: {
    emblem: catalogOf("emblem"),
    artifact: catalogOf("artifact"),
    // 찬란한 아이템은 일반 완성 아이템의 강화판만 보여준다 (즈롯 차원문처럼 옛 시즌 것 제외)
    radiant: catalogOf("radiant").filter((i) => i.name.startsWith("찬란한 ")),
  },
};

function catalogOf(category: string) {
  return data.catalogItems
    .filter((i) => i.category === category)
    .map((i) => ({ ...pick(i), from: i.composition }))
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
}

// ---------- 새 시즌 손글씨 데이터 덮어쓰기 ----------
// 게임 데이터에 아직 새 시즌이 없을 때, data/season-19.json 처럼 손으로 적은 상징 목록으로
// 조합표의 상징 칸을 바꾼다. 게임 데이터가 그 시즌을 따라잡으면 자동으로 쓰지 않는다.
type SeasonOverride = {
  setNumber: number;
  gameVersion: string;
  emblems: { slug: string; name: string; from: [string, string] | null; desc: string }[];
  /** 이 시즌에 나오는 유물의 게임 데이터 이름(apiName). 이름·그림·설명은 게임 데이터에서 가져온다. */
  artifacts?: string[];
};
type OutItem = ReturnType<typeof pick> & { from: [string, string] | null };
let note: string | null = null;

const overrideUrl = new URL("season-19.json", OUT_DIR);
const override = (await readFile(overrideUrl, "utf8")
  .then((t) => JSON.parse(t) as SeasonOverride)
  .catch(() => null));

if (override && override.setNumber > out.setNumber) {
  const oldEmblemIds = new Set(
    out.items.filter((i) => /Emblem/i.test(i.id)).map((i) => i.id),
  );
  const emblems: OutItem[] = override.emblems.map((e) => ({
    id: `S${override.setNumber}_Emblem_${e.slug}`,
    name: e.name,
    icon: `image/items/emblems-${override.setNumber}/${e.slug}.png`,
    desc: e.desc,
    stats: [],
    from: e.from,
  }));

  // 옛 상징을 조합표에서 빼고 새 상징을 넣는다 (전략가 아이템 같은 나머지는 그대로)
  for (const [key, id] of Object.entries(out.recipes)) if (oldEmblemIds.has(id)) delete out.recipes[key];
  for (const e of emblems) {
    if (!e.from) continue;
    const key = recipeKey(e.from[0], e.from[1]);
    if (out.recipes[key]) throw new Error(`${e.name}: ${key} 칸에 이미 다른 아이템이 있어요`);
    out.recipes[key] = e.id;
  }
  out.items = [...out.items.filter((i) => !oldEmblemIds.has(i.id)), ...emblems];
  out.catalog.emblem = [...emblems].sort((a, b) => a.name.localeCompare(b.name, "ko"));

  // 유물: 손으로 정한 목록만 보여준다 (예전 시즌 유물도 게임 데이터에서 찾아 쓴다)
  if (override.artifacts) {
    out.catalog.artifact = override.artifacts
      .map((id) => {
        const raw = rawById.get(id);
        if (!raw) throw new Error(`유물 ${id} 을(를) 게임 데이터에서 못 찾았어요`);
        const item = toItem(raw);
        return { ...pick(item), from: null };
      })
      .sort((a, b) => a.name.localeCompare(b.name, "ko"));
    console.log(`손글씨 데이터 적용: ${override.setNumber}시즌 유물 ${out.catalog.artifact.length}개`);
  }

  note =
    `상징·유물 목록은 ${override.setNumber}시즌 기준(손으로 정리)이고, 아이템 설명 수치와 찬란한 아이템은 ` +
    `게임 데이터의 이전 시즌(${out.setNumber}시즌) 기준이라 조금 다를 수 있어요.`;
  out.setNumber = override.setNumber;
  out.gameVersion = override.gameVersion;
  console.log(`손글씨 데이터 적용: ${override.setNumber}시즌 상징 ${emblems.length}개`);
}
const result = { ...out, note };

await mkdir(OUT_DIR, { recursive: true });
const json = JSON.stringify(result, null, 1);
await writeFile(new URL("items.json", OUT_DIR), json + "\n", "utf8");
// 같은 내용을 .js 로도 저장한다. index.html 을 더블클릭으로 열면(file://) 브라우저가
// JSON 파일 읽기를 막기 때문에, <script> 태그로 불러올 수 있는 형태가 필요하다.
await writeFile(
  new URL("items.js", OUT_DIR),
  "// 자동 생성 파일 — 직접 고치지 말고 어플용 폴더에서 npm run export:html-items 를 실행하세요.\n" +
    "window.METTY_ITEMS = " + json + ";\n",
  "utf8",
);
console.log(
  `저장 완료: data/items.json, items.js — ${out.setNumber}시즌, 패치 ${out.gameVersion}, ` +
    `재료 ${out.components.length}개, 완성 아이템 ${out.items.length}개, 조합 ${Object.keys(out.recipes).length}칸, ` +
    `상징 ${out.catalog.emblem.length}개, 유물 ${out.catalog.artifact.length}개, 찬란한 ${out.catalog.radiant.length}개`,
);
