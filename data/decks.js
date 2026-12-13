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
//   tip        빌드업과 완성 사이에 보여줄 팁 한 줄 (예: "9레벨이 되면 아래 배치로 바꾸면 더 강해져요")
//   must       꼭 해야 하는 일 한 줄 (빨간 "필수" 상자로 배치 맨 위와 덱 머리줄에 보여줘요)
//   example    true 면 "예시" 표시
window.METTY_DECKS = {
  setNumber: 19,
  patch: "19.1",
  decks: [
    // ===== 초보자 추천 덱 (새로 만드는 중 · 2026-12-14) =====
    // 예전 초보자 덱 6개는 git 기록 v1.12 에 남아 있어요.
    {
      id: "prodigy-malzahar",
      name: "신동 말자하",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "3코스트 리롤 · 신동 5",
      carry: "malzahar",
      summary: "신동 5명(말자하·에코·알룬·니코·럭스)을 모으고, 말자하·에코·아무무를 3성으로 만드는 덱이에요.",
      steps: [
        "니코·럭스·에코·말자하로 신동을 먼저 모아요.",
        "말자하·에코·아무무를 3성까지 리롤해요. (3코스트 리롤)",
        "아무무·에코는 앞줄에서 버티고, 말자하는 뒷줄 오른쪽 끝에 두세요.",
        "알룬·브라움을 넣어 7명을 채우고 신동 5를 켜요."
      ],
      final: { image: "초보자덱/신동 말자하 덱.png", title: "신동 말자하 완성", note: "말자하 · 에코 · 아무무 3성" },
      units: [
        { id: "amumu", cell: 2, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"] },
        { id: "ekko", cell: 4, star: 3, items: ["TFT_Item_FrozenHeart", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"] },
        { id: "braum", cell: 10, star: 2, items: [] },
        { id: "neeko", cell: 21, star: 2, items: [] },
        { id: "lux", cell: 22, star: 2, items: [] },
        { id: "alune", cell: 25, star: 2, items: ["TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"] },
        { id: "malzahar", cell: 27, star: 3, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"] }
      ]
    },
    {
      id: "kaisa-draven-reroll",
      name: "카이사 드레이븐 리롤",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "3코스트 리롤 · 7레벨 → 9레벨",
      carry: "kaisa",
      summary: "카이사·드레이븐·브라움·아무무를 3성으로 만드는 3코스트 리롤 덱이에요. 7레벨 배치로 버티다가 9레벨이 되면 배치를 바꿔서 더 강해져요.",
      steps: [
        "7레벨에서 3코스트를 리롤해 카이사·드레이븐·브라움·아무무를 3성으로 만들어요.",
        "브라움·아무무는 앞줄에서 버티고, 카이사·드레이븐은 뒷줄 오른쪽에 두세요.",
        "3성이 다 되면 레벨을 올려 9레벨까지 가요.",
        "9레벨에서는 애니·나르를 빼고 바이·베인·트위스티드 페이트를 넣어요."
      ],
      tip: "7레벨에서는 위 배치로 버티고, 9레벨이 되면 아래 배치로 바꾸면 덱이 훨씬 더 강해져요!",
      buildup: {
        image: "초보자덱/카이사 드레이븐 7렙.png",
        title: "7레벨 배치",
        note: "카이사 · 드레이븐 · 브라움 · 아무무 3성",
        units: [
          { id: "braum", cell: 3, star: 3 },
          { id: "amumu", cell: 6, star: 3 },
          { id: "annie", cell: 15, star: 2 },
          { id: "illaoi", cell: 18, star: 2 },
          { id: "gnar", cell: 21, star: 2 },
          { id: "kaisa", cell: 26, star: 3 },
          { id: "draven", cell: 27, star: 3 }
        ]
      },
      final: { image: "초보자덱/카이사 드레이븐 9렙.png", title: "9레벨 배치", note: "바이 · 베인 · 트위스티드 페이트 추가" },
      units: [
        { id: "braum", cell: 3, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"] },
        { id: "amumu", cell: 6, star: 3, items: ["TFT_Item_Redemption", "TFT_Item_Crownguard", "TFT_Item_Redemption"] },
        { id: "vi", cell: 15, star: 2, items: [] },
        { id: "illaoi", cell: 18, star: 2, items: [] },
        { id: "vayne", cell: 24, star: 2, items: [] },
        { id: "kaisa", cell: 25, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_RunaansHurricane"] }, // 세 번째 아이템은 확실하지 않음
        { id: "twistedfate", cell: 26, star: 2, items: ["TFT_Item_ThiefsGloves"] },
        { id: "draven", cell: 27, star: 3, items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_Deathblade"] }
      ]
    },
    {
      id: "bodyguard-reroll",
      name: "6경호대",
      tier: "S",
      course: ["beginner"],
      difficulty: "쉬움",
      style: "7레벨 · 6경호대 → 9레벨",
      carry: "jax",
      summary: "경호대 6을 켜고 나서스·잭스·세라핀·릴리아·케넨을 3성으로 만드는 덱이에요. 7레벨 배치로 버티다가 9레벨이 되면 바이·제리를 넣어 더 강해져요.",
      must: "2-3 라운드 전에 리롤을 4번 해서 세라핀을 꼭 해금하세요! 세라핀이 없으면 이 덱을 할 수 없어요. 세라핀 보상을 받으려면 챔피언 4개를 3성으로 만들어야 해요.",
      steps: [
        "【필수】 2-3 라운드 전에 리롤을 4번 해서 세라핀을 해금해요.",
        "7레벨에서 나서스·잭스·세라핀·릴리아·케넨을 3성으로 만들어요.",
        "크산테·레오나를 넣어 경호대 6을 켜요.",
        "나서스·잭스는 앞줄 왼쪽에서 버티고, 세라핀은 뒷줄 왼쪽 끝에 두세요.",
        "9레벨이 되면 바이·제리를 넣고, 릴리아를 둘째 줄 오른쪽 끝으로 옮겨요."
      ],
      tip: "7레벨에서는 위 배치로 버티고, 9레벨이 되면 아래 배치로 바꾸면 덱이 훨씬 더 강해져요!",
      buildup: {
        image: "초보자덱/7레벨 6경호대 덱 .png",
        title: "7레벨 배치",
        note: "6경호대 · 나서스 · 잭스 · 세라핀 3성",
        units: [
          { id: "nasus", cell: 1, star: 3 },
          { id: "ksante", cell: 3, star: 2 },
          { id: "leona", cell: 4, star: 2 },
          { id: "lillia", cell: 5, star: 3 },
          { id: "kennen", cell: 6, star: 3 },
          { id: "jax", cell: 7, star: 3 },
          { id: "seraphine", cell: 21, star: 3 }
        ]
      },
      final: { image: "초보자덱/9레벨 경호대 덱 .png", title: "9레벨 배치", note: "바이 · 제리 추가" },
      units: [
        { id: "nasus", cell: 1, star: 3, items: ["TFT_Item_Redemption", "TFT_Item_WarmogsArmor", "TFT_Item_Crownguard"] },
        { id: "ksante", cell: 3, star: 2, items: [] },
        { id: "vi", cell: 4, star: 2, items: ["TFT_Item_ThiefsGloves"] },
        { id: "leona", cell: 5, star: 2, items: [] },
        { id: "kennen", cell: 6, star: 3, items: [] },
        { id: "jax", cell: 7, star: 3, items: ["TFT_Item_TitansResolve", "TFT_Item_Bloodthirster", "TFT_Item_SpearOfShojin"] },
        { id: "lillia", cell: 13, star: 3, items: [] },
        { id: "seraphine", cell: 21, star: 3, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"] },
        { id: "zeri", cell: 27, star: 1, items: [] }
      ]
    },
    {
      id: "hyperpop-reroll",
      name: "하이퍼팝 리롤",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "6레벨 리롤 → 9레벨",
      carry: "ziggs",
      summary: "직스를 메인 딜러로 키우는 하이퍼팝 리롤 덱이에요. 6레벨 배치로 버티다가 9레벨이 되면 가렌·티모를 넣어 더 강해져요.",
      must: "초반에 2성 직스와 곡궁이나 쓸데없이 큰 지팡이(쓸큰지)가 있을 때 시작하는 게 좋아요. 세라핀 보상을 받으려면 챔피언 4개를 3성으로 만들어야 해요.",
      steps: [
        "【필수】 초반에 2성 직스와 곡궁이나 쓸큰지가 있을 때 이 덱을 시작해요.",
        "6레벨에서 직스·세라핀·룰루·트리스타나를 모아요.",
        "코부코·스웨인은 앞줄에서 버티고, 직스는 뒷줄 왼쪽 끝에 두세요.",
        "9레벨이 되면 가렌·티모를 넣고, 트리스타나를 뒷줄 오른쪽 끝으로 옮겨요."
      ],
      tip: "6레벨에서는 위 배치로 버티고, 9레벨이 되면 아래 배치로 바꾸면 덱이 훨씬 더 강해져요!",
      buildup: {
        // 이미지 속 별이 1성이라, 이미지 대신 보드를 직접 그려서 보여줘요 (원본: 초보자덱/6렙 하이퍼팝 리롤덱.png)
        title: "6레벨 배치",
        note: "직스 · 세라핀 · 룰루 · 트리스타나",
        units: [
          { id: "kobuko", cell: 3, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"] },
          { id: "swain", cell: 9, star: 2 },
          { id: "ziggs", cell: 21, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] },
          { id: "seraphine", cell: 22, star: 3, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"] },
          { id: "lulu", cell: 23, star: 3, items: ["TFT_Item_SpearOfShojin"] },
          { id: "tristana", cell: 24, star: 1 }
        ]
      },
      final: { title: "9레벨 배치", note: "가렌 · 티모 추가" },
      units: [
        { id: "kobuko", cell: 3, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"] },
        { id: "swain", cell: 9, star: 2, items: [] },
        { id: "garen", cell: 10, star: 1, items: ["TFT_Item_SteraksGage", "TFT_Item_Redemption"] },
        { id: "ziggs", cell: 21, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] },
        { id: "seraphine", cell: 22, star: 3, items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"] },
        { id: "lulu", cell: 23, star: 3, items: [] },
        { id: "teemo", cell: 24, star: 1, items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] },
        { id: "tristana", cell: 27, star: 1, items: [] }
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
