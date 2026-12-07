// 다크 모드 버튼
// 한 번 고른 모드는 브라우저에 기억해 두었다가 다음에도 그대로 보여줘요.
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("metty-theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (systemDark ? "dark" : "light"));

  function setTheme(mode) {
    root.dataset.theme = mode;
    const btn = document.querySelector(".theme-btn");
    if (btn) btn.textContent = mode === "dark" ? "☀️ 밝게" : "🌙 어둡게";
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".theme-btn")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("metty-theme", next);
    setTheme(next);
  });

  // 버튼 글자는 페이지가 다 그려진 뒤에 한 번 더 맞춰요.
  document.addEventListener("DOMContentLoaded", function () {
    setTheme(root.dataset.theme);
  });
})();
