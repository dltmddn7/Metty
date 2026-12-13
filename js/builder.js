// 배치툴
// 챔피언 데이터: data/champions.js (window.METTY_CHAMPIONS)
// 배치 저장: js/storage.js (window.MettyStorage)
//
// 사용법
// - 아래 챔피언을 누르면 보드의 빈칸에 들어가요.
// - 챔피언을 끌어서 원하는 칸에 놓을 수 있어요. 보드 안에서 끌면 자리를 바꿔요.
// - 보드에 놓인 챔피언을 누르거나(오른쪽 클릭도 돼요) 챔피언 목록으로 끌어내면 빠져요.
// - 오른쪽 아이템을 끌어서 챔피언에 놓거나, 아이템을 누른 뒤 챔피언을 누르면 들어가요 (3개까지).
//   챔피언 밑의 작은 아이템을 누르면 빠져요. 아이템 저장: metty-builder-items-19
(function () {
  const data = window.METTY_CHAMPIONS;
  const store = window.MettyStorage;
  const boardEl = document.getElementById("board");
  const poolEl = document.getElementById("pool");

  if (!data || !boardEl || !poolEl) {
    const err = document.getElementById("builder-error");
    if (err) err.hidden = false;
    return;
  }

  const ROWS = 4;
  const COLS = 7;
  const SAVE_KEY = "metty-builder-19";
  const root = document.body.dataset.root || "";

  const byId = {};
  data.champions.forEach(function (c) { byId[c.id] = c; });

  // 보드 상태: 28칸, 칸마다 챔피언 id 또는 null
  let board = store.get(SAVE_KEY, null);
  if (!Array.isArray(board) || board.length !== ROWS * COLS) board = new Array(ROWS * COLS).fill(null);
  board = board.map(function (id) { return byId[id] ? id : null; });

  // 아이템 데이터: data/items.js (window.METTY_ITEMS)
  const itemsData = window.METTY_ITEMS || {};
  //   완성 · 재료 · 상징 · 유물 · 찬란한 (아이템 조합 페이지와 같은 분류)
  const catalog = itemsData.catalog || {};
  const ITEM_KINDS = {
    items: (itemsData.items || []).filter(function (it) { return it.id.indexOf("Emblem") === -1; }),
    components: itemsData.components || [],
    emblem: dedupe(catalog.emblem || []),
    artifact: dedupe(catalog.artifact || []),
    radiant: dedupe(catalog.radiant || [])
  };
  const itemById = {};
  Object.keys(ITEM_KINDS).forEach(function (k) { ITEM_KINDS[k].forEach(function (it) { itemById[it.id] = it; }); });
  // 아이템 그림 주소: 인터넷 주소는 그대로, 사이트 안 그림(상징)은 폴더 위치를 붙여요
  function itemIcon(it) { return /^https?:/.test(it.icon) ? it.icon : root + it.icon; }
  function dedupe(list) {
    const seen = {};
    return list.filter(function (it) { if (seen[it.id]) return false; seen[it.id] = true; return true; });
  }

  // 칸마다 넣은 아이템: 28칸 × 최대 3개 (챔피언이 옮겨지면 아이템도 같이 옮겨요)
  const MAX_ITEMS = 3;
  const ITEM_KEY = "metty-builder-items-19";
  let slots = store.get(ITEM_KEY, null);
  if (!Array.isArray(slots) || slots.length !== ROWS * COLS) slots = board.map(function () { return []; });
  slots = slots.map(function (list, i) {
    return board[i] && Array.isArray(list) ? list.filter(function (id) { return itemById[id]; }).slice(0, MAX_ITEMS) : [];
  });
  let armedItem = null; // 눌러서 고른 아이템 (다음에 누르는 챔피언에 들어가요)

  // 챔피언 그림·자물쇠·목록은 js/champion-grid.js 를 같이 써요 (챔피언 페이지와 공용)
  const G = window.MettyChampionGrid;
  const label = G.label;
  const portrait = G.portrait;
  const lockBadge = G.lockBadge;

  // ---------- 1. 챔피언 목록 (코스트별) ----------
  // 누르면 빈칸에 들어가고, 끌어서 원하는 칸에 놓을 수도 있어요.
  G.render(poolEl, { onPick: function (c) { placeInEmpty(c.id); }, draggable: true });
  G.bindFilter({
    pool: poolEl,
    search: document.getElementById("pool-search"),
    chips: document.querySelectorAll(".pool-filter .chip"),
    empty: document.getElementById("pool-empty")
  });

  // 목록 쪽으로 끌어 놓으면 보드에서 빠져요
  poolEl.addEventListener("dragover", function (e) {
    if (dragFrom !== null) e.preventDefault();
  });
  poolEl.addEventListener("drop", function (e) {
    if (dragFrom === null) return;
    e.preventDefault();
    board[dragFrom] = null;
    slots[dragFrom] = [];
    dragFrom = null;
    update();
  });

  // ---------- 2. 보드 (육각형 7칸 × 4줄) ----------
  let dragFrom = null; // 보드 안에서 끌고 있는 칸 번호

  const cells = [];
  for (let r = 0; r < ROWS; r++) {
    const rowEl = document.createElement("div");
    rowEl.className = "board-row" + (r % 2 ? " is-shifted" : "");
    for (let col = 0; col < COLS; col++) {
      const index = r * COLS + col;
      const cell = document.createElement("div");
      cell.className = "hex";
      cell.dataset.index = index;
      cell.addEventListener("dragover", function (e) {
        e.preventDefault();
        cell.classList.add("is-over");
      });
      cell.addEventListener("dragleave", function () { cell.classList.remove("is-over"); });
      cell.addEventListener("drop", function (e) {
        e.preventDefault();
        cell.classList.remove("is-over");
        if (dragFrom !== null) {
          // 보드 안에서 옮기기: 두 칸을 맞바꿔요 (아이템도 같이)
          const t = board[index];
          board[index] = board[dragFrom];
          board[dragFrom] = t;
          const s = slots[index];
          slots[index] = slots[dragFrom];
          slots[dragFrom] = s;
          dragFrom = null;
        } else {
          let payload = null;
          try { payload = JSON.parse(e.dataTransfer.getData("text/plain")); } catch (err) { /* 무시 */ }
          if (payload && payload.item) {
            giveItem(index, payload.item);
            return;
          }
          if (payload && byId[payload.id]) {
            board[index] = payload.id;
            slots[index] = [];
          }
        }
        update();
      });
      cell.addEventListener("click", function () {
        if (!board[index]) return;
        // 아이템을 골라 둔 상태면 이 챔피언에게 넣어요
        if (armedItem) {
          giveItem(index, armedItem);
          return;
        }
        removeAt(index);
      });
      cell.addEventListener("contextmenu", function (e) {
        if (!board[index]) return;
        e.preventDefault();
        removeAt(index);
      });
      cell.addEventListener("dragstart", function (e) {
        dragFrom = index;
        e.dataTransfer.setData("text/plain", JSON.stringify({ from: index }));
        e.dataTransfer.effectAllowed = "move";
      });
      cell.addEventListener("dragend", function () { dragFrom = null; });
      rowEl.appendChild(cell);
      cells.push(cell);
    }
    boardEl.appendChild(rowEl);
  }

  function removeAt(index) {
    board[index] = null;
    slots[index] = [];
    update();
  }

  // 챔피언에게 아이템 넣기 (3개까지)
  function giveItem(index, itemId) {
    const c = byId[board[index]];
    const it = itemById[itemId];
    if (!c || !it) return;
    if (slots[index].length >= MAX_ITEMS) {
      flash(c.name + "에게는 아이템을 " + MAX_ITEMS + "개까지 넣을 수 있어요.");
      return;
    }
    slots[index] = slots[index].concat(itemId);
    flash(c.name + "에게 " + it.name + "을(를) 넣었어요.");
    disarm();
    update();
  }

  function placeInEmpty(id) {
    const empty = board.indexOf(null);
    if (empty === -1) {
      flash("보드가 꽉 찼어요. 챔피언을 하나 빼고 넣어주세요.");
      return;
    }
    board[empty] = id;
    update();
  }

  // ---------- 3. 화면 다시 그리기 + 저장 ----------
  const countEl = document.getElementById("board-count");
  const msgEl = document.getElementById("board-msg");
  let msgTimer = null;

  function flash(text) {
    msgEl.textContent = text;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(function () { msgEl.textContent = ""; }, 2500);
  }

  function update() {
    cells.forEach(function (cell, i) {
      const c = byId[board[i]];
      cell.className = "hex" + (c ? " is-filled cost-" + c.cost : "");
      cell.draggable = !!c;
      cell.title = c ? label(c) + " · 누르면 빠져요" : "";
      cell.setAttribute("aria-label", c ? label(c) : "빈칸");
      cell.replaceChildren();
      if (c) {
        const inner = document.createElement("span");
        inner.className = "hex-in";
        inner.appendChild(portrait(c));
        cell.append(inner);
        // 육각형 모양 때문에 그림 오른쪽 위 자물쇠가 잘리므로, 해금 챔피언은 자물쇠를 따로 보여줘요
        if (c.unlock) cell.append(lockBadge("hex-lock"));
        // 보드에서도 모든 챔피언 이름을 아래쪽에 작게
        const name = document.createElement("span");
        name.className = "hex-name";
        name.textContent = c.name;
        cell.append(name);
        // 넣은 아이템 (누르면 빠져요)
        if (slots[i].length) {
          const row = document.createElement("span");
          row.className = "hex-items";
          slots[i].forEach(function (itemId, k) {
            const it = itemById[itemId];
            const b = document.createElement("button");
            b.type = "button";
            b.className = "hex-item";
            b.title = it.name + " · 누르면 빠져요";
            b.setAttribute("aria-label", c.name + "의 " + it.name + " 빼기");
            const img = document.createElement("img");
            img.src = itemIcon(it);
            img.alt = "";
            img.draggable = false;
            b.appendChild(img);
            b.addEventListener("click", function (e) {
              e.stopPropagation();
              slots[i] = slots[i].filter(function (_, j) { return j !== k; });
              update();
            });
            row.appendChild(b);
          });
          cell.append(row);
        }
      }
      cell.classList.toggle("is-target", !!(armedItem && c));
    });
    const n = board.filter(Boolean).length;
    countEl.textContent = n;
    store.set(SAVE_KEY, board);
    store.set(ITEM_KEY, slots);
    renderTraits();
  }

  // ---------- 4. 시너지 패널 ----------
  // 계산과 그리기는 js/trait-panel.js 에서 해요 (추천 덱 페이지와 공용)
  const traitListEl = document.getElementById("trait-list");
  const traitsEmptyEl = document.getElementById("traits-empty");
  function renderTraits() {
    window.MettyTraitPanel.render(traitListEl, traitsEmptyEl, board);
  }

  document.getElementById("board-reset").addEventListener("click", function () {
    board = new Array(ROWS * COLS).fill(null);
    slots = board.map(function () { return []; });
    disarm();
    update();
  });

  // ---------- 5. 아이템 패널 (완성 / 재료 / 상징) ----------
  const itemGridEl = document.getElementById("item-grid");
  const itemTabs = Array.prototype.slice.call(document.querySelectorAll(".item-tabs .chip"));
  let itemKind = "items";

  function renderItems() {
    if (!itemGridEl) return;
    itemGridEl.replaceChildren();
    ITEM_KINDS[itemKind].forEach(function (it) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "item-btn" + (armedItem === it.id ? " is-armed" : "");
      b.draggable = true;
      b.title = it.name + (it.stats && it.stats.length ? " · " + it.stats.join(" · ") : "");
      b.setAttribute("aria-label", it.name);
      b.setAttribute("aria-pressed", armedItem === it.id ? "true" : "false");
      const img = document.createElement("img");
      img.src = itemIcon(it);
      img.alt = "";
      img.loading = "lazy";
      img.draggable = false;
      b.appendChild(img);
      b.addEventListener("click", function () {
        if (armedItem === it.id) { disarm(); return; }
        armedItem = it.id;
        flash(it.name + " · 넣을 챔피언을 보드에서 누르세요.");
        renderItems();
        update();
      });
      b.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/plain", JSON.stringify({ item: it.id }));
        e.dataTransfer.effectAllowed = "copy";
      });
      itemGridEl.appendChild(b);
    });
  }

  function disarm() {
    if (!armedItem) return;
    armedItem = null;
    renderItems();
    update();
  }

  itemTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      itemKind = tab.dataset.kind;
      itemTabs.forEach(function (t) { t.setAttribute("aria-pressed", t === tab ? "true" : "false"); });
      renderItems();
    });
  });
  // Esc 를 누르면 고른 아이템 취소
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") disarm(); });

  renderItems();
  update();
})();
