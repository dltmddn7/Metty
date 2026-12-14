// 아이템 조합표
// 데이터는 data/items.js(window.METTY_ITEMS)에서 받아요.
// 그 파일은 어플용 폴더에서 `npm run export:html-items` 로 새로 만들 수 있어요.
(function () {
  const data = window.METTY_ITEMS;
  const matrixEl = document.getElementById("matrix");
  const detailEl = document.getElementById("detail");

  if (!data || !matrixEl) {
    const err = document.getElementById("items-error");
    if (err) err.hidden = false;
    return;
  }

  const components = data.components;
  const itemById = {};
  data.items.forEach(function (item) { itemById[item.id] = item; });
  const componentById = {};
  components.forEach(function (c) { componentById[c.id] = c; });

  let selected = null; // 고른 재료 id (없으면 null)

  // 두 재료로 만드는 완성 아이템 찾기 (순서는 상관없어요)
  function recipe(a, b) {
    const key = [a, b].sort().join("+");
    return itemById[data.recipes[key]] || null;
  }

  // 사이트 안 그림(image/...)은 페이지가 어느 폴더에 있든 찾을 수 있게 앞에 경로를 붙여요.
  // 페이지의 <body data-root="../../"> 값이 사이트 맨 위 폴더까지 가는 길이에요.
  const root = document.body.dataset.root || "";
  function resolve(src) {
    if (!src) return "";
    return /^(https?:|data:|\/)/.test(src) ? src : root + src;
  }

  // 아이콘 하나 만들기. 그림을 못 불러오면 이름 앞 글자를 대신 보여줘요.
  function icon(thing) {
    const img = document.createElement("img");
    img.src = resolve(thing.icon);
    img.alt = thing.name;
    img.loading = "lazy";
    img.onerror = function () {
      const span = document.createElement("span");
      span.className = "icon-fallback";
      span.textContent = thing.name.slice(0, 2);
      img.replaceWith(span);
    };
    return img;
  }

  function button(className, thing, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = className;
    btn.title = label || thing.name;
    btn.setAttribute("aria-label", label || thing.name);
    btn.appendChild(icon(thing));
    return btn;
  }

  // 1. 조합표 (맨 윗줄·맨 왼쪽 칸은 재료, 나머지는 완성 아이템)
  matrixEl.appendChild(document.createElement("span")); // 왼쪽 위 빈칸
  components.forEach(function (c) {
    const head = button("axis", c);
    head.dataset.col = c.id;
    head.addEventListener("click", function () { selectComponent(c.id); });
    matrixEl.appendChild(head);
  });
  components.forEach(function (row) {
    const head = button("axis", row);
    head.dataset.row = row.id;
    head.addEventListener("click", function () { selectComponent(row.id); });
    matrixEl.appendChild(head);

    components.forEach(function (col) {
      const item = recipe(row.id, col.id);
      if (!item) {
        matrixEl.appendChild(document.createElement("span"));
        return;
      }
      const cell = button("cell", item, item.name + " (" + row.name + " + " + col.name + ")");
      cell.dataset.row = row.id;
      cell.dataset.col = col.id;
      cell.dataset.item = item.id;
      cell.addEventListener("click", function () { showDetail(item); });
      matrixEl.appendChild(cell);
    });
  });

  // 재료를 고르면: 그 재료가 들어가는 칸만 선명하게, 나머지는 흐리게
  function selectComponent(id) {
    selected = selected === id ? null : id;
    matrixEl.classList.toggle("has-selection", selected !== null);
    matrixEl.querySelectorAll("[data-row], [data-col]").forEach(function (el) {
      const on = selected !== null && (el.dataset.row === selected || el.dataset.col === selected);
      el.classList.toggle("is-on", on);
    });
    matrixEl.querySelectorAll(".axis").forEach(function (el) {
      const id = el.dataset.row || el.dataset.col;
      el.setAttribute("aria-pressed", id === selected ? "true" : "false");
    });
  }

  // 능력치 이름 → 색 종류 (css/items.css 의 .stat-ad 등)
  function statKind(name) {
    if (/주문력/.test(name)) return "ap";
    if (/공격 속도/.test(name)) return "as";
    if (/공격력|치명타|피해량/.test(name)) return "ad";
    if (/체력/.test(name)) return "hp";
    if (/방어력|마법 저항력/.test(name)) return "def";
    if (/마나/.test(name)) return "mana";
    return "etc";
  }

  // 2. 아이템 설명
  function showDetail(item) {
    detailEl.innerHTML = "";
    const top = document.createElement("div");
    top.className = "detail-top";
    top.appendChild(icon(item));
    const title = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = item.name;
    title.appendChild(h3);
    if (item.from) {
      // 재료: [그림] 이름 + [그림] 이름
      const from = document.createElement("p");
      from.className = "detail-from detail-recipe";
      item.from.forEach(function (id, i) {
        if (i > 0) {
          const plus = document.createElement("span");
          plus.className = "recipe-plus";
          plus.textContent = "+";
          from.appendChild(plus);
        }
        const c = componentById[id];
        const part = document.createElement("span");
        part.className = "recipe-part";
        if (c) {
          const img = icon(c);
          img.classList.add("recipe-icon");
          part.appendChild(img);
        }
        part.appendChild(document.createTextNode(c ? c.name : id));
        from.appendChild(part);
      });
      title.appendChild(from);
    } else if (/Emblem/.test(item.id)) {
      const from = document.createElement("p");
      from.className = "detail-from";
      from.textContent = "재료로 만들 수 없어요 (특별한 보상으로만 얻어요)";
      title.appendChild(from);
    }
    top.appendChild(title);
    detailEl.appendChild(top);

    if (item.stats && item.stats.length) {
      const stats = document.createElement("ul");
      stats.className = "detail-stats";
      // "마법 저항력 +20" → 이름(작게) + 숫자(크게·색), 능력치 종류마다 색이 달라요
      item.stats.forEach(function (text) {
        const m = text.match(/^(.*?)\s*([+\-−][\d.]+%?)$/);
        const name = m ? m[1] : text;
        const li = document.createElement("li");
        li.className = "stat stat-" + statKind(name);
        const n = document.createElement("span");
        n.className = "stat-name";
        n.textContent = name;
        li.appendChild(n);
        if (m) {
          const v = document.createElement("b");
          v.className = "stat-value";
          v.textContent = m[2];
          li.appendChild(v);
        }
        stats.appendChild(li);
      });
      detailEl.appendChild(stats);
    }

    const desc = document.createElement("p");
    desc.className = "detail-desc";
    desc.textContent = item.desc || "설명이 없어요.";
    detailEl.appendChild(desc);

    document.querySelectorAll(".cell, .catalog-item").forEach(function (el) {
      el.classList.toggle("is-picked", el.dataset.item === item.id);
    });
  }

  // 3. 상징 · 유물 · 찬란한 목록
  const catalog = data.catalog || {};
  ["emblem", "artifact", "radiant"].forEach(function (kind) {
    const listEl = document.getElementById("catalog-" + kind);
    const list = catalog[kind] || [];
    list.forEach(function (item) {
      const btn = button("catalog-item", item);
      btn.dataset.item = item.id;
      const name = document.createElement("span");
      name.textContent = item.name;
      btn.appendChild(name);
      btn.addEventListener("click", function () {
        showDetail(item);
        detailEl.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
      });
      listEl.appendChild(btn);
    });
    // 탭에 개수 붙이기
    const tab = document.getElementById("tab-" + kind);
    const count = document.createElement("span");
    count.className = "tab-count";
    count.textContent = list.length;
    tab.appendChild(count);
  });
  const normalCount = document.createElement("span");
  normalCount.className = "tab-count";
  normalCount.textContent = data.items.filter(function (i) { return !/Emblem/.test(i.id); }).length;
  document.getElementById("tab-normal").appendChild(normalCount);

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // 4. 탭 바꾸기 (마우스 클릭, 키보드 ← → 모두 돼요)
  const tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  function openTab(tab) {
    tabs.forEach(function (t) {
      const on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    detailEl.innerHTML = '<p class="detail-empty">아이템을 누르면 여기에 설명이 나와요.</p>';
    document.querySelectorAll(".is-picked").forEach(function (el) { el.classList.remove("is-picked"); });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { openTab(tab); });
    tab.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      openTab(next);
    });
  });

  // 위쪽 시즌·패치 표시
  document.getElementById("patch-label").textContent =
    data.setNumber + "시즌 · 패치 " + (data.gameVersion || "?") + " 기준";
  // 데이터 일부가 손으로 정리한 것이면 안내 한 줄
  if (data.note) {
    const note = document.createElement("p");
    note.className = "items-note";
    note.textContent = data.note;
    document.getElementById("patch-label").after(note);
  }
})();
