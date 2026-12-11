// 브라우저 저장소(localStorage)는 이 파일에서만 다뤄요.
// 나중에 서버 저장으로 바꿀 때 이 파일만 고치면 돼요.
window.MettyStorage = {
  get: function (key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set: function (key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // 저장이 막혀 있어도(시크릿 창 등) 화면은 그대로 쓸 수 있어요.
    }
  },
  remove: function (key) {
    try { localStorage.removeItem(key); } catch (e) { /* 무시 */ }
  }
};
