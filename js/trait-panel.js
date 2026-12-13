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
  // data/traits.js 에 직접 넣은 시너지 아이콘 (검은/흰 선 그림 → 화면에서는 흰색으로 맞춰요)
  const glyphIcon = (window.METTY_TRAITS && window.METTY_TRAITS.icons) || {};
  const root = document.body.dataset.root || "";

  // 챔피언 id 배열 → 시너지 목록 (켜진 것 먼저). 추천 덱 머리줄의 시너지 칩도 이걸 써요.
  function compute(ids) {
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
    return rows;
  }

  // 시너지 아이콘 그림 (없으면 이름 첫 글자)
  function iconEl(traitName) {
    const icon = document.createElement("span");
    icon.className = "trait-icon";
    if (glyphIcon[traitName]) {
      const img = document.createElement("img");
      img.src = root + encodeURI(glyphIcon[traitName]);
      img.alt = "";
      icon.classList.add("is-glyph");
      icon.appendChild(img);
    } else if (traitIcon[traitName]) {
      const img = document.createElement("img");
      img.src = /^(https?:|data:|\/)/.test(traitIcon[traitName]) ? traitIcon[traitName] : root + traitIcon[traitName];
      img.alt = "";
      icon.appendChild(img);
    } else {
      icon.textContent = traitName.charAt(0);
    }
    return icon;
  }

  function render(listEl, emptyEl, ids) {
    if (!listEl) return;
    const rows = compute(ids);
    listEl.replaceChildren();
    if (emptyEl) emptyEl.hidden = rows.length > 0;
    rows.forEach(function (r) {
      const li = document.createElement("li");
      li.className = "trait" + (r.tier > 0 ? " is-on" : "") + (r.bp.length && !r.tier ? " is-off" : "");
      li.title = r.name + ": " + r.members.join(", ");

      const icon = iconEl(r.name);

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

  window.MettyTraitPanel = { render: render, compute: compute, iconEl: iconEl };
})();
