// 챔피언 페이지 (champions.html)
// 공용 챔피언 목록(js/champion-grid.js)을 코스트별로 보여주고, 검색·종류 고르기를 붙여요.
(function () {
  const G = window.MettyChampionGrid;
  const pool = document.getElementById("pool");
  if (!G || !G.data || !pool) {
    const err = document.getElementById("champions-error");
    if (err) err.hidden = false;
    return;
  }
  G.render(pool, {});
  G.bindFilter({
    pool: pool,
    search: document.getElementById("pool-search"),
    chips: document.querySelectorAll(".pool-filter .chip"),
    empty: document.getElementById("pool-empty")
  });
})();
