// 배치툴
// 챔피언 데이터: data/champions.js (window.METTY_CHAMPIONS)
// 배치 저장: js/storage.js (window.MettyStorage)
//
// 사용법
// - 아래 챔피언을 누르면 보드의 빈칸에 들어가요.
// - 챔피언을 끌어서 원하는 칸에 놓을 수 있어요. 보드 안에서 끌면 자리를 바꿔요.
// - 보드에 놓인 챔피언을 누르거나(오른쪽 클릭도 돼요) 챔피언 목록으로 끌어내면 빠져요.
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

  function iconSrc(c) { return root + "image/champions-19/" + c.id + ".png"; }
  function label(c) { return c.tag ? c.name + " (" + c.tag + ")" : c.name; }

  function portrait(c) {
    const img = document.createElement("img");
    img.src = iconSrc(c);
    img.alt = "";
    img.draggable = false;
    img.onerror = function () {
      const span = document.createElement("span");
      span.className = "portrait-fallback";
      span.textContent = c.name.slice(0, 2);
      img.replaceWith(span);
    };
    return img;
  }

  // ---------- 1. 챔피언 목록 (코스트별 가로줄) ----------
  data.costs.forEach(function (cost) {
    const list = data.champions.filter(function (c) { return c.cost === cost; });
    if (!list.length) return;

    const row = document.createElement("div");
    row.className = "pool-row cost-" + cost;
    row.innerHTML =
      '<div class="pool-label" title="' + cost + '골드로 사는 챔피언">' +
      '<span class="coin" aria-hidden="true"></span><b>' + cost + "</b>" +
      '<span class="sr-only">코스트</span></div>';

    const grid = document.createElement("div");
    grid.className = "pool-list";
    list.forEach(function (c) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "champ";
      btn.dataset.id = c.id;
      btn.dataset.name = c.name;
      btn.dataset.unlock = c.unlock ? "1" : "";
      btn.title = label(c) + " · " + cost + "코스트" + (c.unlock ? " · 해금 챔피언" : "");
      btn.draggable = true;
      const face = document.createElement("span");
      face.className = "champ-face";
      face.appendChild(portrait(c));
      if (c.tag) {
        const tag = document.createElement("span");
        tag.className = "champ-tag";
        tag.textContent = c.tag === "True Damage" ? "TD" : c.tag;
        face.appendChild(tag);
      }
      const name = document.createElement("span");
      name.className = "champ-name";
      name.textContent = c.name;
      btn.append(face, name);

      btn.addEventListener("click", function () { placeInEmpty(c.id); });
      btn.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/plain", JSON.stringify({ id: c.id }));
        e.dataTransfer.effectAllowed = "copy";
      });
      grid.appendChild(btn);
    });

    row.appendChild(grid);
    poolEl.appendChild(row);
  });

  // 이름 검색 + 종류(전체 / 기본 / 해금) 고르기
  const search = document.getElementById("pool-search");
  const emptyMsg = document.getElementById("pool-empty");
  const chips = document.querySelectorAll(".pool-filter .chip");
  let kind = "all";

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      kind = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      filterPool();
    });
  });
  search.addEventListener("input", filterPool);

  function filterPool() {
    const q = search.value.replace(/\s/g, "");
    let shown = 0;
    poolEl.querySelectorAll(".pool-row").forEach(function (row) {
      let rowShown = 0;
      row.querySelectorAll(".champ").forEach(function (btn) {
        const isUnlock = btn.dataset.unlock === "1";
        const kindHit = kind === "all" || (kind === "unlock") === isUnlock;
        const hit = kindHit && (!q || btn.dataset.name.replace(/\s/g, "").indexOf(q) !== -1);
        btn.hidden = !hit;
        if (hit) rowShown++;
      });
      row.hidden = rowShown === 0;
      shown += rowShown;
    });
    emptyMsg.hidden = shown !== 0;
  }

  // 목록 쪽으로 끌어 놓으면 보드에서 빠져요
  poolEl.addEventListener("dragover", function (e) {
    if (dragFrom !== null) e.preventDefault();
  });
  poolEl.addEventListener("drop", function (e) {
    if (dragFrom === null) return;
    e.preventDefault();
    board[dragFrom] = null;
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
          // 보드 안에서 옮기기: 두 칸을 맞바꿔요
          const t = board[index];
          board[index] = board[dragFrom];
          board[dragFrom] = t;
          dragFrom = null;
        } else {
          let payload = null;
          try { payload = JSON.parse(e.dataTransfer.getData("text/plain")); } catch (err) { /* 무시 */ }
          if (payload && byId[payload.id]) board[index] = payload.id;
        }
        update();
      });
      cell.addEventListener("click", function () {
        if (!board[index]) return;
        board[index] = null;
        update();
      });
      cell.addEventListener("contextmenu", function (e) {
        if (!board[index]) return;
        e.preventDefault();
        board[index] = null;
        update();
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
        const name = document.createElement("span");
        name.className = "hex-name";
        name.textContent = c.name;
        cell.append(inner, name);
      }
    });
    const n = board.filter(Boolean).length;
    countEl.textContent = n;
    store.set(SAVE_KEY, board);
  }

  document.getElementById("board-reset").addEventListener("click", function () {
    board = new Array(ROWS * COLS).fill(null);
    update();
  });

  update();
})();
