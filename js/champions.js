// 챔피언 페이지 (champions.html)
// 공용 챔피언 목록(js/champion-grid.js)을 코스트별로 보여주고, 검색·종류 고르기를 붙여요.
// 이 페이지에서만 하는 것 (공용 파일은 건드리지 않아요)
//   - 카드를 버튼으로 만들고, 누르면(Enter·Space 포함) 상세 팝업을 띄워요
//   - 이름을 그림 아래로 옮기고, 같은 이름(아칼리)은 "(K/DA)" "(TD)"로 구분해요
//   - 그림 alt 에 챔피언 이름을 넣어요
//   - 768px 이하에서 ☰ 메뉴 버튼
(function () {
  const G = window.MettyChampionGrid;
  const pool = document.getElementById("pool");
  setupMenu();
  if (!G || !G.data || !pool) {
    const err = document.getElementById("champions-error");
    if (err) err.hidden = false;
    return;
  }

  const byId = {};
  G.data.champions.forEach(function (c) { byId[c.id] = c; });

  // 화면에 쓰는 이름: 태그가 있으면 "아칼리 (K/DA)", "아칼리 (TD)"
  function shortTag(tag) { return tag === "True Damage" ? "TD" : tag; }
  function displayName(c) { return c.tag ? c.name + " (" + shortTag(c.tag) + ")" : c.name; }

  // onPick 을 주면 공용 목록이 카드를 <button> 으로 만들어요 (키보드로도 열려요)
  G.render(pool, { onPick: openModal });

  pool.querySelectorAll(".champ").forEach(function (el) {
    const c = byId[el.dataset.id];
    if (!c) return;
    const name = displayName(c);
    el.setAttribute("aria-label", name + " · " + c.cost + "코스트" + (c.unlock ? " · 해금 챔피언" : "") + " · 자세히 보기");
    el.title = name;
    const img = el.querySelector(".champ-face img");
    if (img) img.alt = name;
    // 그림 아래쪽에 이름 글자가 찍힌 그림은 그 부분을 흐리게 (CSS .has-baked-name)
    if (c.nameInIcon) el.querySelector(".champ-face")?.classList.add("has-baked-name");
    // 이름은 그림 아래로 (최대 2줄)
    const nameEl = el.querySelector(".champ-name");
    if (nameEl) {
      nameEl.textContent = name;
      el.appendChild(nameEl);
    }
  });


  // 검색 결과 0명 안내를 카드 영역 안 가운데에
  const emptyEl = document.getElementById("pool-empty");
  if (emptyEl) pool.appendChild(emptyEl);

  G.bindFilter({
    pool: pool,
    search: document.getElementById("pool-search"),
    chips: document.querySelectorAll(".pool-filter .chip"),
    empty: emptyEl
  });

  // ---------- 상세 팝업 ----------
  const modal = document.getElementById("champ-modal");
  const closeBtn = document.getElementById("champ-modal-close");

  function openModal(c) {
    if (!modal) return;
    const face = document.getElementById("champ-modal-face");
    face.className = "champ-modal-face cost-" + c.cost + (c.nameInIcon ? " has-baked-name" : "");
    face.replaceChildren();
    const img = G.portrait(c);
    img.alt = displayName(c);
    face.appendChild(img);
    G.addLock(face, c);

    document.getElementById("champ-modal-name").textContent = displayName(c);

    const cost = document.getElementById("champ-modal-cost");
    cost.className = "champ-modal-cost cost-" + c.cost;
    cost.innerHTML = "";
    const coin = document.createElement("span");
    coin.className = "coin";
    coin.setAttribute("aria-hidden", "true");
    cost.append(coin, document.createTextNode(c.cost + "코스트 · 상점에서 " + c.cost + "골드"));

    const unlockEl = document.getElementById("champ-modal-unlock");
    unlockEl.classList.toggle("is-unlock", !!c.unlock);
    unlockEl.textContent = c.unlock
      ? "해금 챔피언 — 게임 중 조건을 채워야 상점에 나와요."
      : "기본 챔피언 — 처음부터 상점에 나와요.";

    const traits = document.getElementById("champ-modal-traits");
    traits.replaceChildren();
    (c.traits || []).forEach(function (t) {
      const li = document.createElement("li");
      li.textContent = t;
      traits.appendChild(li);
    });

    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  }

  function closeModal() {
    if (modal.open && typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }

  if (modal) {
    closeBtn.addEventListener("click", closeModal);
    // 바깥(어두운 배경) 클릭으로 닫기. ESC 는 <dialog> 가 알아서 닫아요.
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  // ---------- 768px 이하 ☰ 메뉴 ----------
  function setupMenu() {
    const btn = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      document.body.classList.toggle("menu-open", open);
    }
    btn.addEventListener("click", function () {
      set(btn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    // 넓은 화면으로 돌아가면 닫아 둬요
    window.matchMedia("(min-width: 769px)").addEventListener("change", function (m) { if (m.matches) set(false); });
  }
})();
