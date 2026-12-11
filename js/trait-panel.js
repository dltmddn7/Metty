// 시너지 패널 — 배치툴(builder.html)과 추천 덱(decks.html)이 같이 써요.
// 활성 단계 숫자: data/traits.js, 아이콘: 아이템 데이터의 "○○ 상징" 그림
// 같은 챔피언이 여러 칸에 있어도 시너지는 한 번만 세요 (게임과 같아요).
//
// 사용법: MettyTraitPanel.render(목록 ul, 빈 안내 p, 챔피언 id 배열)
(function () {
  const champs = (window.METTY_CHAMPIONS && window.METTY_CHAMPIONS.champions) || [];
  const byId = {};
  champs.forEach(function (c) { byId[c.id] = c; });
  const breakpoints = (window.METTY_TRAITS && window.METTY_TRAITS.breakpoints) || {};
  const traitIcon = {};
  ((window.METTY_ITEMS && window.METTY_ITEMS.items) || []).forEach(function (item) {
    if (/ 상징$/.test(item.name) && item.icon) traitIcon[item.name.replace(/ 상징$/, "")] = item.icon;
  });
  const root = document.body.dataset.root || "";

  function render(listEl, emptyEl, ids) {
    if (!listEl) return;
    const unique = [];
    ids.forEach(function (id) { if (id && byId[id] && unique.indexOf(id) === -1) unique.push(id); });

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

    listEl.replaceChildren();
    if (emptyEl) emptyEl.hidden = rows.length > 0;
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
      listEl.appendChild(li);
    });
  }

  window.MettyTraitPanel = { render: render };
})();
