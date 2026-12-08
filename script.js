/* 온도차스튜디오 스토어 — 카테고리 필터 · 헤더 상태 */
(function () {
  "use strict";

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var countEl = document.getElementById("shopCount");
  var shop = document.getElementById("shop");
  var header = document.getElementById("siteHeader");

  var LABELS = { all: "전체", widget: "위젯", game: "게임", kit: "키트" };

  function headerHeight() {
    return header ? header.offsetHeight : 68;
  }

  function scrollToShop() {
    if (!shop) return;
    var top = shop.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 8;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? "auto" : "smooth" });
  }

  function setFilter(value) {
    if (!LABELS[value]) value = "all";

    filterButtons.forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === value;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var shown = 0;
    cards.forEach(function (card) {
      var match = value === "all" || card.getAttribute("data-category") === value;
      card.hidden = !match;
      if (match) shown += 1;
    });

    if (countEl) {
      countEl.textContent = LABELS[value] + " " + shown + "개";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFilter(btn.getAttribute("data-filter"));
      if (btn.getAttribute("data-scroll") === "true") scrollToShop();
    });
  });
  // 히어로 '상품 보기' 버튼 — 필터는 그대로 두고 스토어로 이동
  document.querySelectorAll('.hero .btn--primary[href="#shop"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      scrollToShop();
      if (history.replaceState) history.replaceState(null, "", "#shop");
    });
  });

  // 스크롤 시 헤더에 옅은 그림자
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) header.classList.toggle("is-scrolled", window.pageYOffset > 6);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
