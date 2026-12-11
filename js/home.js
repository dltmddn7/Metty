// 홈 화면: 코스 고르기
// 고른 코스(초보자 가이드 / 메이트 공략)를 브라우저에 기억해 두고,
// 다음에 왔을 때 그 카드에 "지난번에 고른 코스" 표시를 달아줘요.
(function () {
  const store = window.MettyStorage;
  const KEY = "metty-course";
  const cards = document.querySelectorAll(".course[data-course]");

  const last = store ? store.get(KEY, null) : null;
  cards.forEach(function (card) {
    if (card.dataset.course === last) {
      const tag = card.querySelector(".course-last");
      if (tag) tag.hidden = false;
    }
    card.addEventListener("click", function () {
      if (store) store.set(KEY, card.dataset.course);
    });
  });
})();
