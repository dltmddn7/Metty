// 홈 화면: 바로가기 칸의 그림 부분을 데이터로 채워요
// - 아이템 조합표: 재료 2개 + 완성 아이템 (data/items.js)
// - 챔피언: 1·3·5코스트 챔피언 얼굴 (data/champions.js)
// - 리롤 확률: 3코스트 리롤 레벨과 확률 (data/reroll.js)
// - 배치툴: 육각형 칸에 맨 위 추천 덱 챔피언 3명 + 드레이븐 (data/decks.js)
// 데이터를 못 불러오면 그림 없이 글자만 보여요.
(function () {
  const G = window.MettyChampionGrid;
  const champData = window.METTY_CHAMPIONS;
  const byId = {};
  if (champData) champData.champions.forEach(function (c) { byId[c.id] = c; });

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function face(c, cls) {
    const f = el("span", "champ-face cost-" + c.cost + (cls ? " " + cls : ""));
    f.appendChild(G.portrait(c));
    return f;
  }

  // 1. 아이템 조합표: B.F. 대검 + 연습용 장갑 = 무한의 대검
  (function () {
    const box = document.getElementById("tool-art-items");
    const data = window.METTY_ITEMS;
    if (!box || !data) return;
    const all = {};
    data.items.concat(data.components).forEach(function (it) { all[it.id] = it; });
    const result = all["TFT_Item_InfinityEdge"];
    if (!result || !result.from) return;
    function icon(it) {
      const img = el("img", "home-tool-item");
      img.src = it.icon;
      img.alt = it.name;
      img.title = it.name;
      img.loading = "lazy";
      return img;
    }
    box.append(icon(all[result.from[0]]), el("span", "home-tool-op", "+"), icon(all[result.from[1]]), el("span", "home-tool-op", "="), icon(result));
  })();

  // 2. 챔피언: 1·3·5코스트에서 한 명씩
  (function () {
    const box = document.getElementById("tool-art-champions");
    if (!box || !champData || !G) return;
    [1, 3, 5].forEach(function (cost) {
      const c = champData.champions.find(function (x) { return x.cost === cost && x.cleanIcon; });
      if (c) box.appendChild(face(c, "home-tool-face"));
    });
  })();

  // 3. 리롤 확률: 3코스트 리롤덱 → 7레벨에서 3코스트 43%
  (function () {
    const box = document.getElementById("tool-art-reroll");
    const data = window.METTY_REROLL;
    if (!box || !data) return;
    const plan = data.plans.find(function (p) { return p.cost === 3; }) || data.plans[0];
    const pct = data.odds[plan.level - 1][plan.cost - 1];
    box.append(
      el("span", "home-tool-odds-label", plan.level + "레벨 " + plan.cost + "코스트"),
      el("b", "home-tool-odds cost-" + plan.cost, pct + "%")
    );
  })();

  // 4. 배치툴: 육각형 칸 4개 (맨 위 추천 덱 챔피언 3명 + 드레이븐)
  (function () {
    const box = document.getElementById("tool-art-builder");
    const deckData = window.METTY_DECKS;
    if (!box || !deckData || !G) return;
    const deck = deckData.decks.find(function (d) { return d.course.indexOf("beginner") !== -1; });
    if (!deck) return;
    deck.units.slice(0, 3).forEach(function (u) {
      const c = byId[u.id];
      if (c) box.appendChild(face(c, "home-tool-hex"));
    });
    if (byId.draven) box.appendChild(face(byId.draven, "home-tool-hex"));
  })();
})();
