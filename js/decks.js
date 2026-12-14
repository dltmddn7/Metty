// 추천 덱 페이지
// 덱 데이터: data/decks.js (window.METTY_DECKS)
//
// - 초보자 추천 덱(course 에 "beginner" 가 들어간 덱)을 보여줘요.
// - S·A·B·C 버튼을 누르면 그 티어 덱만 보여요.
// - 덱을 누르면 아래에 머리줄(시너지·완성 챔피언) + 탭 3개(빠른 시작 / 유닛 & 아이템 / 시너지 & 설명)가 나와요.
(function () {
  const deckData = window.METTY_DECKS;
  const champData = window.METTY_CHAMPIONS;
  const G = window.MettyChampionGrid;
  const rowsEl = document.getElementById("tier-rows");
  if (!deckData || !champData || !rowsEl) return;

  const TIERS = ["S", "A", "B", "C"];
  const COURSE = {
    id: "beginner",
    title: "초보자 추천 덱",
    desc: "롤체가 처음이거나 19시즌이 낯선 분께 추천하는 덱이에요. 덱을 누르면 빌드업과 완성 배치가 나와요."
  };

  const byId = {};
  champData.champions.forEach(function (c) { byId[c.id] = c; });
  const itemById = {};
  const itemsData = window.METTY_ITEMS || {};
  (itemsData.items || []).concat(itemsData.components || []).forEach(function (it) { itemById[it.id] = it; });

  // ---------- 초보자 추천 덱만 고르기 ----------
  const course = COURSE.id;
  const decks = deckData.decks.filter(function (d) {
    return d.course.indexOf(course) !== -1 && byId[d.carry];
  });

  document.title = COURSE.title + " - Metty";
  document.getElementById("decks-title").textContent = COURSE.title;
  document.getElementById("decks-desc").textContent = COURSE.desc;
  document.getElementById("decks-patch").textContent = "19시즌 · 패치 " + deckData.patch;
  document.getElementById("decks-example").hidden = !decks.some(function (d) { return d.example; });

  // ---------- 네모 챔피언 얼굴 (챔피언 페이지와 같은 모양) ----------
  // 그림 아래쪽 이름 글자는 이름 띠가 가려요. 해금 챔피언 자물쇠는 그림에 들어 있어요.
  function squareFace(c) {
    const face = document.createElement("span");
    face.className = "champ-face cost-" + c.cost;
    face.appendChild(G.portrait(c));
    G.addLock(face, c);
    const name = document.createElement("span");
    name.className = "champ-name";
    name.textContent = c.name;
    face.appendChild(name);
    return face;
  }

  // ---------- 육각형 챔피언 얼굴 (티어 줄의 덱 칸) ----------
  // 바깥 육각형(코스트 색) 안에 그림 육각형을 겹쳐서 얇은 테두리처럼 보여요.
  // 해금 자물쇠는 육각형 밖에 달아야 잘리지 않아요.
  function hexFace(c) {
    const wrap = document.createElement("span");
    wrap.className = "deck-hex cost-" + c.cost;
    const frame = document.createElement("span");
    frame.className = "deck-hex-frame";
    frame.appendChild(G.portrait(c));
    wrap.appendChild(frame);
    G.addLock(wrap, c);
    return wrap;
  }

  // ---------- 티어별 덱 줄 ----------

  // 이 코스에 덱이 하나도 없으면 안내 문구
  if (!decks.length) {
    const empty = document.createElement("p");
    empty.className = "decks-empty";
    empty.textContent = "추천 덱을 새로 준비하고 있어요. 조금만 기다려 주세요.";
    rowsEl.appendChild(empty);
  }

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
      btn.title = d.name + " (" + c.name + ") · " + d.difficulty + " · " + d.style;
      btn.appendChild(hexFace(c));
      const name = document.createElement("span");
      name.className = "deck-tile-name";
      name.textContent = d.name;
      btn.appendChild(name);
      const diff = document.createElement("span");
      diff.className = "diff diff-" + diffKey(d.difficulty);
      diff.textContent = d.difficulty;
      btn.appendChild(diff);
      // 같은 덱을 다시 누르면 설명이 닫혀요
      btn.addEventListener("click", function () {
        if (selectedId === d.id) closeDetail();
        else select(d.id, true);
      });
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
      // 티어를 바꾸면 열려 있던 덱 설명은 닫아요 (숨은 줄 밑에 설명만 남지 않게)
      if (selectedId) closeDetail();
      const t = chip.dataset.tier;
      let shown = 0;
      // 고른 티어만 선명하게, 나머지 티어 줄은 지우지 않고 흐리게 보여줘요
      rowsEl.querySelectorAll(".tier-row").forEach(function (row) {
        const on = t === "all" || row.dataset.tier === t;
        row.classList.toggle("is-dim", !on);
        if (on) shown++;
      });
      emptyEl.hidden = shown > 0;
    });
  });

  // ---------- 덱 상세 ----------
  const ROWS = 4; // 보드 줄 수
  const COLS = 7; // 보드 한 줄 칸 수 (data/decks.js 의 cell 번호 기준)
  const detailEl = document.getElementById("deck-detail");
  const TP = window.MettyTraitPanel;
  const root = document.body.dataset.root || ""; // 페이지에서 Metty 폴더까지 (예: "../../")

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    return e;
  }

  // 아이템 그림 하나
  function itemImg(it, className) {
    const img = el("img", className);
    img.src = it.icon;
    img.alt = it.name;
    img.title = it.name;
    return img;
  }

  // 아이템 재료 그림들 (완성 아이템의 from)
  function recipeEl(it) {
    const box = el("span", "recipe");
    (it.from || []).forEach(function (id) {
      const part = itemById[id];
      if (part) box.appendChild(itemImg(part, "recipe-img"));
    });
    return box;
  }

  let selectedId = null; // 지금 설명이 열려 있는 덱 (없으면 null)

  function markTiles(id) {
    rowsEl.querySelectorAll(".deck-tile").forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.id === id);
      b.setAttribute("aria-pressed", String(b.dataset.id === id));
    });
  }

  // 설명 닫기: 덱 표시를 지우고 주소 끝 #덱이름 도 지워요
  function closeDetail() {
    selectedId = null;
    markTiles(null);
    detailEl.hidden = true;
    history.replaceState(null, "", "?course=" + course);
  }

  function select(id, scroll) {
    const d = decks.find(function (x) { return x.id === id; });
    if (!d) return;
    selectedId = id;
    markTiles(id);
    history.replaceState(null, "", "?course=" + course + "#" + id);
    // 설명을 누른 덱이 있는 티어 줄 바로 밑으로 옮겨요
    const row = rowsEl.querySelector('.tier-row[data-tier="' + d.tier + '"]');
    if (row) row.after(detailEl);
    detailEl.hidden = false;

    drawHead(d);
    drawLevels(d);
    drawPair(d);
    drawLevelUp(d);
    drawItemPriority(d);
    // 레벨별 챔피언 · 레벨업 · 아이템 순서가 하나도 없으면 아래 칸을 통째로 숨겨요
    const hasLevels = !!(d.levels && d.levels.length);
    const startGrid = detailEl.querySelector(".start-grid");
    startGrid.classList.toggle("no-levels", !hasLevels);
    startGrid.hidden = !hasLevels && !(d.levelUp || []).length && !(d.itemPriority || []).length;
    drawUnitRows(d);

    TP.render(
      document.getElementById("trait-list"),
      document.getElementById("traits-empty"),
      d.units.map(function (u) { return u.id; })
    );
    document.getElementById("detail-summary").textContent = d.summary;
    const stepsEl = document.getElementById("detail-steps");
    stepsEl.replaceChildren();
    d.steps.forEach(function (s) { stepsEl.appendChild(el("li", "", s)); });

    // 누른 티어 줄이 화면 맨 위에 오게 해서, 덱 줄과 설명이 같이 보여요
    if (scroll) (row || detailEl).scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- 머리줄: 티어 · 이름 · 태그 · 시너지 칩 · 완성 챔피언 ----------
  function drawHead(d) {
    const tierEl = document.getElementById("detail-tier");
    tierEl.textContent = d.tier;
    tierEl.className = "tier-mark tier-" + d.tier.toLowerCase();
    detailEl.querySelector(".deck-card").className = "deck-card tier-" + d.tier.toLowerCase();
    document.getElementById("detail-name").textContent = d.name;

    const tags = document.getElementById("detail-tags");
    tags.replaceChildren();
    [["diff diff-" + diffKey(d.difficulty), d.difficulty], ["deck-tag", d.style]]
      .concat(d.must ? [["deck-tag is-must", "필수 조건 있음"]] : [])
      .concat(d.example ? [["deck-tag is-example", "예시"]] : [])
      .forEach(function (t) { tags.appendChild(el("span", t[0], t[1])); });

    // 켜지는 시너지만 칩으로
    // (data/traits.js 에 단계 숫자가 아직 없으면 2명 이상인 시너지를 보여줘요)
    const chips = document.getElementById("detail-trait-chips");
    chips.replaceChildren();
    TP.compute(d.units.map(function (u) { return u.id; }))
      .filter(function (r) { return r.bp.length ? r.tier > 0 : r.count >= 2; })
      .forEach(function (r) {
        const li = el("li", "trait-chip");
        li.title = r.name + " " + r.count + " · " + r.members.join(", ");
        li.append(TP.iconEl(r.name), el("b", "", r.count));
        chips.appendChild(li);
      });

    const unitsEl = document.getElementById("detail-units");
    unitsEl.replaceChildren();
    sortedUnits(d).forEach(function (u) { unitsEl.appendChild(unitCard(u)); });
  }

  // 왼쪽(앞줄)부터, 같은 줄이면 왼쪽 칸부터
  function sortedUnits(d) {
    return d.units.filter(function (u) { return byId[u.id]; })
      .slice()
      .sort(function (a, b) { return a.cell - b.cell; });
  }

  // 별 → 얼굴 → 아이템
  function unitCard(u) {
    const c = byId[u.id];
    const card = el("div", "unit");
    card.title = G.label(c) + " · " + u.star + "성 목표";
    const stars = el("span", "unit-stars star-" + u.star, "★".repeat(u.star));
    stars.setAttribute("aria-label", u.star + "성 목표");
    card.appendChild(stars);
    card.appendChild(squareFace(c));
    const items = el("span", "unit-items");
    (u.items || []).forEach(function (itemId) {
      if (itemById[itemId]) items.appendChild(itemImg(itemById[itemId]));
    });
    card.appendChild(items);
    return card;
  }

  // ---------- 탭 1: 레벨별 챔피언 ----------
  function drawLevels(d) {
    const box = document.getElementById("detail-levels");
    box.replaceChildren();
    const levels = d.levels || [];
    if (!levels.length) {
      // 레벨별 챔피언을 아직 안 적은 덱은 이 칸을 숨겨요 (빌드업 → 완성 배치가 대신 보여요)
      box.closest(".levels").hidden = true;
      return;
    }
    box.closest(".levels").hidden = false;
    let before = null; // 첫 레벨은 "새로" 표시를 하지 않아요
    levels.forEach(function (lv) {
      const row = el("div", "level-row");
      row.appendChild(el("span", "level-label", "레벨 " + lv.level));
      const faces = el("div", "level-faces");
      lv.units.forEach(function (id) {
        const c = byId[id];
        if (!c) return;
        const isNew = before !== null && before.indexOf(id) === -1;
        const wrap = el("span", "level-unit" + (isNew ? " is-new" : ""));
        wrap.title = G.label(c) + (isNew ? " · 이번 레벨에 새로 넣어요" : "");
        wrap.appendChild(squareFace(c));
        faces.appendChild(wrap);
      });
      row.appendChild(faces);
      box.appendChild(row);
      before = lv.units;
    });
  }

  // ---------- 탭 1: 빌드업 → 완성 배치 (짝으로 나란히) ----------
  // 빌드업이 없는 덱은 완성 배치만 보여줘요.
  // 배치에서 켜지는 시너지 칩 (숫자를 아는 시너지는 켜진 것만, 모르면 2명 이상)
  function traitChips(units) {
    const chips = el("ul", "trait-chips");
    TP.compute(units.map(function (u) { return u.id; }))
      .filter(function (r) { return r.bp.length ? r.tier > 0 : r.count >= 2; })
      .forEach(function (r) {
        const li = el("li", "trait-chip");
        li.title = r.name + " " + r.count + " · " + r.members.join(", ");
        li.append(TP.iconEl(r.name), el("span", "trait-chip-name", r.name), el("b", "", r.count));
        chips.appendChild(li);
      });
    return chips;
  }

  // 빌드업과 완성에 레벨(level)이 적혀 있으면 → 레벨 버튼이 달린 보드 하나로 보여줘요
  function hasLevelBoard(d) {
    return !!(d.buildup && d.buildup.level && d.buildup.units && d.buildup.units.length && d.final && d.final.level);
  }

  function drawLevelBoard(box, d) {
    const stages = [
      { level: d.buildup.level, title: d.buildup.title, note: d.buildup.note, units: d.buildup.units },
      { level: d.final.level, title: d.final.title, note: d.final.note, units: d.units }
    ];
    box.classList.add("is-single", "has-images");

    if (d.must) {
      const must = el("p", "pair-must");
      must.appendChild(el("strong", "pair-must-label", "필수"));
      must.appendChild(document.createTextNode(" " + d.must));
      box.appendChild(must);
    }

    const card = el("section", "pair-card level-card");
    const head = el("div", "pair-head");
    const label = el("span", "pair-label");
    const titles = el("div", "pair-titles");
    const title = el("h3", "pair-title");
    const note = el("p", "pair-note");
    titles.append(title, note);
    head.append(label, titles);

    const body = el("div", "level-body");
    const main = el("div", "level-main");
    const chipsSlot = el("div", "level-chips");
    const board = el("div", "board deck-board");
    main.append(chipsSlot, board);

    // 오른쪽 레벨 버튼 4~10렙: 배치가 있는 레벨만 누를 수 있어요
    const btns = el("div", "level-btns");
    btns.setAttribute("role", "group");
    btns.setAttribute("aria-label", "레벨별 배치");
    const byLevel = {};
    stages.forEach(function (s) { byLevel[s.level] = s; });
    for (let lv = 4; lv <= 10; lv++) {
      const b = el("button", "level-btn", lv + "렙");
      b.type = "button";
      b.dataset.level = lv;
      if (!byLevel[lv]) { b.disabled = true; b.title = "이 레벨 배치는 따로 없어요"; }
      b.addEventListener("click", function () { show(lv); });
      btns.appendChild(b);
    }
    body.append(main, btns);
    card.append(head, body);
    box.appendChild(card);

    if (d.tip) {
      const tip = el("p", "pair-tip");
      tip.appendChild(el("strong", "pair-tip-label", "TIP"));
      tip.appendChild(document.createTextNode(" " + d.tip));
      box.appendChild(tip);
    }

    function show(lv) {
      const s = byLevel[lv];
      if (!s) return;
      const isFinal = s === stages[stages.length - 1];
      card.classList.toggle("is-final", isFinal);
      label.textContent = isFinal ? "완성" : "빌드업";
      title.textContent = s.title || lv + "레벨 배치";
      note.textContent = s.note || "";
      note.hidden = !s.note;
      chipsSlot.replaceChildren(traitChips(s.units));
      drawBoard(board, s.units);
      btns.querySelectorAll(".level-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", String(+b.dataset.level === lv));
      });
    }
    show(stages[0].level);
  }

  function drawPair(d) {
    const box = document.getElementById("build-pair");
    box.replaceChildren();
    box.classList.remove("is-single", "has-images");
    if (hasLevelBoard(d)) { drawLevelBoard(box, d); return; }
    const stages = [];
    if (d.buildup && d.buildup.units && d.buildup.units.length) {
      stages.push({ label: "빌드업", title: d.buildup.title, note: d.buildup.note, image: d.buildup.image, units: d.buildup.units, cls: "is-buildup" });
    }
    stages.push({
      label: "완성",
      title: (d.final && d.final.title) || d.name + " 완성",
      note: (d.final && d.final.note) || "",
      image: d.final && d.final.image,
      units: d.units,
      cls: "is-final"
    });
    // 꼭 해야 하는 일(must)이 있으면 배치 맨 위에 빨간 "필수" 상자로 보여줘요
    if (d.must) {
      const must = el("p", "pair-must");
      must.appendChild(el("strong", "pair-must-label", "필수"));
      must.appendChild(document.createTextNode(" " + d.must));
      box.appendChild(must);
    }
    function tipBox() {
      const tip = el("p", "pair-tip");
      tip.appendChild(el("strong", "pair-tip-label", "TIP"));
      tip.appendChild(document.createTextNode(" " + d.tip));
      return tip;
    }
    // 배치가 하나뿐인 덱은 팁을 배치 위에 보여줘요
    if (d.tip && stages.length === 1) box.appendChild(tipBox());
    box.classList.toggle("is-single", stages.length === 1);
    // 이미지가 있거나 팁·필수 상자가 있으면 위(빌드업) → 아래(완성)로 쌓아서 보여줘요
    box.classList.toggle("has-images", !!(d.tip || d.must) || stages.some(function (s) { return s.image; }));

    stages.forEach(function (s, i) {
      if (i > 0) {
        // 빌드업 → 완성 사이에 팁이 있으면 화살표 대신 팁 상자를 보여줘요
        if (d.tip) {
          box.appendChild(tipBox());
        } else {
          const arrow = el("span", "pair-arrow", "→");
          arrow.setAttribute("aria-hidden", "true");
          box.appendChild(arrow);
        }
      }
      const card = el("section", "pair-card " + s.cls + (s.image ? " has-image" : ""));

      // 이미지가 있으면 그 이미지를 그대로 보여줘요 (제목·설명은 이미지 안에 들어 있어요)
      // 누르면 새 탭에서 원본 크기로 열려요.
      if (s.image) {
        card.appendChild(el("span", "pair-label", s.label));
        const link = el("a", "pair-image-link");
        link.href = root + encodeURI(s.image);
        link.target = "_blank";
        link.rel = "noopener";
        link.title = "크게 보기";
        const img = el("img", "pair-image");
        img.src = link.href;
        img.alt = s.title + (s.note ? " — " + s.note : "");
        img.loading = "lazy";
        link.appendChild(img);
        card.appendChild(link);
        box.appendChild(card);
        return;
      }

      const head = el("div", "pair-head");
      head.appendChild(el("span", "pair-label", s.label));
      const titles = el("div", "pair-titles");
      titles.appendChild(el("h3", "pair-title", s.title));
      if (s.note) titles.appendChild(el("p", "pair-note", s.note));
      head.appendChild(titles);
      card.appendChild(head);

      // 이 배치에서 2명 이상 모인 시너지 (숫자를 아는 시너지는 켜진 것만)
      card.appendChild(traitChips(s.units));

      const board = el("div", "board deck-board");
      drawBoard(board, s.units);
      card.appendChild(board);
      box.appendChild(card);
    });
  }

  // 작은 육각형 보드 하나 그리기 (위 두 줄이 앞줄)
  function drawBoard(boardEl, units) {
    const at = {};
    units.forEach(function (u) { if (byId[u.id]) at[u.cell] = u; });
    boardEl.replaceChildren();
    for (let r = 0; r < ROWS; r++) {
      const rowEl = el("div", "board-row" + (r % 2 ? " is-shifted" : ""));
      for (let col = 0; col < COLS; col++) {
        const u = at[r * COLS + col];
        const hex = el("span", "hex");
        if (u) {
          const c = byId[u.id];
          hex.className = "hex is-filled cost-" + c.cost;
          hex.title = G.label(c) + " · " + u.star + "성 목표";
          const inner = el("span", "hex-in");
          inner.appendChild(G.portrait(c));
          hex.appendChild(inner);
          if (c.unlock) hex.appendChild(G.lockBadge("hex-lock"));
          if (u.star > 1) hex.appendChild(el("span", "hex-stars star-" + u.star, "★".repeat(u.star)));
          hex.appendChild(el("span", "hex-name", c.name));
          // 챔피언이 든 아이템 (칸 아래쪽에 작게)
          const its = (u.items || []).filter(function (id) { return itemById[id]; });
          if (its.length) {
            const box = el("span", "hex-items");
            its.forEach(function (id) {
              const slot = el("span", "hex-item");
              slot.appendChild(itemImg(itemById[id]));
              box.appendChild(slot);
            });
            hex.appendChild(box);
          }
        }
        rowEl.appendChild(hex);
      }
      boardEl.appendChild(rowEl);
    }
  }

  // ---------- 탭 1: 레벨업 타이밍 ----------
  function drawLevelUp(d) {
    const list = document.getElementById("detail-levelup");
    list.replaceChildren();
    (d.levelUp || []).forEach(function (x) {
      const li = el("li", "levelup-step");
      li.append(el("span", "levelup-level", "레벨 " + x.level), el("b", "levelup-round", x.round));
      list.appendChild(li);
    });
    list.closest("section").hidden = !(d.levelUp || []).length;
  }

  // ---------- 탭 1: 아이템 우선순위 (재료도 함께) ----------
  function drawItemPriority(d) {
    const list = document.getElementById("detail-items");
    list.replaceChildren();
    const count = {};
    d.units.forEach(function (u) { (u.items || []).forEach(function (i) { count[i] = (count[i] || 0) + 1; }); });
    (d.itemPriority || []).forEach(function (id) {
      const it = itemById[id];
      if (!it) return;
      const li = el("li", "priority-item");
      li.title = it.name;
      const main = el("span", "priority-main");
      main.appendChild(itemImg(it, "priority-img"));
      if (count[id] > 1) main.appendChild(el("span", "priority-count", "x" + count[id]));
      li.append(main, recipeEl(it));
      list.appendChild(li);
    });
    list.closest("section").hidden = !(d.itemPriority || []).length;
  }

  // ---------- 탭 2: 챔피언마다 아이템 ----------
  function drawUnitRows(d) {
    const list = document.getElementById("detail-unit-rows");
    list.replaceChildren();
    // 아이템을 받는 챔피언 먼저, 그다음 코스트 높은 순
    d.units.filter(function (u) { return byId[u.id]; }).slice().sort(function (a, b) {
      return (b.items || []).length - (a.items || []).length || byId[b.id].cost - byId[a.id].cost;
    }).forEach(function (u) {
      const c = byId[u.id];
      const li = el("li", "unit-row");
      li.appendChild(squareFace(c));

      const info = el("div", "unit-info");
      const name = el("p", "unit-name", G.label(c));
      name.appendChild(el("span", "unit-stars star-" + u.star, " " + "★".repeat(u.star)));
      info.append(name, el("p", "unit-meta", c.cost + "코스트 · " + c.traits.join(", ")));
      li.appendChild(info);

      const items = el("ul", "unit-item-list");
      if (!(u.items || []).length) {
        items.appendChild(el("li", "unit-item-none", "아이템 없어도 돼요"));
      }
      (u.items || []).forEach(function (id) {
        const it = itemById[id];
        if (!it) return;
        const row = el("li", "unit-item");
        row.appendChild(itemImg(it, "unit-item-img"));
        const text = el("span", "unit-item-text");
        text.append(el("b", "", it.name));
        // 능력치 한 줄 (예: 공격력 +15% · 체력 +150)
        if (it.stats && it.stats.length) text.appendChild(el("span", "unit-item-stats", it.stats.join(" · ")));
        text.appendChild(recipeEl(it));
        row.appendChild(text);
        items.appendChild(row);
      });
      li.appendChild(items);
      list.appendChild(li);
    });
  }

  // ---------- 탭 바꾸기 ----------
  const tabs = detailEl.querySelectorAll(".deck-tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
      detailEl.querySelectorAll(".deck-panel").forEach(function (p) {
        p.hidden = p.dataset.panel !== tab.dataset.tab;
      });
    });
  });

  // 주소에 #덱이름 이 있으면(홈에서 덱을 눌러 들어오면) 그 덱 설명을 열어요.
  // 그냥 들어오면 설명은 닫아 두고 티어표만 보여줘요.
  const fromHash = decodeURIComponent(location.hash.slice(1));
  if (decks.some(function (d) { return d.id === fromHash; })) select(fromHash, true);
})();
