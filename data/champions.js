// 19시즌 챔피언 목록 (직접 정리한 파일)
// 출처: image/챔피언/1~7코스트 챔피언.jpeg 캡처를 보고 옮겨 적음 (2026-12-11)
// 그림: image/챔피언/champions-19/ (챔피언 캡처에서 잘라낸 것. 해금 챔피언은 자물쇠 표시가 그림에 들어 있음)
// nameInIcon: true 면 그림 안에 이름 글자가 들어 있어서 배치툴에서 이름표를 따로 달지 않아요
// cost: 챔피언을 살 때 드는 골드 = 코스트
// traits: 시너지 (배치툴 시너지 패널에서 씀)
// unlock: true 면 해금 챔피언 (캡처에서 자물쇠가 붙어 있던 챔피언 · 게임 중 조건을 채워야 상점에 나와요)
window.METTY_CHAMPIONS = {
  setNumber: 19,
  gameVersion: "19.1",
  costs: [1, 2, 3, 4, 5, 7],
  champions: [
    // 1코스트
    { id: "gnar", name: "나르", cost: 1, traits: ["펜타킬", "재주꾼"], nameInIcon: true },
    { id: "neeko", name: "니코", cost: 1, traits: ["앙코르", "K/DA", "신동"], nameInIcon: true },
    { id: "lillia", name: "릴리아", cost: 1, traits: ["경호대", "K/DA"], nameInIcon: true },
    { id: "varus", name: "바루스", cost: 1, traits: ["앙코르", "락"], nameInIcon: true },
    { id: "sett", name: "세트", cost: 1, traits: ["프론트맨", "HEARTSTEEL"], nameInIcon: true },
    { id: "elise", name: "엘리스", cost: 1, traits: ["프론트맨", "Ionic Spark"], nameInIcon: true },
    { id: "olaf", name: "올라프", cost: 1, traits: ["전쟁기계", "펜타킬", "락"], nameInIcon: true },
    { id: "yunara", name: "유나라", cost: 1, traits: ["Ionic Spark", "신속타격대"], nameInIcon: true },
    { id: "zoe", name: "조이", cost: 1, traits: ["비전 마법사", "비치 팝"], nameInIcon: true },
    { id: "ziggs", name: "직스", cost: 1, traits: ["비전 마법사", "하이퍼팝", "신속타격대"], nameInIcon: true },
    { id: "katarina", name: "카타리나", cost: 1, traits: ["클래식", "학살자"], nameInIcon: true },
    { id: "kennen", name: "케넨", cost: 1, traits: ["경호대", "True Damage"], nameInIcon: true },
    { id: "kayn", name: "케인", cost: 1, traits: ["HEARTSTEEL", "학살자"], nameInIcon: true },
    { id: "kobuko", name: "코부코", cost: 1, traits: ["프론트맨", "하이퍼팝"], unlock: true, nameInIcon: true },
    { id: "taric", name: "타릭", cost: 1, traits: ["비치 팝", "전쟁기계"], nameInIcon: true },

    // 2코스트
    { id: "gragas", name: "그라가스", cost: 2, traits: ["전쟁기계", "K/DA"], nameInIcon: true },
    { id: "nasus", name: "나서스", cost: 2, traits: ["경호대", "클래식"], nameInIcon: true },
    { id: "lux", name: "럭스", cost: 2, traits: ["Ionic Spark", "신동"], nameInIcon: true },
    { id: "renata", name: "레나타 글라스크", cost: 2, traits: ["안무가", "클래식"], nameInIcon: true },
    { id: "renekton", name: "레넥톤", cost: 2, traits: ["비치 팝", "프론트맨"], nameInIcon: true },
    { id: "lucian", name: "루시안", cost: 2, traits: ["앙코르", "스타 제조기", "재즈"], nameInIcon: true },
    { id: "lulu", name: "룰루", cost: 2, traits: ["안무가", "하이퍼팝"], unlock: true, nameInIcon: true },
    { id: "samira", name: "사미라", cost: 2, traits: ["클래식", "무법자", "재주꾼"], unlock: true, nameInIcon: true },
    { id: "seraphine", name: "세라핀", cost: 2, traits: ["인디"], unlock: true },
    { id: "annie", name: "애니", cost: 2, traits: ["비전 마법사", "Ionic Spark", "전쟁기계"], nameInIcon: true },
    { id: "ashe", name: "애쉬", cost: 2, traits: ["비치 팝", "신속타격대"], unlock: true, nameInIcon: true },
    { id: "ezreal", name: "이즈리얼", cost: 2, traits: ["앙코르", "HEARTSTEEL"], nameInIcon: true },
    { id: "illaoi", name: "일라오이", cost: 2, traits: ["프론트맨", "일류 비트"], nameInIcon: true },
    { id: "jax", name: "잭스", cost: 2, traits: ["경호대", "EDM", "신속타격대"], nameInIcon: true },
    { id: "camille", name: "카밀", cost: 2, traits: ["락", "학살자"], nameInIcon: true },
    { id: "karthus", name: "카서스", cost: 2, traits: ["비전 마법사", "펜타킬"], nameInIcon: true },
    { id: "qiyana", name: "키아나", cost: 2, traits: ["무법자", "True Damage"], nameInIcon: true },
    { id: "tristana", name: "트리스타나", cost: 2, traits: ["스타 제조기", "하이퍼팝"], unlock: true, nameInIcon: true },

    // 3코스트
    { id: "galio", name: "갈리오", cost: 3, traits: ["프론트맨", "재즈"], nameInIcon: true },
    { id: "draven", name: "드레이븐", cost: 3, traits: ["일류 비트", "재주꾼"], nameInIcon: true },
    { id: "malzahar", name: "말자하", cost: 3, traits: ["작곡가", "신동"] },
    { id: "bard", name: "바드", cost: 3, traits: ["재즈", "신속타격대"], nameInIcon: true },
    { id: "braum", name: "브라움", cost: 3, traits: ["일류 비트", "전쟁기계"], nameInIcon: true },
    { id: "briar", name: "브라이어", cost: 3, traits: ["Ionic Spark", "학살자"], nameInIcon: true },
    { id: "viego", name: "비에고", cost: 3, traits: ["안무가", "펜타킬", "학살자"], nameInIcon: true },
    { id: "senna", name: "세나", cost: 3, traits: ["스타 제조기", "True Damage"], nameInIcon: true },
    { id: "swain", name: "스웨인", cost: 3, traits: ["비전 마법사", "프론트맨", "락"], nameInIcon: true },
    { id: "syndra", name: "신드라", cost: 3, traits: ["비치 팝", "안무가"], nameInIcon: true },
    { id: "amumu", name: "아무무", cost: 3, traits: ["이모코어"] },
    { id: "ekko", name: "에코", cost: 3, traits: ["전쟁기계", "신동", "True Damage"], nameInIcon: true },
    { id: "evelynn", name: "이블린", cost: 3, traits: ["K/DA", "무법자"], unlock: true, nameInIcon: true },
    { id: "kaisa", name: "카이사", cost: 3, traits: ["K/DA", "재주꾼"], nameInIcon: true },
    { id: "ksante", name: "크산테", cost: 3, traits: ["경호대", "HEARTSTEEL"], nameInIcon: true },
    { id: "tibbers", name: "티버", cost: 3, traits: ["경호대", "Ionic Spark"], unlock: true, nameInIcon: true },

    // 4코스트
    { id: "garen", name: "가렌", cost: 4, traits: ["안무가", "신스웨이브"] },
    { id: "graves", name: "그레이브즈", cost: 4, traits: ["비치 팝", "무법자"], nameInIcon: true },
    { id: "leona", name: "레오나", cost: 4, traits: ["경호대", "K/DA", "매니저"], nameInIcon: true },
    { id: "locke", name: "로크", cost: 4, traits: ["락", "신속타격대"], nameInIcon: true },
    { id: "mel", name: "멜", cost: 4, traits: ["비전 마법사", "R&B"], nameInIcon: true },
    { id: "vayne", name: "베인", cost: 4, traits: ["락", "재주꾼"], unlock: true, nameInIcon: true },
    { id: "shyvana", name: "쉬바나", cost: 4, traits: ["프론트맨", "Ionic Spark"], nameInIcon: true },
    { id: "thresh", name: "쓰레쉬", cost: 4, traits: ["클래식", "프론트맨"], unlock: true, nameInIcon: true },
    { id: "ahri", name: "아리", cost: 4, traits: ["안무가", "K/DA"], nameInIcon: true },
    { id: "alune", name: "알룬", cost: 4, traits: ["HEARTSTEEL", "매니저", "신동"], unlock: true, nameInIcon: true },
    { id: "alistar", name: "알리스타", cost: 4, traits: ["컨트리"], unlock: true },
    { id: "yasuo", name: "야스오", cost: 4, traits: ["학살자", "True Damage"], unlock: true, nameInIcon: true },
    { id: "monkeyking", name: "오공", cost: 4, traits: ["고풍"], unlock: true, nameInIcon: true },
    { id: "aurora", name: "오로라", cost: 4, traits: ["Ionic Spark", "무법자"], nameInIcon: true },
    { id: "yone", name: "요네", cost: 4, traits: ["HEARTSTEEL", "학살자"], nameInIcon: true },
    { id: "yorick", name: "요릭", cost: 4, traits: ["전쟁기계", "펜타킬"], nameInIcon: true },
    { id: "yuumi", name: "유미", cost: 4, traits: ["앙코르", "일류 비트"], nameInIcon: true },
    { id: "xayah", name: "자야", cost: 4, traits: ["고풍", "스타 제조기"], nameInIcon: true },
    { id: "zac", name: "자크", cost: 4, traits: ["비치 팝", "전쟁기계"], unlock: true, nameInIcon: true },
    { id: "jhin", name: "진", cost: 4, traits: ["클래식", "앙코르"], nameInIcon: true },
    { id: "jinx", name: "징크스", cost: 4, traits: ["스타 제조기", "Ionic Spark"], unlock: true, nameInIcon: true },
    { id: "kayle", name: "케일", cost: 4, traits: ["펜타킬", "신속타격대"], unlock: true, nameInIcon: true },

    // 5코스트
    { id: "gwen", name: "그웬", cost: 5, traits: ["Ionic Spark", "선율의 심장"], unlock: true, nameInIcon: true },
    { id: "nunu", name: "누누와 윌럼프", cost: 5, traits: ["디스코", "프론트맨"] },
    { id: "nidalee", name: "니달리", cost: 5, traits: ["안무가", "마리아치"] },
    { id: "rell", name: "렐", cost: 5, traits: ["비트의 대가", "R&B"], nameInIcon: true },
    { id: "leesin", name: "리 신", cost: 5, traits: ["고풍"], unlock: true, nameInIcon: true },
    { id: "mordekaiser", name: "모데카이저", cost: 5, traits: ["펜타킬"], unlock: true, nameInIcon: true },
    { id: "drmundo", name: "문도 박사", cost: 5, traits: ["매니저", "음반계 거물"] },
    { id: "missfortune", name: "미스 포츈", cost: 5, traits: ["8비트", "스타 제조기"] },
    { id: "vi", name: "바이", cost: 5, traits: ["EDM", "전쟁기계"], nameInIcon: true },
    { id: "vladimir", name: "블라디미르", cost: 5, traits: ["비전 마법사", "클래식"], unlock: true, nameInIcon: true },
    { id: "akali-truedamage", name: "아칼리", tag: "True Damage", cost: 5, traits: ["프리스타일", "True Damage"], unlock: true, nameInIcon: true },
    { id: "akali-kda", name: "아칼리", tag: "K/DA", cost: 5, traits: ["K/DA"], unlock: true, nameInIcon: true },
    { id: "aphelios", name: "아펠리오스", cost: 5, traits: ["HEARTSTEEL"], unlock: true, nameInIcon: true },
    { id: "janna", name: "잔나", cost: 5, traits: ["고풍", "신동", "바람의 축복"], unlock: true, nameInIcon: true },
    { id: "zeri", name: "제리", cost: 5, traits: ["고스족", "신속타격대"] },
    { id: "taliyah", name: "탈리야", cost: 5, traits: ["비치 팝", "앙코르"], unlock: true, nameInIcon: true },
    { id: "twistedfate", name: "트위스티드 페이트", cost: 5, traits: ["탱고", "재주꾼"] },
    { id: "teemo", name: "티모", cost: 5, traits: ["바람잡이", "하이퍼팝"], unlock: true, nameInIcon: true },
    { id: "pyke", name: "파이크", cost: 5, traits: ["무법자", "락"], unlock: true, nameInIcon: true },

    // 7코스트
    { id: "baron-nashor", name: "내셔 남작", cost: 7, traits: ["원 몬스터 밴드"], unlock: true },
    { id: "rakan", name: "라칸", cost: 7, traits: ["보이 밴드", "안무가"], unlock: true },
    { id: "sona", name: "소나", cost: 7, traits: ["콜라보", "프로듀서"], unlock: true },
    { id: "smeech", name: "스미치", cost: 7, traits: ["재즈", "학살자"], unlock: true, nameInIcon: true }
  ]
};
