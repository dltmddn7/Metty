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
      tip: "9레벨이 되면 5코스트 챔피언을 추가해서 아래 배치로 맞춰 주세요!",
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
    {
      id: "amumu-bard-reroll",
      name: "아무무 바드 리롤",
      tier: "B",
      course: ["beginner"],
      difficulty: "보통",
      style: "3코스트 리롤 · 7레벨 → 8레벨",
      carry: "bard",
      summary: "아무무·크산테·바드를 3성으로 만드는 3코스트 리롤 덱이에요. 7레벨 배치로 버티다가 8레벨이 되면 바이를 넣어 더 강해져요.",
      steps: [
        "7레벨에서 3코스트를 리롤해 아무무·크산테·바드를 3성으로 만들어요.",
        "아무무는 맨 앞줄, 크산테·갈리오·스웨인·잭스는 셋째 줄에 나란히 두세요.",
        "바드는 뒷줄 오른쪽 끝, 멜은 그 옆에 두세요.",
        "8레벨이 되면 바이를 잭스 옆에 넣어요."
      ],
      tip: "7레벨에서는 위 배치로 버티고, 8레벨이 되면 아래 배치로 바꾸면 덱이 훨씬 더 강해져요!",
      buildup: {
        image: "초보자덱/7레벨 아무무 바드 리롤.png",
        title: "7레벨 배치",
        note: "아무무 · 크산테 · 바드 3성",
        units: [
          { id: "amumu", cell: 4, star: 3 },
          { id: "ksante", cell: 15, star: 3 },
          { id: "galio", cell: 16, star: 2 },
          { id: "swain", cell: 17, star: 2 },
          { id: "jax", cell: 18, star: 2 },
          { id: "mel", cell: 26, star: 2 },
          { id: "bard", cell: 27, star: 3 }
        ]
      },
      final: { image: "초보자덱/8레벨 최종 아무무 바드 리롤.png", title: "8레벨 배치", note: "바이 추가" },
      units: [
        { id: "amumu", cell: 4, star: 3, items: ["TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard"] },
        { id: "ksante", cell: 15, star: 3, items: [] },
        { id: "galio", cell: 16, star: 2, items: [] },
        { id: "swain", cell: 17, star: 2, items: [] },
        { id: "jax", cell: 18, star: 2, items: [] },
        { id: "vi", cell: 19, star: 2, items: [] },
        { id: "mel", cell: 26, star: 2, items: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
        { id: "bard", cell: 27, star: 3, items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"] }
      ]
    },
    {
      id: "slayer-viego-briar",
      name: "6학살자 비에고 브라이어",
      tier: "A",
      course: ["beginner"],
      difficulty: "보통",
      style: "3코스트 리롤 · 학살자 6 · 8레벨",
      carry: "viego",
      summary: "학살자 6명(비에고·브라이어·카밀·케인·야스오·요네)을 모으고, 비에고·브라이어·아무무를 3성으로 만드는 덱이에요.",
      must: "초반 크립 라운드에서 비에고로 시작할 때 이 덱을 가세요.",
      steps: [
        "【필수】 초반 크립 라운드에서 비에고로 시작할 때 이 덱을 골라요.",
        "케인·카밀·비에고·브라이어로 학살자를 먼저 모아요.",
        "3코스트를 리롤해 비에고·브라이어·아무무를 3성으로 만들어요.",
        "아무무는 맨 앞줄, 브라이어는 셋째 줄 오른쪽 끝, 비에고는 뒷줄 오른쪽 끝에 두세요.",
        "8레벨에서 야스오·요네·가렌을 넣어 학살자 6을 켜요."
      ],
      final: { image: "초보자덱/6학살자 비에고 브라이어.png", title: "8레벨 완성 배치", note: "학살자 6 · 비에고 · 브라이어 · 아무무 3성" },
      units: [
        { id: "amumu", cell: 4, star: 3, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_SpectralGauntlet"] },
        { id: "briar", cell: 20, star: 3, items: ["TFT_Item_Bloodthirster", "TFT_Item_SteraksGage", "TFT_Item_TitansResolve"] },
        { id: "garen", cell: 21, star: 2, items: [] },
        { id: "camille", cell: 23, star: 2, items: [] },
        { id: "yasuo", cell: 24, star: 2, items: [] },
        { id: "yone", cell: 25, star: 2, items: [] },
        { id: "kayn", cell: 26, star: 2, items: [] },
        { id: "viego", cell: 27, star: 3, items: ["TFT_Item_InfinityEdge", "TFT_Item_GuardianAngel", "TFT_Item_UnstableConcoction"] }
      ]
    },

    // ===== 메이트 추천 덱 (2026-12-14) =====
    // 예전 예시 덱 4개는 git 기록 v1.20 에 남아 있어요.
    {
      id: "kayle",
      name: "케일 덱",
      tier: "A",
      course: ["mate"],
      difficulty: "보통",
      style: "9레벨 · 신속타격대",
      carry: "kayle",
      summary: "케일에게 마법 아이템을 몰아주고, 신속타격대 챔피언 5명(케일·바드·제리·직스·로크)을 함께 쓰는 덱이에요.",
      steps: [
        "케일은 해금해야 나오는 챔피언이에요. 먼저 케일을 해금하세요.",
        "요릭은 맨 앞줄 가운데, 올라프·로크·스웨인·갈리오는 둘째 줄에 나란히 두세요.",
        "케일은 뒷줄 왼쪽 끝, 바드·제리·직스는 뒷줄에 한 칸씩 띄워 두세요.",
        "9레벨이 되면 9명을 모두 2성으로 채워요."
      ],
      tip: "8레벨에서는 멜 대신 1코스트 직스를 넣어 신속타격대 4를 켜고, 9레벨로 빨리 올라가세요!",
      final: { image: "메이트덱/케일 덱.png", title: "9레벨 완성 배치", note: "케일 · 바드 · 요릭 아이템 집중" },
      units: [
        { id: "yorick", cell: 3, star: 2, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"] },
        { id: "olaf", cell: 8, star: 2, items: [] },
        { id: "locke", cell: 9, star: 2, items: [] },
        { id: "swain", cell: 10, star: 2, items: [] },
        { id: "galio", cell: 11, star: 2, items: [] },
        { id: "kayle", cell: 21, star: 2, items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"] },
        { id: "bard", cell: 23, star: 2, items: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon"] },
        { id: "zeri", cell: 25, star: 2, items: ["TFT_Item_SpearOfShojin"] },
        { id: "ziggs", cell: 27, star: 2, items: [] }
      ]
    },
    {
      id: "classic-jhin",
      name: "클래식 진",
      tier: "A",
      course: ["mate"],
      difficulty: "보통",
      style: "클래식 빌드업 → 8레벨",
      carry: "jhin",
      summary: "초반에는 나서스·사미라 등 클래식 챔피언으로 버티고, 8레벨에서 진과 블라디미르를 중심으로 덱을 완성해요.",
      steps: [
        "초반에는 나서스·카타리나·크산테·레나타 글라스크·사미라로 버텨요.",
        "나서스에게 탱커 아이템, 사미라에게 공격 아이템을 먼저 넣어요. (사미라 아이템은 나중에 진에게 옮겨요)",
        "8레벨에서 진·블라디미르·쓰레쉬·갈리오·루시안·멜을 넣어요.",
        "갈리오·크산테·나서스·쓰레쉬는 맨 앞줄, 블라디미르는 셋째 줄 가운데, 진은 뒷줄 오른쪽 끝에 두세요."
      ],
      tip: "초반에는 위 배치로 버티고, 8레벨이 되면 아래 배치로 바꾸세요. 나서스·사미라의 아이템은 쓰레쉬·진에게 옮겨 주세요!",
      buildup: {
        image: "메이트덱/클래식 진 빌드업.png",
        title: "초반 빌드업",
        note: "나서스 · 사미라 아이템 집중",
        units: [
          { id: "nasus", cell: 4, star: 2, items: ["TFT_Item_Redemption", "TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate"] },
          { id: "katarina", cell: 19, star: 2 },
          { id: "ksante", cell: 20, star: 2 },
          { id: "renata", cell: 26, star: 2 },
          { id: "samira", cell: 27, star: 2, items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_Deathblade"] }
        ]
      },
      final: { image: "메이트덱/클래식 진 8레벨.png", title: "8레벨 배치", note: "진 · 블라디미르 · 쓰레쉬 아이템 집중" },
      units: [
        { id: "galio", cell: 1, star: 2, items: [] },
        { id: "ksante", cell: 2, star: 2, items: ["TFT_Item_ThiefsGloves"] },
        { id: "nasus", cell: 3, star: 2, items: [] },
        { id: "thresh", cell: 4, star: 2, items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"] },
        { id: "vladimir", cell: 17, star: 2, items: ["TFT_Item_BlueBuff", "TFT_Item_Morellonomicon", "TFT_Item_AdaptiveHelm"] },
        { id: "lucian", cell: 21, star: 2, items: [] },
        { id: "mel", cell: 25, star: 2, items: [] },
        { id: "jhin", cell: 27, star: 2, items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_Deathblade"] }
      ]
    }
  ]
};
