// 실행: npm test
// 실제 데이터 대신 작은 가짜 데이터로 파싱 규칙을 확인한다.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanText,
  fillPlaceholders,
  iconUrl,
  parseGameVersion,
  parseTftData,
  pickCurrentSet,
  recipeKey,
  type RawChampion,
  type RawSet,
  type RawTftJson,
} from "../src/lib/tft-data.ts";

function champ(apiName: string, cost: number, traits: string[] = ["도전자"]): RawChampion {
  return {
    apiName,
    name: apiName,
    cost,
    tileIcon: `ASSETS/Characters/${apiName}/HUD/${apiName}_Square.tex`,
    traits,
    ability: {
      name: "스킬",
      desc: "<physicalDamage>@ADDamage@(%i:scaleAD%)</physicalDamage>의 물리 피해. @TotalDamage@ 추가",
      variables: [{ name: "ADDamage", value: [0, 100, 150, 225, 0, 0, 0] }],
    },
    stats: { hp: 550, damage: 55, armor: 20, magicResist: 20, attackSpeed: 0.75, range: 4, mana: 80, initialMana: 20 },
  };
}

function regularSet(number: number, count = 25): RawSet {
  return {
    number,
    mutator: `TFTSet${number}`,
    name: `Set${number}`,
    champions: Array.from({ length: count }, (_, i) => champ(`TFT${number}_Unit${i}`, (i % 5) + 1)),
    traits: [{ apiName: "T", name: "도전자", desc: "", effects: [] }],
    items: [],
  };
}

test("iconUrl: 소문자 + .tex → .png + 주소 앞부분", () => {
  assert.equal(
    iconUrl("ASSETS/Maps/TFT/Icons/Items/Foo.TEX".replace(".TEX", ".tex")),
    "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/foo.png",
  );
  assert.equal(iconUrl(null), null);
});

test("recipeKey: 재료 순서와 상관없이 같은 키", () => {
  assert.equal(recipeKey("B", "A"), recipeKey("A", "B"));
});

test("fillPlaceholders: 값 채우기, *100, 모르는 값 지우기", () => {
  const lookup = (n: string) => ({ as: 0.15, dmg: 30 } as Record<string, number>)[n.toLowerCase()];
  assert.equal(fillPlaceholders("공속 @AS*100@% 증가", lookup), "공속 15% 증가");
  assert.equal(fillPlaceholders("피해 @Dmg@", lookup), "피해 30");
  assert.equal(fillPlaceholders("피해 @Unknown@% 증가", lookup), "피해  증가");
  assert.equal(
    cleanText(fillPlaceholders("2칸 내에 <physicalDamage>@TotalDamage@(%i:scaleAD%)</physicalDamage>의 물리 피해", lookup)),
    "2칸 내에 일정량의 물리 피해",
  );
});

test("cleanText: 태그·아이콘 표시 정리", () => {
  assert.equal(cleanText("<b>강타</b> 100(%i:scaleAD%)<br>다음 줄"), "강타 100\n다음 줄");
});

test("parseGameVersion", () => {
  assert.equal(parseGameVersion("16.24.8451217+branch.releases"), "16.24");
  assert.equal(parseGameVersion(undefined), null);
});

test("pickCurrentSet: 번호가 높아도 특별 모드·몬스터 세트는 건너뛴다", () => {
  const monsterSet: RawSet = {
    ...regularSet(18),
    champions: Array.from({ length: 30 }, (_, i) => champ(`DA_Monster${i}`, 2)),
  };
  const turbo: RawSet = { ...regularSet(17), mutator: "TFTSet17_TURBO", number: 99 };
  const picked = pickCurrentSet([regularSet(16), monsterSet, turbo, regularSet(17)]);
  assert.equal(picked.mutator, "TFTSet17");
  assert.equal(pickCurrentSet([regularSet(16), regularSet(17)], 16).number, 16);
});

test("parseTftData: 세트 아이템만 쓰고, 조합표·챔피언·특성을 만든다", () => {
  const set = regularSet(17);
  set.champions!.push(champ("TFT17_Summon", 11), champ("TFT_TrainingDummy", 1, []));
  set.traits = [
    {
      apiName: "TFT17_ASTrait",
      name: "도전자",
      desc: "공속 @TeamwideAS*100@%<br><row>(@MinUnits@) @AS*100@%</row><row>(@MinUnits@) @AS*100@%</row>",
      effects: [
        { minUnits: 2, maxUnits: 3, style: 1, variables: { TeamwideAS: 0.1, AS: 0.15 } },
        { minUnits: 4, maxUnits: 25000, style: 3, variables: { TeamwideAS: 0.1, AS: 0.3 } },
      ],
    },
  ];
  set.items = ["Sword", "Bow", "SwordBow", "SwordSword"];

  const raw: RawTftJson = {
    setData: [set],
    items: [
      { apiName: "Sword", name: "대검", icon: "a.tex" },
      { apiName: "Bow", name: "곡궁", icon: "b.tex" },
      { apiName: "SwordBow", name: "칼활", desc: "공속 @AS@%", effects: { AS: 10 }, composition: ["Sword", "Bow"] },
      { apiName: "SwordSword", name: "칼칼", composition: ["Sword", "Sword"] },
      // 세트 목록에 없는 같은 조합 (지난 시즌/특별 모드) → 무시되어야 한다
      { apiName: "OldSwordBow", name: "옛날 칼활", composition: ["Bow", "Sword"] },
    ],
  };

  const data = parseTftData(raw, { gameVersion: "16.24", updatedAt: "2026-12-09T00:00:00.000Z" });

  assert.equal(data.setNumber, 17);
  assert.deepEqual(data.components.map((c) => c.apiName), ["Bow", "Sword"]);
  assert.equal(data.recipes[recipeKey("Sword", "Bow")], "SwordBow");
  assert.equal(data.recipes[recipeKey("Sword", "Sword")], "SwordSword");
  assert.equal(data.completedItems.length, 2);
  assert.equal(data.completedItems.find((i) => i.apiName === "SwordBow")!.desc, "공속 10%");

  // 소환물(코스트 11)과 특성 없는 더미는 빠진다
  assert.equal(data.champions.length, 25);
  assert.ok(!data.champions.some((c) => c.apiName === "TFT17_Summon" || c.apiName === "TFT_TrainingDummy"));

  const c = data.champions[0];
  assert.equal(c.ability.desc, "100/150/225의 물리 피해. 추가");
  assert.deepEqual(c.ability.values[0], { name: "ADDamage", values: [100, 150, 225] });
  assert.equal(c.stats.hp, 550);

  const trait = data.traits[0];
  assert.equal(trait.desc, "공속 10%");
  assert.deepEqual(
    trait.tiers.map((t) => [t.minUnits, t.maxUnits, t.text]),
    [
      [2, 3, "(2) 15%"],
      [4, null, "(4) 30%"],
    ],
  );
});

test("parseTftData: 구조가 다르면 알기 쉬운 오류", () => {
  assert.throws(() => parseTftData({} as RawTftJson), /items, setData/);
});
