/* ==========================================================================
   온도차스튜디오 매거진 — 목록·상세 렌더링
   글 내용은 blog-data.js 에서만 고치면 됩니다. (의존성 없음)
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.ONDOCHA_BLOG;
  if (!DATA || !Array.isArray(DATA.posts)) return;

  var CATS = DATA.categories || [];
  var PRODUCTS = DATA.products || {};
  var POSTS = DATA.posts.slice().sort(function (a, b) {
    if (a.date === b.date) return 0;
    return a.date < b.date ? 1 : -1;
  });

  /* ── 작은 도우미 ─────────────────────────────────────── */

  function h(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function fmtDate(iso) {
    return String(iso || "").replace(/-/g, ".");
  }

  function catLabel(id) {
    for (var i = 0; i < CATS.length; i += 1) {
      if (CATS[i].id === id) return CATS[i].label;
    }
    return "글";
  }

  function postHref(slug) {
    return "post.html?slug=" + encodeURIComponent(slug);
  }

  function findPost(slug) {
    for (var i = 0; i < POSTS.length; i += 1) {
      if (POSTS[i].slug === slug) return POSTS[i];
    }
    return null;
  }

  /* 새 네이버 블로그 주소가 정해지면 blog-data.js 의 naverBlogUrl 에 넣습니다. */
  function appendNaverLink() {
    var url = DATA.site && DATA.site.naverBlogUrl;
    var footer = document.getElementById("footerLinks");
    if (!url || !footer) return;
    /* 푸터에 이미 같은 주소가 적혀 있으면 하나만 남깁니다. */
    if (footer.querySelector('a[href="' + url + '"]')) return;
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = (DATA.site.naverBlogLabel || "네이버 블로그") + ' <span aria-hidden="true">↗</span>';
    footer.appendChild(a);
  }

  /* ── 목록 화면 ───────────────────────────────────────── */

  function buildCard(post) {
    var card = h("article", "post-card");
    card.setAttribute("data-cat", post.category);

    var href = postHref(post.slug);

    /* 썸네일 */
    var media = document.createElement("a");
    media.className = "post-card__media";
    media.href = href;
    media.setAttribute("tabindex", "-1");
    media.setAttribute("aria-hidden", "true");

    if (post.thumb && post.thumb.src) {
      var img = document.createElement("img");
      img.className = "post-card__img" + (post.thumb.fit === "contain" ? " is-contain" : "");
      img.src = post.thumb.src;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
    } else {
      var cover = h("span", "post-card__cover");
      cover.appendChild(h("span", "post-card__coverTop", post.coverTop || "ONDOCHA STUDIO"));
      cover.appendChild(h("span", "post-card__coverMain", post.coverMain || "Magazine"));
      media.appendChild(cover);
    }
    card.appendChild(media);

    /* 본문 */
    var body = h("div", "post-card__body");

    var meta = h("p", "post-card__meta");
    meta.appendChild(h("span", "post-card__cat", catLabel(post.category)));
    var sep = h("span", "post-card__sep", "·");
    sep.setAttribute("aria-hidden", "true");
    meta.appendChild(sep);
    var time = h("time", "post-card__date", fmtDate(post.date));
    time.setAttribute("datetime", post.date);
    meta.appendChild(time);
    body.appendChild(meta);

    var title = h("h3", "post-card__title");
    var link = document.createElement("a");
    link.href = href;
    link.textContent = post.title;
    title.appendChild(link);
    body.appendChild(title);

    body.appendChild(h("p", "post-card__excerpt", post.excerpt));

    var more = document.createElement("a");
    more.className = "post-card__more";
    more.href = href;
    more.innerHTML = '읽기 <span aria-hidden="true">→</span>';
    body.appendChild(more);

    card.appendChild(body);
    return card;
  }

  function currentCat() {
    var m = /[?&]cat=([^&]+)/.exec(window.location.search);
    var id = m ? decodeURIComponent(m[1]) : "all";
    if (id === "all") return "all";
    for (var i = 0; i < CATS.length; i += 1) {
      if (CATS[i].id === id) return id;
    }
    return "all";
  }

  function initList() {
    var grid = document.getElementById("postGrid");
    if (!grid) return;

    var tabs = document.getElementById("feedTabs");
    var countEl = document.getElementById("feedCount");
    var emptyEl = document.getElementById("postEmpty");

    /* 카드 */
    var frag = document.createDocumentFragment();
    POSTS.forEach(function (post) {
      frag.appendChild(buildCard(post));
    });
    grid.appendChild(frag);

    /* 카테고리 탭 */
    var defs = [{ id: "all", label: "전체" }].concat(CATS);
    var buttons = [];

    defs.forEach(function (def) {
      var n = def.id === "all"
        ? POSTS.length
        : POSTS.filter(function (p) { return p.category === def.id; }).length;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab";
      btn.setAttribute("data-cat", def.id);
      btn.setAttribute("aria-pressed", "false");
      btn.appendChild(document.createTextNode(def.label + " "));
      btn.appendChild(h("span", "tab__n", "(" + n + ")"));
      btn.addEventListener("click", function () {
        applyFilter(def.id, true);
      });
      tabs.appendChild(btn);
      buttons.push(btn);
    });

    function applyFilter(id, pushUrl) {
      var shown = 0;
      Array.prototype.forEach.call(grid.querySelectorAll(".post-card"), function (card) {
        var on = id === "all" || card.getAttribute("data-cat") === id;
        card.hidden = !on;
        if (on) shown += 1;
      });

      buttons.forEach(function (btn) {
        var on = btn.getAttribute("data-cat") === id;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });

      if (countEl) countEl.textContent = (id === "all" ? "전체 " : catLabel(id) + " ") + shown + "편";
      if (emptyEl) emptyEl.hidden = shown !== 0;

      if (pushUrl && window.history && window.history.replaceState) {
        var q = id === "all" ? "" : "?cat=" + encodeURIComponent(id);
        window.history.replaceState(null, "", "blog.html" + q);
      }
    }

    applyFilter(currentCat(), false);
  }

  /* ── 관련 상품 카드 ─────────────────────────────────── */

  function buildProduct(key) {
    var p = PRODUCTS[key];
    if (!p) return null;

    var wrap = h("div", "pcard");
    var linkable = p.status !== "review";
    var href = linkable ? p.url : null;

    var thumb;
    if (href) {
      thumb = document.createElement("a");
      thumb.href = href;
      thumb.target = "_blank";
      thumb.rel = "noopener";
      thumb.className = "pcard__thumb";
      thumb.setAttribute("tabindex", "-1");
      thumb.setAttribute("aria-hidden", "true");
    } else {
      thumb = h("span", "pcard__thumb");
    }
    var img;
    if (p.image) {
      img = document.createElement("img");
      img.src = p.image;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.className = p.imageFit === "contain" ? "is-contain" : "";
      if (p.imagePosition) img.style.objectPosition = p.imagePosition;
    } else {
      img = h("span", "pcard__tile");
      img.appendChild(h("span", "pcard__tileTop", (p.tile && p.tile.top) || ""));
      img.appendChild(h("span", "pcard__tileMain", (p.tile && p.tile.main) || p.name));
    }
    thumb.appendChild(img);
    wrap.appendChild(thumb);

    var body = h("div", "pcard__body");
    var k = h("p", "pcard__k", p.kind + " · " + p.statusLabel);
    body.appendChild(k);
    body.appendChild(h("h3", "pcard__name", p.name));
    body.appendChild(h("p", "pcard__desc", p.desc));
    var price = h("p", "pcard__price", p.price);
    if (p.note) price.appendChild(h("span", "pcard__note", " · " + p.note));
    body.appendChild(price);
    wrap.appendChild(body);

    var action = h("div", "pcard__action");
    if (href) {
      var a = document.createElement("a");
      a.className = "pcard__link";
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = p.cta + ' <span aria-hidden="true">↗</span>';
      action.appendChild(a);
    } else {
      var off = h("span", "pcard__link is-off", p.cta);
      off.setAttribute("aria-disabled", "true");
      action.appendChild(off);
    }
    wrap.appendChild(action);

    return wrap;
  }

  function renderRelated(post) {
    var section = document.getElementById("postRelated");
    var list = document.getElementById("relatedList");
    if (!section || !list || !post.related || !post.related.length) return;

    var added = 0;
    post.related.forEach(function (key) {
      var card = buildProduct(key);
      if (card) {
        list.appendChild(card);
        added += 1;
      }
    });
    if (added) section.hidden = false;
  }

  /* ── 상세 화면 ───────────────────────────────────────── */

  function initPost() {
    var article = document.getElementById("postArticle");
    var notfound = document.getElementById("postNotFound");
    if (!article) return;

    var m = /[?&]slug=([^&]+)/.exec(window.location.search);
    var slug = m ? decodeURIComponent(m[1]) : "";
    var post = slug ? findPost(slug) : null;

    if (!post) {
      if (notfound) notfound.hidden = false;
      document.title = "글을 찾을 수 없습니다 — 온도차스튜디오 매거진";
      return;
    }

    article.hidden = false;

    document.title = post.title + " — 온도차스튜디오 매거진";
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", post.excerpt || "");
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", post.title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", post.excerpt || "");

    var pageUrl = window.location.origin + window.location.pathname + "?slug=" + encodeURIComponent(post.slug);
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", pageUrl);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);

    var cat = document.getElementById("postCat");
    cat.textContent = catLabel(post.category);
    cat.href = "blog.html?cat=" + encodeURIComponent(post.category);

    var time = document.getElementById("postDate");
    time.textContent = fmtDate(post.date);
    time.setAttribute("datetime", post.date);

    document.getElementById("postTitle").textContent = post.title;

    var lead = document.getElementById("postLead");
    if (post.lead) {
      lead.textContent = post.lead;
    } else {
      lead.remove();
    }

    document.getElementById("postBody").innerHTML = post.body || "";

    renderRelated(post);
  }

  /* ── 실행 ────────────────────────────────────────────── */

  appendNaverLink();
  initList();
  initPost();
})();
