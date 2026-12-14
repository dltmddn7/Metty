// 상단 메뉴 ☰ 버튼 (모든 페이지 공통)
// 넓은 화면: 메뉴가 한 줄로 보이고 ☰ 버튼은 숨어 있어요 (css/style.css).
// 좁은 화면: 메뉴가 ☰ 버튼 안에 들어가요.
//   - 마우스가 있으면: ☰ 에 마우스를 올리면 아래로 목록이 열리고, 벗어나면 닫혀요.
//   - 휴대폰(터치)이면: ☰ 를 누르면 열리고, 다시 누르거나 바깥을 누르면 닫혀요.
(function () {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!btn || !nav) return;

  const canHover = window.matchMedia("(hover: hover)");
  let closeTimer = null;

  function isOpen() { return document.body.classList.contains("menu-open"); }
  function set(open) {
    clearTimeout(closeTimer);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  // ☰ 버튼이 보일 때(좁은 화면)만 움직여요
  function buttonShown() { return getComputedStyle(btn).display !== "none"; }

  btn.addEventListener("click", function () {
    // 마우스로 올려서 이미 열렸으면 누르면 닫혀요
    set(!isOpen());
  });

  // 마우스 올리기: 버튼과 목록 사이 틈을 지나갈 수 있게 조금 늦게 닫아요
  [btn, nav].forEach(function (target) {
    target.addEventListener("mouseenter", function () {
      if (canHover.matches && buttonShown()) set(true);
    });
    target.addEventListener("mouseleave", function () {
      if (!canHover.matches || !buttonShown()) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { set(false); }, 200);
    });
  });

  // 바깥을 누르거나 ESC 를 누르면 닫혀요
  document.addEventListener("click", function (e) {
    if (isOpen() && !btn.contains(e.target) && !nav.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { set(false); btn.focus(); }
  });
  // 넓은 화면으로 돌아가면 닫아 둬요
  window.addEventListener("resize", function () { if (!buttonShown() && isOpen()) set(false); });
})();
