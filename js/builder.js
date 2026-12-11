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
        cell.append(inner);
        // 육각형 모양 때문에 그림 오른쪽 위 자물쇠가 잘리므로, 해금 챔피언은 자물쇠를 따로 보여줘요
        if (c.unlock) cell.append(lockBadge("hex-lock"));
        // 보드에서도 모든 챔피언 이름을 아래쪽에 작게
        const name = document.createElement("span");
        name.className = "hex-name";
        name.textContent = c.name;
        cell.append(name);
      }
    });
    const n = board.filter(Boolean).length;
    countEl.textContent = n;
    store.set(SAVE_KEY, board);
    renderTraits();
  }

  // ---------- 4. 시너지 패널 ----------
  // 같은 챔피언을 여러 칸에 놓아도 시너지는 한 번만 세요 (게임과 같아요).
  // 활성 단계 숫자: data/traits.js, 아이콘: 아이템 데이터의 "○○ 상징" 그림
  const traitListEl = document.getElementById("trait-list");
  const traitsEmptyEl = document.getElementById("traits-empty");
  const breakpoints = (window.METTY_TRAITS && window.METTY_TRAITS.breakpoints) || {};
  const traitIcon = {};
  ((window.METTY_ITEMS && window.METTY_ITEMS.items) || []).forEach(function (item) {
    if (/ 상징$/.test(item.name) && item.icon) traitIcon[item.name.replace(/ 상징$/, "")] = item.icon;
  });

  function renderTraits() {
    if (!traitListEl) return;
    const unique = [];
    board.forEach(function (id) { if (id && unique.indexOf(id) === -1) unique.push(id); });

    const members = {}; // 시너지 이름 → 그 시너지를 가진 챔피언 이름들
    unique.forEach(function (id) {
      byId[id].traits.forEach(function (t) {
        (members[t] = members[t] || []).push(byId[id].name);
      });
    });

    const rows = Object.keys(members).map(function (t) {
      const count = members[t].length;
      const bp = breakpoints[t] || [];
      let tier = 0; // 몇 번째 단계까지 켜졌는지 (0 = 안 켜짐)
      bp.forEach(function (n, i) { if (count >= n) tier = i + 1; });
      return { name: t, count: count, bp: bp, tier: tier, members: members[t] };
    });
    // 켜진 시너지 먼저 → 인원 많은 순 → 이름순
    rows.sort(function (a, b) {
      return (b.tier > 0) - (a.tier > 0) || b.count - a.count || a.name.localeCompare(b.name, "ko");
    });

    traitListEl.replaceChildren();
    traitsEmptyEl.hidden = rows.length > 0;
    rows.forEach(function (r) {
      const li = document.createElement("li");
      li.className = "trait" + (r.tier > 0 ? " is-on" : "") + (r.bp.length && !r.tier ? " is-off" : "");
      li.title = r.name + ": " + r.members.join(", ");

      const icon = document.createElement("span");
      icon.className = "trait-icon";
      if (traitIcon[r.name]) {
        const img = document.createElement("img");
        img.src = /^(https?:|data:|\/)/.test(traitIcon[r.name]) ? traitIcon[r.name] : root + traitIcon[r.name];
        img.alt = "";
        icon.appendChild(img);
      } else {
        icon.textContent = r.name.charAt(0);
      }

      const count = document.createElement("span");
      count.className = "trait-count";
      count.textContent = r.count;

      const body = document.createElement("span");
      body.className = "trait-body";
      const name = document.createElement("span");
      name.className = "trait-name";
      name.textContent = r.name;
      const steps = document.createElement("span");
      steps.className = "trait-steps";
      if (r.bp.length) {
        steps.innerHTML = r.bp.map(function (n, i) {
          return '<b class="' + (i < r.tier ? "on" : "") + '">' + n + "</b>";
        }).join(" / ");
      } else {
        steps.textContent = r.members.join(", ");
      }
      body.append(name, steps);

      li.append(icon, count, body);
      traitListEl.appendChild(li);
    });
  }

  document.getElementById("board-reset").addEventListener("click", function () {
    board = new Array(ROWS * COLS).fill(null);
    update();
  });

  update();
})();
