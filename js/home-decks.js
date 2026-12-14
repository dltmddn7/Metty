// 홈 화면: 초보자 추천 덱 미리보기
// 덱 데이터(data/decks.js)에서 초보자 덱을 골라 S → A → B → C 순서로 한 줄에 보여줘요.
// 덱을 누르면 추천 덱 페이지에서 그 덱이 바로 열려요 (주소 끝 #덱id).
(function () {
  const listEl = document.getElementById("home-decks");
  const deckData = window.METTY_DECKS;
  const champData = window.METTY_CHAMPIONS;
  const G = window.MettyChampionGrid;
  if (!listEl || !deckData || !champData || !G) return;

  const byId = {};
  champData.champions.forEach(function (c) { byId[c.id] = c; });

  const TIERS = ["S", "A", "B", "C"];
  const decks = deckData.decks
    .filter(function (d) { return d.course.indexOf("beginner") !== -1 && byId[d.carry]; })
    .sort(function (a, b) { return TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier); });

  decks.forEach(function (d) {
    const c = byId[d.carry];
    const link = document.createElement("a");
    link.className = "home-deck tier-" + d.tier.toLowerCase();
    link.href = "pages/decks/decks.html?course=beginner#" + encodeURIComponent(d.id);
    link.title = d.name + " · " + d.tier + " 티어 · " + d.difficulty;

    // 챔피언 얼굴 + 이름 띠 (챔피언 페이지와 같은 모양)
    const face = document.createElement("span");
    face.className = "champ-face cost-" + c.cost;
    face.appendChild(G.portrait(c));
    G.addLock(face, c);
    const name = document.createElement("span");
    name.className = "champ-name";
    name.textContent = c.name;
    face.appendChild(name);

    const tier = document.createElement("span");
    tier.className = "home-deck-tier";
    tier.textContent = d.tier;
    tier.setAttribute("aria-label", d.tier + " 티어");

    const title = document.createElement("span");
    title.className = "home-deck-name";
    title.textContent = d.name;

    link.append(face, tier, title);
    listEl.appendChild(link);
  });

  // 덱이 하나도 없으면 구역을 숨겨요
  listEl.closest(".home-decks").hidden = !decks.length;
})();
