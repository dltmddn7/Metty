// 19시즌 추천 덱 (직접 정리하는 파일)
// ※ 지금 들어 있는 덱은 화면을 보여주려고 넣은 "예시"예요. 직접 정한 덱으로 바꿔 주세요.
//    다른 공략 사이트의 티어표를 그대로 옮기지 않아요 (CLAUDE.md 콘텐츠 원칙).
//
// 덱 하나에 들어가는 것
//   id         주소에 쓰는 이름 (영어·숫자·- 만)
//   name       덱 이름
//   tier       "S" | "A" | "B" | "C"
//   course     어느 쪽 추천 덱에 나올지: "beginner"(초보자) / "mate"(메이트 공략). 둘 다 넣어도 돼요.
//   difficulty "쉬움" | "보통" | "어려움"
//   style      운영 방식 한 줄 (예: "6레벨 리롤 · 50골드 유지")
//   carry      덱 대표 챔피언 id (목록에서 육각형으로 보여줘요)
//   summary    초보자용 한두 문장 설명
//   steps      레벨별 진행 순서
//   units      보드에 놓는 챔피언: { id, cell, star, items }
//              cell = 칸 번호 0~27 (위 줄 왼쪽이 0, 한 줄에 7칸 → 둘째 줄은 7~13 ...). 위 두 줄이 앞줄이에요.
//              star = 목표 별 (2 또는 3), items = 아이템 id (data/items.js 의 id)
//   levels     레벨별로 보드에 둘 챔피언: [{ level: 4, units: ["챔피언 id", ...] }, ...]
//   levelUp    몇 라운드에 레벨을 올릴지: [{ level: 5, round: "2-5" }, ...]  ("2-5" = 2단계 5라운드)
//   itemPriority  먼저 만들 아이템 순서 (data/items.js 의 완성 아이템 id). 재료는 화면에서 자동으로 보여줘요.
//   buildup    초반 빌드업 배치: { image, title, note, units: [{ id, cell, star }] }  → 완성 배치와 나란히 보여줘요
//              image 를 넣으면 보드 대신 그 이미지를 그대로 보여줘요 (Metty 폴더 기준 경로)
//   final      완성 배치: { image, title, note }  (완성 배치 챔피언은 units 를 써요)
//   example    true 면 "예시" 표시
window.METTY_DECKS = {
  setNumber: 19,
  patch: "19.1",
  decks: [
    // ===== 초보자 추천 덱 (새로 만드는 중 · 2026-12-14) =====
    // 예전 초보자 덱 6개는 git 기록 v1.12 에 남아 있어요.

    // ===== 아래는 화면을 보여주려고 넣은 예시 덱 (메이트 추천 덱) =====
    {
      id: "kda-ahri",
      name: "K/DA 아리",
      tier: "S",
      course: ["mate"],
      difficulty: "쉬움",
      style: "8레벨 리롤 (4코스트)",
      carry: "ahri",
      summary: "K/DA 챔피언을 모으다가 8레벨에서 아리를 2성으로 만들어요. 아리에게 마법 아이템을 몰아주세요.",
      steps: [
        "2~4단계: K/DA 1·2코스트(릴리아, 니코, 그라가스)로 버텨요.",
        "4단계: 8레벨을 찍고 골드를 써서 아리·레오나를 찾아요.",
        "아리 2성이 되면 남은 자리를 K/DA로 채워요."
      ],
      units: [
        { id: "leona", cell: 2, star: 2, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_DragonsClaw"] },
        { id: "gragas", cell: 3, star: 2, items: [] },
        { id: "lillia", cell: 4, star: 2, items: [] },
        { id: "evelynn", cell: 9, star: 2, items: [] },
        { id: "kaisa", cell: 22, star: 2, items: [] },
        { id: "neeko", cell: 24, star: 2, items: [] },
        { id: "lulu", cell: 26, star: 2, items: [] },
        { id: "ahri", cell: 27, star: 2, items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap"] }
      ],
      levels: [
        { level: 4, units: ["lillia", "neeko", "gragas", "kennen"] },
        { level: 5, units: ["lillia", "neeko", "gragas", "kennen", "lulu"] },
        { level: 6, units: ["lillia", "neeko", "gragas", "lulu", "evelynn", "kaisa"] },
        { level: 7, units: ["lillia", "neeko", "gragas", "lulu", "evelynn", "kaisa", "leona"] },
        { level: 8, units: ["leona", "gragas", "lillia", "evelynn", "kaisa", "neeko", "lulu", "ahri"] }
      ],
      levelUp: [
        { level: 4, round: "2-1" }, { level: 5, round: "2-5" }, { level: 6, round: "3-2" },
        { level: 7, round: "3-5" }, { level: 8, round: "4-2" }, { level: 9, round: "5-1" }
      ],
      itemPriority: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_GargoyleStoneplate", "TFT_Item_RabadonsDeathcap", "TFT_Item_WarmogsArmor", "TFT_Item_DragonsClaw"],
      example: true
    },
    {
      id: "pentakill-karthus",
      name: "펜타킬 카서스",
      tier: "A",
      course: ["mate"],
      difficulty: "쉬움",
      style: "6레벨 리롤 · 50골드 유지",
      carry: "karthus",
      summary: "2코스트 카서스를 3성으로 만드는 리롤 덱이에요. 6레벨에서 50골드를 남기고 남는 골드로 리롤하세요.",
      steps: [
        "3단계 초반: 6레벨을 찍어요.",
        "50골드를 넘는 골드만 써서 카서스를 3성까지 모아요.",
        "카서스 3성이 되면 레벨을 올리고 펜타킬을 더 넣어요."
      ],
      units: [
        { id: "galio", cell: 2, star: 2, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"] },
        { id: "olaf", cell: 3, star: 2, items: [] },
        { id: "gnar", cell: 4, star: 2, items: [] },
        { id: "viego", cell: 10, star: 2, items: [] },
        { id: "swain", cell: 23, star: 2, items: [] },
        { id: "karthus", cell: 25, star: 3, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_RabadonsDeathcap"] }
      ],
      levels: [
        { level: 4, units: ["gnar", "olaf", "karthus", "taric"] },
        { level: 5, units: ["gnar", "olaf", "karthus", "taric", "annie"] },
        { level: 6, units: ["gnar", "olaf", "karthus", "galio", "viego", "swain"] },
        { level: 7, units: ["gnar", "olaf", "karthus", "galio", "viego", "swain", "yorick"] }
      ],
      levelUp: [
        { level: 4, round: "2-1" }, { level: 5, round: "2-5" }, { level: 6, round: "3-1" },
        { level: 7, round: "4-1" }, { level: 8, round: "4-5" }
      ],
      itemPriority: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_GargoyleStoneplate", "TFT_Item_RabadonsDeathcap", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"],
      example: true
    },
    {
      id: "beachpop-graves",
      name: "비치 팝 그레이브즈",
      tier: "B",
      course: ["mate"],
      difficulty: "보통",
      style: "8레벨 리롤 (4코스트)",
      carry: "graves",
      summary: "비치 팝을 켜고 그레이브즈에게 공격 아이템을 몰아줘요. 앞줄은 자크가 버텨요.",
      steps: [
        "2~3단계: 연승이나 연패를 이어서 골드를 모아요.",
        "4단계: 8레벨에서 그레이브즈·자크를 2성으로 만들어요.",
        "9레벨에서 탈리야를 넣어 마무리해요."
      ],
      units: [
        { id: "zac", cell: 2, star: 2, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_DragonsClaw"] },
        { id: "renekton", cell: 3, star: 2, items: [] },
        { id: "taric", cell: 4, star: 2, items: [] },
        { id: "syndra", cell: 22, star: 2, items: [] },
        { id: "zoe", cell: 23, star: 2, items: [] },
        { id: "ashe", cell: 25, star: 2, items: [] },
        { id: "taliyah", cell: 26, star: 1, items: [] },
        { id: "graves", cell: 27, star: 2, items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_LastWhisper"] }
      ],
      levels: [
        { level: 4, units: ["taric", "zoe", "renekton", "ashe"] },
        { level: 5, units: ["taric", "zoe", "renekton", "ashe", "jax"] },
        { level: 6, units: ["taric", "zoe", "renekton", "ashe", "syndra", "galio"] },
        { level: 7, units: ["taric", "zoe", "renekton", "ashe", "syndra", "zac", "graves"] },
        { level: 8, units: ["zac", "renekton", "taric", "syndra", "zoe", "ashe", "graves", "galio"] }
      ],
      levelUp: [
        { level: 4, round: "2-1" }, { level: 5, round: "2-5" }, { level: 6, round: "3-2" },
        { level: 7, round: "3-5" }, { level: 8, round: "4-2" }, { level: 9, round: "5-1" }
      ],
      itemPriority: ["TFT_Item_InfinityEdge", "TFT_Item_GargoyleStoneplate", "TFT_Item_Bloodthirster", "TFT_Item_WarmogsArmor", "TFT_Item_LastWhisper", "TFT_Item_DragonsClaw"],
      example: true
    },
    {
      id: "ionic-jinx",
      name: "Ionic Spark 징크스",
      tier: "C",
      course: ["mate"],
      difficulty: "어려움",
      style: "8레벨 리롤 (4코스트)",
      carry: "jinx",
      summary: "Ionic Spark로 상대 마법 저항력을 깎고, 징크스가 뒤에서 공격해요.",
      steps: [
        "2~3단계: 엘리스·럭스·애니로 Ionic Spark를 켜요.",
        "4단계: 8레벨에서 징크스·쉬바나를 찾아요.",
        "징크스 해금 조건을 먼저 확인하세요 (해금 챔피언)."
      ],
      units: [
        { id: "shyvana", cell: 2, star: 2, items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"] },
        { id: "elise", cell: 3, star: 2, items: [] },
        { id: "tibbers", cell: 4, star: 2, items: [] },
        { id: "briar", cell: 10, star: 2, items: [] },
        { id: "lux", cell: 22, star: 2, items: [] },
        { id: "annie", cell: 23, star: 2, items: [] },
        { id: "aurora", cell: 25, star: 2, items: [] },
        { id: "jinx", cell: 27, star: 2, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"] }
      ],
      levels: [
        { level: 4, units: ["elise", "yunara", "lux", "annie"] },
        { level: 5, units: ["elise", "yunara", "lux", "annie", "kennen"] },
        { level: 6, units: ["elise", "yunara", "lux", "annie", "briar", "tibbers"] },
        { level: 7, units: ["elise", "lux", "annie", "briar", "tibbers", "aurora", "shyvana"] },
        { level: 8, units: ["shyvana", "elise", "tibbers", "briar", "lux", "annie", "aurora", "jinx"] }
      ],
      levelUp: [
        { level: 4, round: "2-1" }, { level: 5, round: "2-5" }, { level: 6, round: "3-2" },
        { level: 7, round: "3-5" }, { level: 8, round: "4-2" }, { level: 9, round: "5-1" }
      ],
      itemPriority: ["TFT_Item_GuinsoosRageblade", "TFT_Item_WarmogsArmor", "TFT_Item_InfinityEdge", "TFT_Item_GargoyleStoneplate", "TFT_Item_LastWhisper", "TFT_Item_Redemption"],
      example: true
    }
  ]
};
