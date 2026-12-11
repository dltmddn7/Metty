// 추천 덱 페이지
// 덱 데이터: data/decks.js (window.METTY_DECKS)
//
// - 주소 뒤 ?course=beginner 는 초보자 추천 덱, ?course=mate 는 메이트 추천 덱을 보여줘요.
//   (홈의 초보자 가이드 · 메이트 공략에서 각자 다른 주소로 들어와요)
// - S·A·B·C 버튼을 누르면 그 티어 덱만 보여요.
// - 덱을 누르면 아래에 보드 배치 · 시너지 · 아이템 · 진행 순서가 나와요.
(function () {
  const deckData = window.METTY_DECKS;
  const champData = window.METTY_CHAMPIONS;
  const G = window.MettyChampionGrid;
  const store = window.MettyStorage;
  const rowsEl = document.getElementById("tier-rows");
  if (!deckData || !champData || !rowsEl) return;

  const TIERS = ["S", "A", "B", "C"];
  const COURSES = {
    beginner: {
      title: "초보자 추천 덱",
      desc: "롤체가 처음이거나 19시즌이 낯선 분께 추천하는 덱이에요. 덱을 누르면 배치와 아이템, 진행 순서가 나와요."
    },
    mate: {
      title: "메이트 추천 덱",
      desc: "게임은 알고, 이번 시즌 강한 덱이 궁금한 분을 위한 덱 목록이에요. 덱을 누르면 배치와 아이템, 진행 순서가 나와요."
    }
  };

  const byId = {};
  champData.champions.forEach(function (c) { byId[c.id] = c; });
  const itemById = {};
  const itemsData = window.METTY_ITEMS || {};
  (itemsData.items || []).concat(itemsData.components || []).forEach(function (it) { itemById[it.id] = it; });

  // ---------- 주소에서 코스 읽기 ----------
  const params = new URLSearchParams(location.search);
  const course = COURSES[params.get("course")] ? params.get("course") : "beginner";
  const decks = deckData.decks.filter(function (d) {
    return d.course.indexOf(course) !== -1 && byId[d.carry];
  });

  document.title = COURSES[course].title + " - Metty";
  document.getElementById("decks-title").textContent = COURSES[course].title;
  document.getElementById("decks-desc").textContent = COURSES[course].desc;
  document.getElementById("decks-patch").textContent = "19시즌 · 패치 " + deckData.patch;
  document.getElementById("decks-example").hidden = !decks.some(function (d) { return d.example; });
  document.querySelectorAll(".course-tab").forEach(function (tab) {
    const on = tab.dataset.course === course;
    tab.classList.toggle("on", on);
    tab.setAttribute("aria-current", on ? "page" : "false");
  });

  // ---------- 육각형 챔피언 그림 ----------
  function hexFace(c, className) {
    const hex = document.createElement("span");
    hex.className = className + " cost-" + c.cost;
    const inner = document.createElement("span");
    inner.className = "hex-in";
    inner.appendChild(G.portrait(c));
    hex.appendChild(inner);
    if (c.unlock) hex.appendChild(G.lockBadge("hex-lock"));
    return hex;
  }

  // ---------- 티어별 덱 줄 ----------
  let selectedId = null;
  TIERS.forEach(function (tier) {
    const list = decks.filter(function (d) { return d.tier === tier; });
    if (!list.length) return;
    const row = document.createElement("section");
    row.className = "tier-row tier-" + tier.toLowerCase();
    row.dataset.tier = tier;

    const mark = document.createElement("h2");
    mark.className = "tier-mark";
    mark.textContent = tier;
    mark.setAttribute("aria-label", tier + " 티어");

    const ul = document.createElement("div");
    ul.className = "tier-decks";
    list.forEach(function (d) {
      const c = byId[d.carry];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deck-tile";
      btn.dataset.id = d.id;
      btn.title = d.name + " · " + d.difficulty + " · " + d.style;
      btn.appendChild(hexFace(c, "deck-hex"));
      const name = document.createElement("span");
      name.className = "deck-tile-name";
      name.textContent = d.name;
      btn.appendChild(name);
      const diff = document.createElement("span");
      diff.className = "diff diff-" + diffKey(d.difficulty);
      diff.textContent = d.difficulty;
      btn.appendChild(diff);
      btn.addEventListener("click", function () { select(d.id, true); });
      ul.appendChild(btn);
    });

    row.append(mark, ul);
    rowsEl.appendChild(row);
  });

  function diffKey(text) {
    return text === "쉬움" ? "easy" : text === "보통" ? "normal" : "hard";
  }

  // ---------- S·A·B·C 버튼 ----------
  const chips = document.querySelectorAll(".tier-chips .chip");
  const emptyEl = document.getElementById("decks-empty");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      const t = chip.dataset.tier;
      let shown = 0;
      rowsEl.querySelectorAll(".tier-row").forEach(function (row) {
        const on = t === "all" || row.dataset.tier === t;
        row.hidden = !on;
        if (on) shown++;
      });
      emptyEl.hidden = shown > 0;
    });
  });

  // ---------- 덱 상세 ----------
  const ROWS = 4;
  const COLS = 7;
  const detailEl = document.getElementById("deck-detail");
  const boardEl = document.getElementById("deck-board");

  function select(id, scroll) {
    const d = decks.find(function (x) { return x.id === id; });
    if (!d) return;
    selectedId = id;
    rowsEl.querySelectorAll(".deck-tile").forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.id === id);
      b.setAttribute("aria-pressed", String(b.dataset.id === id));
    });
    history.replaceState(null, "", "?course=" + course + "#" + id);

    detailEl.hidden = false;
    const tierEl = document.getElementById("detail-tier");
    tierEl.textContent = d.tier;
    tierEl.className = "tier-mark tier-" + d.tier.toLowerCase();
    document.getElementById("detail-name").textContent = d.name;

    const tags = document.getElementById("detail-tags");
    tags.replaceChildren();
    [["diff diff-" + diffKey(d.difficulty), d.difficulty], ["deck-tag", d.style]]
      .concat(d.example ? [["deck-tag is-example", "예시"]] : [])
      .forEach(function (t) {
        const s = document.createElement("span");
        s.className = t[0];
        s.textContent = t[1];
        tags.appendChild(s);
      });

    document.getElementById("detail-summary").textContent = d.summary;
    const stepsEl = document.getElementById("detail-steps");
    stepsEl.replaceChildren();
    d.steps.forEach(function (s) {
      const li = document.createElement("li");
      li.textContent = s;
      stepsEl.appendChild(li);
    });

    drawBoard(d);
    window.MettyTraitPanel.render(
      document.getElementById("trait-list"),
      document.getElementById("traits-empty"),
      d.units.map(function (u) { return u.id; })
    );

    if (scroll) detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function drawBoard(d) {
    const at = {};
    d.units.forEach(function (u) { if (byId[u.id]) at[u.cell] = u; });
    boardEl.replaceChildren();
    for (let r = 0; r < ROWS; r++) {
      const rowEl = document.createElement("div");
      rowEl.className = "board-row" + (r % 2 ? " is-shifted" : "");
      for (let col = 0; col < COLS; col++) {
        const u = at[r * COLS + col];
        const cell = document.createElement("div");
        cell.className = "deck-cell";
        if (!u) {
          const hex = document.createElement("span");
          hex.className = "hex";
          cell.appendChild(hex);
        } else {
          const c = byId[u.id];
          cell.title = G.label(c) + " · " + u.star + "성 목표";
          const hex = hexFace(c, "hex is-filled");
          const name = document.createElement("span");
          name.className = "hex-name";
          name.textContent = c.name;
          hex.appendChild(name);
          cell.appendChild(hex);

          const stars = document.createElement("span");
          stars.className = "deck-stars star-" + u.star;
          stars.textContent = "★".repeat(u.star);
          stars.setAttribute("aria-label", u.star + "성");
          cell.appendChild(stars);

          if (u.items && u.items.length) {
            const items = document.createElement("span");
            items.className = "deck-items";
            u.items.forEach(function (itemId) {
              const it = itemById[itemId];
              if (!it) return;
              const img = document.createElement("img");
              img.src = it.icon;
              img.alt = it.name;
              img.title = it.name;
              items.appendChild(img);
            });
            cell.appendChild(items);
          }
        }
        rowEl.appendChild(cell);
      }
      boardEl.appendChild(rowEl);
    }
  }

  // 배치툴로 옮기기: 배치툴이 쓰는 저장 자리에 이 덱 배치를 넣고 배치툴을 열어요
  document.getElementById("detail-builder").addEventListener("click", function (e) {
    const d = decks.find(function (x) { return x.id === selectedId; });
    if (!d) return;
    e.preventDefault();
    const board = new Array(ROWS * COLS).fill(null);
    d.units.forEach(function (u) { if (byId[u.id] && u.cell >= 0 && u.cell < board.length) board[u.cell] = u.id; });
    store.set("metty-builder-19", board);
    location.href = this.href;
  });

  // 주소에 #덱이름 이 있으면 그 덱을, 없으면 맨 위 덱을 먼저 보여줘요
  const first = TIERS.map(function (t) { return decks.find(function (d) { return d.tier === t; }); }).filter(Boolean)[0];
  const fromHash = decodeURIComponent(location.hash.slice(1));
  if (decks.some(function (d) { return d.id === fromHash; })) select(fromHash, true);
  else if (first) select(first.id, false);
})();
