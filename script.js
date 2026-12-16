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

  // 앵커 이동(#start · #request 등)도 헤더 높이를 고려해 부드럽게
  document.querySelectorAll('a[href^="#"]:not([data-scroll]):not(.skip)').forEach(function (link) {
    var id = link.getAttribute("href");
    if (!id || id === "#") return;
    var target = document.querySelector(id);
    if (!target) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 8;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", id);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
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

  // ── 접수 공통 전송 (Google Apps Script 웹 앱 → 구글 시트 기록 + 메일 알림) ──
  var RECEIVER_URL =
    "https://script.google.com/macros/s/AKfycbxav8Do0GOpzQz-kta23pyrJ3i_mdTlIvss9rOQKrI-892aHv30OOyNjoO2_R4DxwLIYQ/exec";
  var RECEIVER_TIMEOUT = 10000;

  function sendToInbox(payload) {
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = window.setTimeout(function () {
      if (controller) controller.abort();
    }, RECEIVER_TIMEOUT);

    var options = {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    };
    if (controller) options.signal = controller.signal;

    var settle = function () { window.clearTimeout(timer); };

    return fetch(RECEIVER_URL, options)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json().catch(function () { return {}; });
      })
      .then(function (data) {
        if (data && data.ok === false) throw new Error(data.error || "rejected");
        settle();
        return data;
      }, function (err) {
        settle();
        throw err;
      });
  }

  var isEmail = function (v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  };

  // ── 문의 폼 (#contactForm) ──
  var form = document.getElementById("contactForm");
  if (form) {
    var statusEl = document.getElementById("contactStatus");
    var submitBtn = form.querySelector('button[type="submit"]');
    var mailFallback =
      '전송이 잘 안 됐어요. <a href="mailto:ondocha.studio@gmail.com">ondocha.studio@gmail.com</a>으로 메일 주시면 바로 확인할게요.';

    var setStatus = function (html, kind) {
      if (!statusEl) return;
      statusEl.innerHTML = html;
      statusEl.classList.toggle("is-ok", kind === "ok");
      statusEl.classList.toggle("is-error", kind === "error");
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

      sendToInbox({
        type: "contact",
        name: name,
        email: email,
        message: message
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

  // ── 기능 요청 · 알림 신청 폼 (#requestForm) ──
  var reqForm = document.getElementById("requestForm");
  if (reqForm) {
    var reqStatus = document.getElementById("requestStatus");
    var reqBtn = reqForm.querySelector('button[type="submit"]');
    var chips = Array.prototype.slice.call(reqForm.querySelectorAll(".chip"));
    var reqMail =
      '<a href="mailto:ondocha.studio@gmail.com">ondocha.studio@gmail.com</a>';
    var reqMailFallback =
      "전송이 잘 안 됐어요. " + reqMail + "으로 보내 주시면 바로 확인할게요.";

    var setReqStatus = function (html, kind) {
      if (!reqStatus) return;
      reqStatus.innerHTML = html;
      reqStatus.classList.toggle("is-ok", kind === "ok");
      reqStatus.classList.toggle("is-error", kind === "error");
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var on = chip.getAttribute("aria-pressed") === "true";
        chip.setAttribute("aria-pressed", on ? "false" : "true");
      });
    });

    reqForm.elements.message.addEventListener("input", function () {
      reqForm.elements.message.classList.remove("is-invalid");
    });
    reqForm.elements.email.addEventListener("input", function () {
      reqForm.elements.email.classList.remove("is-invalid");
    });

    reqForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var msg = reqForm.elements.message.value.trim();
      var email = reqForm.elements.email.value.trim();
      var notify = reqForm.elements.notify.checked;
      var picked = chips
        .filter(function (c) { return c.getAttribute("aria-pressed") === "true"; })
        .map(function (c) { return c.getAttribute("data-chip"); });

      if (!msg && !email) {
        setReqStatus("하고 싶은 말이나 이메일 중 하나는 적어 주세요.", "error");
        reqForm.elements.message.classList.add("is-invalid");
        reqForm.elements.message.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setReqStatus("이메일 주소를 다시 확인해 주세요.", "error");
        reqForm.elements.email.classList.add("is-invalid");
        reqForm.elements.email.focus();
        return;
      }
      if (notify && !email) {
        setReqStatus("소식을 받으시려면 이메일을 적어 주세요.", "error");
        reqForm.elements.email.classList.add("is-invalid");
        reqForm.elements.email.focus();
        return;
      }

      var payload = {
        type: "request",
        "관심있는것": picked.length ? picked.join(", ") : "(선택 없음)",
        "하고싶은말": msg || "(없음)",
        "알림신청": notify ? "신청함" : "안 함"
      };
      if (email) payload.email = email;

      reqBtn.disabled = true;
      reqBtn.textContent = "보내는 중…";
      setReqStatus("", null);

      sendToInbox(payload)
        .then(function () {
          reqForm.reset();
          chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
          setReqStatus(
            notify && email
              ? "잘 받았어요! 하나씩 만들어 볼게요. 새 소식도 메일로 보내 드릴게요."
              : "잘 받았어요! 하나씩 만들어 볼게요.",
            "ok"
          );
        })
        .catch(function () {
          setReqStatus(reqMailFallback, "error");
        })
        .then(function () {
          reqBtn.disabled = false;
          reqBtn.textContent = "보내기";
        });
    });
  }
})();
