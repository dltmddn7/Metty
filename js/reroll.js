// 리롤 확률 페이지
// 데이터는 data/reroll.js(window.METTY_REROLL)에서 받아요.
// 덱 카드를 누르면 표에서 봐야 할 레벨(가로줄)과 코스트(세로줄)를 밝게 보여줘요.
(function () {
  const data = window.METTY_REROLL;
  const plansEl = document.getElementById("plans");
  const tableEl = document.getElementById("odds");

  if (!data || !plansEl || !tableEl) {
    const err = document.getElementById("reroll-error");
    if (err) err.hidden = false;
    return;
  }

  document.getElementById("patch-label").textContent = data.label;

  let selected = null; // 고른 덱 (없으면 null)

  // 1. 덱 카드
  const planButtons = data.plans.map(function (plan) {
    const odds = data.odds[plan.level - 1][plan.cost - 1];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "plan cost-" + plan.cost;
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML =
      '<span class="plan-name">' + plan.name + "</span>" +
      '<span class="plan-level"><b>' + plan.level + "레벨</b>에서 리롤</span>" +
      '<span class="plan-how">' + plan.how + "</span>" +
      '<span class="plan-odds">' + plan.cost + "코스트 확률 <b>" + odds + "%</b></span>" +
      // 문장이 마침표로 끝나면 다음 문장은 새 줄에서 시작해요
      '<span class="plan-why">' + plan.why.replace(/\. /g, ".<br>") + "</span>";
    btn.addEventListener("click", function () {
      select(selected === plan ? null : plan);
    });
    plansEl.appendChild(btn);
    return btn;
  });

  // 2. 확률 표
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  headRow.innerHTML = '<th scope="col" class="lv">레벨</th>';
  data.pool.forEach(function (count, i) {
    const th = document.createElement("th");
    th.scope = "col";
    th.className = "cost-" + (i + 1);
    th.dataset.cost = i + 1;
    th.innerHTML =
      '<span class="cost-name">' + (i + 1) + "코스트</span>" +
      '<span class="cost-pool">한 기물당 ' + count + "장</span>";
    headRow.appendChild(th);
  });
  head.appendChild(headRow);
  tableEl.appendChild(head);

  // 덱 카드에서 고르는 칸은 표에서도 미리 표시해 둬요.
  const keyCells = {};
  data.plans.forEach(function (p) { keyCells[p.level + "-" + p.cost] = true; });

  const body = document.createElement("tbody");
  data.odds.forEach(function (row, li) {
    const level = li + 1;
    const tr = document.createElement("tr");
    tr.dataset.level = level;
    tr.innerHTML = '<th scope="row" class="lv">' + level + "</th>";
    row.forEach(function (pct, ci) {
      const cost = ci + 1;
      const td = document.createElement("td");
      td.className = "cost-" + cost + (pct === 0 ? " zero" : "");
      if (keyCells[level + "-" + cost]) td.classList.add("is-key");
      td.dataset.cost = cost;
      td.textContent = pct + "%";
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  tableEl.appendChild(body);

  // 3. 덱 고르기 → 표 강조
  function select(plan) {
    selected = plan;
    planButtons.forEach(function (btn, i) {
      btn.setAttribute("aria-pressed", data.plans[i] === plan ? "true" : "false");
    });
    tableEl.classList.toggle("has-focus", !!plan);
    tableEl.querySelectorAll("[data-cost]").forEach(function (cell) {
      const tr = cell.closest("tr");
      const inCol = plan && +cell.dataset.cost === plan.cost;
      const inRow = plan && tr.dataset.level && +tr.dataset.level === plan.level;
      cell.classList.toggle("in-col", !!inCol);
      cell.classList.toggle("is-target", !!(inCol && inRow));
    });
    tableEl.querySelectorAll("tbody tr").forEach(function (tr) {
      tr.classList.toggle("in-row", !!plan && +tr.dataset.level === plan.level);
    });
  }
})();
