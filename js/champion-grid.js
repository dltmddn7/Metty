// 챔피언 목록 (코스트별) — 공용
// 배치툴(builder.html)과 챔피언 페이지(champions.html)가 같이 써요.
// 챔피언 데이터: data/champions.js (window.METTY_CHAMPIONS)
//
// 쓰는 법
//   MettyChampionGrid.render(목록칸, { onPick: function (c) {...}, draggable: true });
//   MettyChampionGrid.bindFilter({ pool, search, chips, empty });
window.MettyChampionGrid = (function () {
  const data = window.METTY_CHAMPIONS;
  const root = document.body.dataset.root || "";

  function iconSrc(c) { return root + "image/챔피언/champions-19/" + c.id + ".png"; }
  function label(c) { return c.tag ? c.name + " (" + c.tag + ")" : c.name; }

  // 챔피언 그림. 못 불러오면 이름 앞 두 글자를 대신 보여줘요.
  function portrait(c) {
    const img = document.createElement("img");
    img.src = iconSrc(c);
    img.alt = "";
    img.draggable = false;
    img.loading = "lazy";
    img.onerror = function () {
      const span = document.createElement("span");
      span.className = "portrait-fallback";
      span.textContent = c.name.slice(0, 2);
      img.replaceWith(span);
    };
    return img;
  }

  // 해금 챔피언 자물쇠 표시 (그림 밖에 따로 달아야 할 때)
  function lockBadge(className) {
    const lock = document.createElement("span");
    lock.className = className;
    lock.title = "해금 챔피언";
    lock.innerHTML =
      '<svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">' +
      '<path fill="currentColor" d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7h1zm2 0h4V5a2 2 0 0 0-4 0v2z"/></svg>';
    return lock;
  }

  // 새로 바꾼 깨끗한 그림(cleanIcon)에는 자물쇠가 없어서, 해금 챔피언이면 자물쇠를 따로 그려 넣어요
  function addLock(face, c) {
    if (c.unlock && c.cleanIcon && !face.querySelector(".champ-lock")) face.appendChild(lockBadge("champ-lock"));
  }

  // 챔피언 칸 하나: 그림 전체 + 아래쪽 이름 띠 (해금 챔피언 자물쇠는 그림에 들어 있어요)
  function tile(c, opts) {
    const el = document.createElement(opts.onPick ? "button" : "div");
    if (opts.onPick) el.type = "button";
    el.className = "champ";
    el.dataset.id = c.id;
    el.dataset.name = c.name;
    el.dataset.unlock = c.unlock ? "1" : "";
    el.title = label(c) + " · " + c.cost + "코스트" + (c.unlock ? " · 해금 챔피언" : "");
    el.setAttribute("aria-label", label(c));

    const face = document.createElement("span");
    face.className = "champ-face";
    face.appendChild(portrait(c));
    addLock(face, c);
    if (c.tag) {
      const tag = document.createElement("span");
      tag.className = "champ-tag";
      tag.textContent = c.tag === "True Damage" ? "TD" : c.tag;
      face.appendChild(tag);
    }
    // 이름 띠가 그림 속에 찍힌 이름 글자도 가려줘요
    const name = document.createElement("span");
    name.className = "champ-name";
    name.textContent = c.name;
    face.appendChild(name);
    el.appendChild(face);

    if (opts.onPick) el.addEventListener("click", function () { opts.onPick(c); });
    if (opts.draggable) {
      el.draggable = true;
      el.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/plain", JSON.stringify({ id: c.id }));
        e.dataTransfer.effectAllowed = "copy";
      });
    }
    return el;
  }

  // 코스트별 묶음: 위에 "● 1코스트 15명", 아래에 챔피언을 가로로
  function render(poolEl, opts) {
    opts = opts || {};
    data.costs.forEach(function (cost) {
      const list = data.champions.filter(function (c) { return c.cost === cost; });
      if (!list.length) return;

      const row = document.createElement("div");
      row.className = "pool-row cost-" + cost;
      row.dataset.cost = cost;
      row.innerHTML =
        '<h3 class="pool-title" title="' + cost + '골드로 사는 챔피언">' +
        '<span class="coin" aria-hidden="true"></span>' + cost + "코스트" +
        '<span class="pool-count">' + list.length + "명</span></h3>";

      const grid = document.createElement("div");
      grid.className = "pool-list";
      list.forEach(function (c) { grid.appendChild(tile(c, opts)); });
      row.appendChild(grid);
      poolEl.appendChild(row);
    });
  }

  // 이름 검색 + 종류(전체 / 기본 / 해금) 고르기
  // costChips 를 넘기면 코스트 버튼도 써요: 누른 코스트 줄만 보여요 (이름을 검색하는 동안은 모든 코스트에서 찾아요)
  function bindFilter(els) {
    let kind = "all";
    const chips = Array.prototype.slice.call(els.chips || []);
    const costChips = Array.prototype.slice.call(els.costChips || []);
    const pressedCost = costChips.find(function (c) { return c.getAttribute("aria-pressed") === "true"; });
    let cost = pressedCost ? pressedCost.dataset.cost : "all";

    function apply() {
      const q = els.search ? els.search.value.replace(/\s/g, "") : "";
      let shown = 0;
      els.pool.querySelectorAll(".pool-row").forEach(function (row) {
        if (!q && cost !== "all" && row.dataset.cost !== cost) { row.hidden = true; return; }
        let rowShown = 0;
        row.querySelectorAll(".champ").forEach(function (el) {
          const isUnlock = el.dataset.unlock === "1";
          const kindHit = kind === "all" || (kind === "unlock") === isUnlock;
          const hit = kindHit && (!q || el.dataset.name.replace(/\s/g, "").indexOf(q) !== -1);
          el.hidden = !hit;
          if (hit) rowShown++;
        });
        row.hidden = rowShown === 0;
        // 코스트 옆 인원수도 지금 보이는 챔피언 수로
        const countEl = row.querySelector(".pool-count");
        if (countEl) countEl.textContent = rowShown + "명";
        shown += rowShown;
      });
      if (els.empty) els.empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        kind = chip.dataset.filter;
        chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        apply();
      });
    });
    costChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        cost = chip.dataset.cost;
        costChips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        apply();
      });
    });
    if (els.search) els.search.addEventListener("input", apply);
    apply(); // 처음 고른 코스트로 바로 보여줘요
  }

  return { data: data, iconSrc: iconSrc, label: label, portrait: portrait, lockBadge: lockBadge, addLock: addLock, render: render, bindFilter: bindFilter };
})();
