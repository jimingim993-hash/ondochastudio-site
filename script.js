/* 온도차스튜디오 스토어 — 카테고리 필터 · 헤더 상태 */
(function () {
  "use strict";

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var countEl = document.getElementById("shopCount");
  var shop = document.getElementById("shop");
  var header = document.getElementById("siteHeader");

  var LABELS = { all: "전체", widget: "위젯", game: "게임", kit: "키트", book: "책" };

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

  // ── 문의 폼 (FormSubmit AJAX) ──
  var form = document.getElementById("contactForm");
  if (form) {
    var statusEl = document.getElementById("contactStatus");
    var submitBtn = form.querySelector('button[type="submit"]');
    var endpoint = "https://formsubmit.co/ajax/ondocha.studio@gmail.com";
    var mailFallback =
      '전송이 잘 안 됐어요. <a href="mailto:ondocha.studio@gmail.com">ondocha.studio@gmail.com</a>으로 메일 주시면 바로 확인할게요.';

    var setStatus = function (html, kind) {
      if (!statusEl) return;
      statusEl.innerHTML = html;
      statusEl.classList.toggle("is-ok", kind === "ok");
      statusEl.classList.toggle("is-error", kind === "error");
    };

    var isEmail = function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    };

    var markInvalid = function (el) {
      el.classList.add("is-invalid");
      el.focus();
    };
    Array.prototype.forEach.call(form.querySelectorAll(".field input, .field textarea"), function (el) {
      el.addEventListener("input", function () { el.classList.remove("is-invalid"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();

      if (!name) { setStatus("불러 드릴 이름(닉네임)을 적어 주세요.", "error"); markInvalid(form.elements.name); return; }
      if (!isEmail(email)) { setStatus("답변받을 이메일 주소를 다시 확인해 주세요.", "error"); markInvalid(form.elements.email); return; }
      if (!message) { setStatus("문의 내용을 적어 주세요.", "error"); markInvalid(form.elements.message); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = "보내는 중…";
      setStatus("", null);

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: "[온도차스튜디오] 홈페이지 문의 — " + name,
          _template: "table",
          _captcha: "false"
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function () {
          form.reset();
          setStatus("문의가 접수되었어요. 빠르게 확인하고 답변드릴게요.", "ok");
        })
        .catch(function () {
          setStatus(mailFallback, "error");
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = "문의 보내기";
        });
    });
  }
})();
