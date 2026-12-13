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
    // ===== 초보자 추천 덱 (초보자덱 폴더 이미지 기준, 2026-12-13) =====
    // 칸·별·챔피언·아이템은 이미지를 보고 옮겼어요. 아이템 중 "확실하지 않음" 표시는 이미지가 흐려 짐작한 것이에요.
    // tier(티어)는 아직 정하지 않아 모두 "A"로 두었어요. 정해지면 바꿔 주세요.
    {
      id: "kda-reroll",
      name: "K/DA 리롤",
      tier: "A",
      course: ["beginner"],
      difficulty: "쉬움",
      style: "1·2코스트 리롤 · K/DA",
      carry: "neeko",
      summary: "니코·릴리아·그라가스로 K/DA를 열고, 니코·세라핀·릴리아·그라가스를 3성으로 만드는 리롤 덱이에요.",
      steps: [
        "초반: 니코·릴리아·그라가스에 케넨을 더해 K/DA·경호대를 켜요.",
        "리롤로 니코·세라핀·릴리아·그라가스를 3성까지 모아요.",
        "남는 자리는 에코·레오나·이블린·카이사로 채워요."
      ],
      buildup: {
        image: "초보자덱/KDA 빌드업.jpg",
        title: "K/DA 빌드업",
        note: "니코 · 릴리아 · 그라가스",
        units: [
          { id: "lillia", cell: 2, star: 2 },
          { id: "gragas", cell: 3, star: 1 },
          { id: "kennen", cell: 4, star: 1 },
          { id: "neeko", cell: 21, star: 2 }
        ]
      },
      final: { image: "초보자덱/KDA 리롤덱.jpg", title: "K/DA 리롤 완성", note: "니코 · 세라핀 · 릴리아 · 그라가스 3성" },
      units: [
        { id: "gragas", cell: 2, star: 3, items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"] },
        { id: "ekko", cell: 3, star: 1, items: [] },
        { id: "leona", cell: 4, star: 1, items: [] },
        { id: "lillia", cell: 5, star: 3, items: [] },
        { id: "evelynn", cell: 15, star: 1, items: [] },
        { id: "neeko", cell: 21, star: 3, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] }, // 3번째(타격대의 철퇴)는 이미지가 흐려 확실하지 않음
        { id: "seraphine", cell: 22, star: 3, items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
        { id: "kaisa", cell: 23, star: 1, items: [] }
      ]
    },
    {
      id: "bodyguard",
      name: "경호대",
      tier: "A",
      course: ["beginner"],
      difficulty: "쉬움",
      style: "7레벨 · 6경호대",
      carry: "jax",
      summary: "나서스·잭스·레나타를 3성으로 만들고, 7레벨에서 경호대 6을 켜는 덱이에요.",
      steps: [
        "6레벨: 나서스·잭스·레나타에 케넨·릴리아를 두고 경호대 4를 켜요.",
        "나서스·잭스·레나타를 3성까지 모아요.",
        "7레벨: 크산테·레오나를 넣어 경호대 6을 켜요."
      ],
      buildup: {
        image: "초보자덱/경호대 빌드업.jpg",
        title: "경호대 빌드업",
        note: "6렙 나서스 · 잭스 · 레나타",
        units: [
          { id: "nasus", cell: 2, star: 1 },
          { id: "jax", cell: 14, star: 1 },
          { id: "kennen", cell: 16, star: 1 },
          { id: "lillia", cell: 17, star: 1 },
          { id: "renata", cell: 21, star: 1 }
        ]
      },
      final: { image: "초보자덱/경호대 덱.jpg", title: "경호대 완성", note: "7렙 6경호대" },
      units: [
        { id: "nasus", cell: 2, star: 3, items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor"] },
        { id: "jax", cell: 14, star: 3, items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SpearOfShojin"] },
        { id: "kennen", cell: 16, star: 1, items: [] },
        { id: "lillia", cell: 17, star: 1, items: [] },
        { id: "ksante", cell: 18, star: 1, items: [] },
        { id: "leona", cell: 19, star: 1, items: [] },
        { id: "renata", cell: 21, star: 3, items: ["TFT_Item_BlueBuff", "TFT_Item_ArchangelsStaff", "TFT_Item_Redemption"] } // 3번째(정령의 형상)는 확실하지 않음
      ]
    },
    {
      id: "bodyguard-8",
      name: "경호대 8레벨",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "8레벨 · 6경호대",
      carry: "seraphine",
      summary: "5레벨에 나서스·릴리아·케넨·잭스·세라핀을 2성으로 모으고, 8레벨에 레오나·크산테·바이를 더해 경호대 6을 켜는 덱이에요.",
      steps: [
        "5레벨: 나서스·릴리아·케넨을 앞줄, 잭스를 그 뒤, 세라핀을 맨 뒷줄에 두고 모두 2성을 노려요.",
        "잭스와 세라핀에게 아이템을 몰아줘요.",
        "8레벨: 레오나·크산테·바이를 앞줄에 넣어 경호대 6을 켜고, 나서스·케넨·잭스·세라핀을 3성까지 올려요."
      ],
      buildup: {
        image: "초보자덱/5렙 경호대덱.png",
        title: "5레벨 경호대",
        note: "나서스 · 릴리아 · 케넨 · 잭스 · 세라핀 2성",
        units: [
          { id: "nasus", cell: 1, star: 2 },
          { id: "lillia", cell: 2, star: 2 },
          { id: "kennen", cell: 3, star: 2 },
          { id: "jax", cell: 7, star: 2 },
          { id: "seraphine", cell: 21, star: 2 }
        ]
      },
      final: { image: "초보자덱/8렙 경호대 덱.png", title: "8레벨 경호대 완성", note: "8렙 6경호대" },
      units: [
        { id: "nasus", cell: 1, star: 3, items: ["TFT_Item_WarmogsArmor", "TFT_Item_Redemption", "TFT_Item_Crownguard"] },
        { id: "leona", cell: 2, star: 2, items: [] },
        { id: "ksante", cell: 3, star: 2, items: [] },
        { id: "vi", cell: 4, star: 2, items: [] }, // 이미지에 아이템 1개가 보이지만 너무 작아서 무엇인지 확인 못 함
        { id: "lillia", cell: 5, star: 2, items: [] },
        { id: "kennen", cell: 6, star: 3, items: [] },
        { id: "jax", cell: 7, star: 3, items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SpearOfShojin"] },
        { id: "seraphine", cell: 21, star: 3, items: ["TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin"] }
      ]
    },
    {
      id: "ionic-spark",
      name: "이온충격기",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "8레벨 · 7이온충격기",
      carry: "jinx",
      summary: "애니·엘리스·유나라·직스로 시작해 8레벨에서 이온충격기(Ionic Spark) 7을 켜는 덱이에요.",
      steps: [
        "초반: 애니·엘리스·유나라·직스로 이온충격기 3을 켜요.",
        "유나라에게 구인수의 격노검을 주고 레벨을 올려요.",
        "8레벨: 티버·쉬바나·그웬·오로라·징크스를 모아 이온충격기 7을 켜요."
      ],
      buildup: {
        image: "초보자덱/아이오닉 빌드업.jpg",
        title: "이온충격기 빌드업",
        note: "유나라 구인수 · 레벨업",
        units: [
          { id: "annie", cell: 3, star: 1 },
          { id: "elise", cell: 4, star: 1 },
          { id: "yunara", cell: 21, star: 2 },
          { id: "ziggs", cell: 22, star: 1 }
        ]
      },
      final: { image: "초보자덱/아이오닉 덱.jpg", title: "이온충격기 완성", note: "8렙 7이온충격기" },
      units: [
        { id: "tibbers", cell: 1, star: 1, items: [] },
        { id: "shyvana", cell: 2, star: 1, items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor"] },
        { id: "annie", cell: 7, star: 1, items: [] },
        { id: "gwen", cell: 8, star: 1, items: ["TFT_Item_StatikkShiv", "TFT_Item_RabadonsDeathcap", "TFT_Item_Bloodthirster"] }, // 3번째(피바라기)는 확실하지 않음
        { id: "leona", cell: 9, star: 1, items: [] },
        { id: "aurora", cell: 15, star: 1, items: [] },
        { id: "elise", cell: 16, star: 1, items: [] },
        { id: "jinx", cell: 21, star: 1, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_InfinityEdge"] },
        { id: "missfortune", cell: 23, star: 1, items: [] }
      ]
    },
    {
      id: "hyperpop-reroll",
      name: "하이퍼팝 리롤",
      tier: "A",
      course: ["beginner"],
      difficulty: "쉬움",
      style: "1·2코스트 리롤 · 하이퍼팝",
      carry: "ziggs",
      summary: "코부코·직스·트리스타나·룰루로 하이퍼팝 4를 켜고, 세라핀·직스·룰루·코부코를 3성으로 만드는 리롤 덱이에요.",
      steps: [
        "2-3 라운드: 코부코·직스·트리스타나·룰루로 하이퍼팝 4가 켜졌는지 확인해요.",
        "리롤로 세라핀·직스·룰루·코부코를 3성까지 모아요.",
        "티모를 더해 하이퍼팝 5를 켜고, 스웨인으로 마무리해요."
      ],
      buildup: {
        image: "초보자덱/하이퍼팝 빌드업 (2).jpg",
        title: "하이퍼팝 2-3 체크",
        note: "하이퍼팝 4 · 트리스타나 · 룰루",
        units: [
          { id: "kobuko", cell: 3, star: 2 },
          { id: "ziggs", cell: 21, star: 2 },
          { id: "tristana", cell: 22, star: 1 },
          { id: "lulu", cell: 23, star: 1 }
        ]
      },
      final: { image: "초보자덱/하이퍼팝 리롤덱.jpg", title: "하이퍼팝 리롤 완성", note: "세라핀 · 직스 · 룰루 · 코부코 3성" },
      units: [
        { id: "kobuko", cell: 3, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_Redemption"] },
        { id: "swain", cell: 9, star: 1, items: [] },
        { id: "ziggs", cell: 21, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] }, // 3번째(타격대의 철퇴)는 확실하지 않음
        { id: "seraphine", cell: 22, star: 3, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"] },
        { id: "lulu", cell: 24, star: 3, items: [] },
        { id: "teemo", cell: 25, star: 1, items: [] },
        { id: "tristana", cell: 27, star: 1, items: [] }
      ]
    },
    {
      id: "slayer-reroll",
      name: "학살자 비에고·브라이어",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "7레벨 리롤 · 학살자",
      carry: "viego",
      summary: "초반에는 프론트맨과 학살자로 버티고, 7레벨에서 아무무·비에고·브라이어를 3성으로 만드는 리롤 덱이에요.",
      steps: [
        "초반: 카타리나·세트·케인·엘리스·이즈리얼로 프론트맨 + 학살자를 켜요.",
        "7레벨에서 리롤해 아무무·비에고·브라이어를 3성까지 모아요.",
        "카밀·케인·요네·야스오·가렌으로 학살자 6을 켜요."
      ],
      buildup: {
        image: "초보자덱/학살자 빌드업.jpg",
        title: "학살자 빌드업",
        note: "초반 프론트맨 + 학살자",
        units: [
          { id: "katarina", cell: 1, star: 1 },
          { id: "sett", cell: 2, star: 1 },
          { id: "kayn", cell: 7, star: 1 },
          { id: "elise", cell: 8, star: 1 },
          { id: "ezreal", cell: 21, star: 1 }
        ]
      },
      final: { image: "초보자덱/학살자 비에고 브라이어 덱.jpg", title: "학살자 7렙 리롤", note: "아무무 · 비에고 · 브라이어 3성" },
      units: [
        { id: "amumu", cell: 4, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"] },
        { id: "garen", cell: 19, star: 1, items: ["TFT_Item_SpectralGauntlet", "TFT_Item_UnstableConcoction"] }, // 2번째(정의의 손길)는 확실하지 않음
        { id: "camille", cell: 21, star: 1, items: [] },
        { id: "kayn", cell: 22, star: 1, items: [] },
        { id: "yone", cell: 23, star: 1, items: [] },
        { id: "yasuo", cell: 24, star: 1, items: [] },
        { id: "briar", cell: 26, star: 3, items: ["TFT_Item_TitansResolve", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"] },
        { id: "viego", cell: 27, star: 3, items: ["TFT_Item_InfinityEdge", "TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel"] } // 3번째(밤의 끝자락)는 확실하지 않음
      ]
    },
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
