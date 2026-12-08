/* Kingdom Creatives — site behaviour.
   Builds every gallery from content.js. You normally don't need to edit this file. */
{
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const root = document.documentElement;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cats = p => Array.isArray(p.categories) ? p.categories : (p.category ? [p.category] : []);
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  $("#yr").textContent = new Date().getFullYear();

  /* =====================================================================
     1. CINEMATIC INTRO
     ===================================================================== */
  const intro = $("#intro"), iv = $("#introVideo"), page = $("#page");
  let entered = false;

  const enterSite = () => {
    if (entered) return;
    entered = true;
    store.set("kc-intro-seen", "1");
    root.classList.add("entered");
    intro.classList.add("leaving");
    page.removeAttribute("inert");
    try { iv.pause(); } catch (e) {}
    setTimeout(() => {
      root.classList.remove("intro-on");
      root.classList.add("intro-off");
      iv.removeAttribute("src"); iv.load();
    }, 950);
    const first = $(".brand"); if (first) first.focus({ preventScroll: true });
  };

  const startIntro = () => {
    page.setAttribute("inert", "");
    // Animated logo: vertical version on portrait screens, landscape version (soft side panels) elsewhere.
    const portrait = window.innerHeight > window.innerWidth;
    const src = portrait ? "assets/intro/kingdom-creatives-intro-portrait.mp4" : "assets/intro/kingdom-creatives-intro-landscape.mp4";
    const poster = portrait ? "assets/intro/intro-poster-portrait.jpg" : "assets/intro/intro-poster-landscape.jpg";
    $("#introBackdrop").style.backgroundImage = `url("${poster}")`;
    iv.poster = poster;
    iv.src = src;
    iv.muted = true;
    // Landscape film fills the screen whenever that only trims its blurred side panels;
    // on very wide or very tall screens it is shown whole (no part of the footage is cropped).
    const fit = () => {
      const r = window.innerWidth / window.innerHeight;
      intro.classList.toggle("fill", !portrait && r >= 1.3 && r <= 16 / 9 + 0.02);
    };
    fit(); window.addEventListener("resize", fit);

    const bar = $("#introBar");
    iv.addEventListener("timeupdate", () => {
      const d = iv.duration || 9.5;
      bar.style.width = (iv.currentTime / d * 100).toFixed(2) + "%";
    });
    iv.addEventListener("ended", enterSite);
    iv.addEventListener("error", enterSite);

    const tryPlay = () => {
      const p = iv.play();
      if (p && p.catch) p.catch(() => { $("#introStart").hidden = false; intro.classList.add("paused"); });
    };
    tryPlay();
    $("#introStart").addEventListener("click", () => { $("#introStart").hidden = true; intro.classList.remove("paused"); iv.play().catch(enterSite); });
    $("#introPause").addEventListener("click", () => {
      if (iv.paused) { iv.play().catch(() => {}); intro.classList.remove("paused"); $("#introPause").setAttribute("aria-label", "Pause intro"); }
      else { iv.pause(); intro.classList.add("paused"); $("#introPause").setAttribute("aria-label", "Play intro"); }
    });
    $("#introSound").addEventListener("click", () => {
      iv.muted = !iv.muted;
      const on = !iv.muted;
      intro.classList.toggle("sound", on);
      $("#introSound").setAttribute("aria-pressed", on);
      $("#introSound").setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
      if (on && iv.paused) iv.play().catch(() => {});
    });
    $("#introSkip").focus({ preventScroll: true });
  };

  $("#introSkip").addEventListener("click", enterSite);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !entered && root.classList.contains("intro-on")) enterSite(); });
  if (root.classList.contains("intro-on")) startIntro(); else entered = true;

  $("#replayIntro").addEventListener("click", () => {
    const u = new URL(location.href); u.searchParams.set("intro", "1"); u.hash = "";
    location.href = u.toString();
  });

  /* =====================================================================
     2. CONTACT & SOCIAL
     ===================================================================== */
  const c = S.contact;
  $("#mailBtn").href = "mailto:" + c.email;
  $("#mailBtn b").textContent = c.email;
  $("#waBtn").href = "https://wa.me/" + c.whatsappIntl + "?text=" + encodeURIComponent(c.whatsappMessage);
  $("#waBtn b").textContent = c.whatsappDisplay;
  const icons = {
    Facebook: '<path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l.6-4H14V8.6c0-.4.3-.6.6-.6z"/>',
    Instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2zm3.7 14.5a3.7 3.7 0 0 1-3.7 3.7h-9a3.7 3.7 0 0 1-3.7-3.7v-9a3.7 3.7 0 0 1 3.7-3.7h9a3.7 3.7 0 0 1 3.7 3.7z"/>',
    LinkedIn: '<path d="M4 9h3.6v11H4zM5.8 3.5a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4.1zM10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V20h-3.6v-5c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z"/>',
    TikTok: '<path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.4V6.6a4.5 4.5 0 0 1-4.4-4.6z"/>'
  };
  $("#social").innerHTML = S.social.map(s =>
    `<li><a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}: ${esc(s.handle)} (opens in a new tab)">
      <svg viewBox="0 0 24 24" aria-hidden="true">${icons[s.name] || ""}</svg>${esc(s.name)}</a></li>`).join("");

  /* =====================================================================
     3. GRAPHICS: filmstrip, featured, full gallery, lightbox
     ===================================================================== */
  const G = S.graphics || [];
  const featuredG = G.filter(g => g.featured);
  const sub = g => g.client || cats(g)[0] || "";

  const tile = (g, i, list) => `
    <li><button type="button" class="tile" data-list="${list}" data-i="${i}" aria-label="View ${esc(g.title)} full size">
      <div class="ph" style="aspect-ratio:${esc(g.ratio || "4/5")}">
        <img src="${esc(g.thumb || g.image)}" alt="${esc(g.title)}" loading="lazy" decoding="async">
        <div class="ov"><i aria-hidden="true">↗</i><b>${esc(g.title)}</b><small>${esc(sub(g))}</small></div>
      </div>
      <div class="below"><b>${esc(g.title)}</b><small>${esc(sub(g))}</small></div>
    </button></li>`;

  // Hero filmstrip: featured designs
  $("#strip").innerHTML = featuredG.map((g, i) => `
    <li><button type="button" data-list="featured" data-i="${i}" aria-label="View ${esc(g.title)} full size">
      <div class="ph"><img src="${esc(g.thumb || g.image)}" alt="${esc(g.title)}" ${i < 4 ? "" : 'loading="lazy"'} decoding="async"></div>
      <div class="cap"><b>${esc(g.title)}</b></div>
    </button></li>`).join("");
  $$("[data-strip]").forEach(b => b.addEventListener("click", () => {
    const s = $("#strip"); s.scrollBy({ left: +b.dataset.strip * s.clientWidth * 0.8, behavior: "smooth" });
  }));

  $("#featuredGraphics").innerHTML = featuredG.map((g, i) => tile(g, i, "featured")).join("");
  $("#gCount").textContent = `${featuredG.length} of ${G.length} designs`;

  // Full gallery with category filters
  let gFilter = "All", gShown = G;
  const gCats = ["All", ...(S.graphicCategories || [])].filter(cat => cat === "All" || G.some(g => cats(g).includes(cat)));
  $("#gFilters").innerHTML = gCats.map(cat => {
    const n = cat === "All" ? G.length : G.filter(g => cats(g).includes(cat)).length;
    return `<button class="chip" type="button" data-cat="${esc(cat)}" aria-pressed="${cat === "All"}">${esc(cat)}<b>${n}</b></button>`;
  }).join("");
  const renderG = () => {
    gShown = gFilter === "All" ? G : G.filter(g => cats(g).includes(gFilter));
    $("#allGraphics").innerHTML = gShown.map((g, i) => tile(g, i, "all")).join("");
    $("#gAllCount").textContent = `${gShown.length} ${gShown.length === 1 ? "design" : "designs"}${gFilter === "All" ? "" : " · " + gFilter}`;
  };
  $("#gFilters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    gFilter = b.dataset.cat;
    $$("#gFilters .chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderG();
  });
  renderG();

  // Lightbox
  const lb = $("#lb");
  let lbList = [], at = 0;
  const show = i => {
    at = (i + lbList.length) % lbList.length;
    const g = lbList[at];
    $("#lbMedia").innerHTML = `<img src="${esc(g.image)}" alt="${esc(g.title)}">`;
    $("#lbTitle").textContent = g.title;
    $("#lbClient").textContent = g.client ? "For " + g.client : cats(g).join(" · ");
    $("#lbDesc").textContent = g.description || "";
    $("#lbN").textContent = `${at + 1} / ${lbList.length}`;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("button[data-list]"); if (!b) return;
    lbList = b.dataset.list === "all" ? gShown : featuredG;
    show(+b.dataset.i);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  });
  const closeLb = () => { if (lb.open) lb.close(); };
  $(".lb-x").addEventListener("click", closeLb);
  $(".lb-nav.prev").addEventListener("click", () => show(at - 1));
  $(".lb-nav.next").addEventListener("click", () => show(at + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-in") || e.target.id === "lbMedia") closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  // swipe on touch screens
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });

  /* =====================================================================
     4. VIDEOS: featured row, full gallery. A video loads only when played.
     ===================================================================== */
  const V = S.videos || [];
  const featuredV = V.filter(v => v.featured);
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const vcard = (v, i) => `
    <figure class="vcard is-${esc(v.orientation || "landscape")}" style="flex-grow:${v.orientation === "portrait" ? 0.5625 : 1.7778}">
      <div class="vbox" data-vid="${i}">
        <img src="${esc(v.poster)}" alt="" loading="lazy" decoding="async">
        <button type="button" class="vplay" aria-label="Play ${esc(v.title)}${v.duration ? ", " + esc(v.duration) : ""}"><span>${playIcon}</span><em>${esc(v.duration || "")}</em></button>
      </div>
      <figcaption><h4>${esc(v.title)}</h4>${v.client ? `<p class="vc">For ${esc(v.client)}</p>` : ""}<p>${esc(v.description || "")}</p></figcaption>
    </figure>`;
  $("#featuredVideos").innerHTML = featuredV.map(v => vcard(v, V.indexOf(v))).join("");
  $("#vCount").textContent = `${featuredV.length} of ${V.length} videos`;

  let vFilter = "All";
  const vCats = ["All", ...(S.videoCategories || [])].filter(cat => cat === "All" || V.some(v => cats(v).includes(cat)));
  $("#vFilters").innerHTML = vCats.map(cat => {
    const n = cat === "All" ? V.length : V.filter(v => cats(v).includes(cat)).length;
    return `<button class="chip" type="button" data-cat="${esc(cat)}" aria-pressed="${cat === "All"}">${esc(cat)}<b>${n}</b></button>`;
  }).join("");
  const renderV = () => {
    const shown = vFilter === "All" ? V : V.filter(v => cats(v).includes(vFilter));
    $("#allVideos").innerHTML = shown.map(v => vcard(v, V.indexOf(v))).join("");
    $("#vAllCount").textContent = `${shown.length} ${shown.length === 1 ? "video" : "videos"}${vFilter === "All" ? "" : " · " + vFilter}`;
  };
  $("#vFilters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    vFilter = b.dataset.cat;
    $$("#vFilters .chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    stopAll(); renderV();
  });
  renderV();

  const stopAll = (except) => $$("main video").forEach(x => { if (x !== except) x.pause(); });
  document.addEventListener("click", e => {
    const b = e.target.closest(".vplay"); if (!b) return;
    const box = b.closest(".vbox"), v = V[+box.dataset.vid];
    const el = document.createElement("video");
    el.src = v.video; el.poster = v.poster; el.controls = true; el.playsInline = true; el.preload = "auto";
    el.setAttribute("aria-label", v.title);
    box.replaceChildren(el);
    stopAll(el);
    el.play().catch(() => {});
    el.focus({ preventScroll: true });
  });
  // never more than one video playing
  document.addEventListener("play", e => { if (e.target.tagName === "VIDEO" && e.target !== iv) stopAll(e.target); }, true);

  /* =====================================================================
     5. EXPERIENCE
     ===================================================================== */
  $("#timeline").innerHTML = (S.experience || []).map(x => `
    <li class="job ${/present/i.test(x.period) ? "now" : ""}">
      <p class="when">${esc(x.period)}</p>
      <div><h3>${esc(x.org)}</h3><p>${esc(x.role)}</p></div>
    </li>`).join("");

  /* =====================================================================
     6. VIEWS (home / graphic gallery / video gallery) via the address hash
     ===================================================================== */
  const views = { "graphic-design-gallery": $("#graphic-design-gallery"), "video-gallery": $("#video-gallery") };
  const home = $("#view-home");
  const titles = { "graphic-design-gallery": "Graphic Design — Kingdom Creatives", "video-gallery": "Video Production — Kingdom Creatives" };
  const baseTitle = document.title;
  const navLinks = $$("nav#menu a[data-nav]");
  const setOn = id => navLinks.forEach(a => a.classList.toggle("on", a.dataset.nav === id));

  const route = (fromLoad) => {
    const h = decodeURIComponent(location.hash.slice(1));
    const gal = views[h];
    stopAll();
    if (gal) {
      home.hidden = true;
      Object.values(views).forEach(v => { v.hidden = v !== gal; });
      gal.style.animation = "none"; void gal.offsetWidth; gal.style.animation = "";
      document.title = titles[h];
      window.scrollTo({ top: 0, behavior: "instant" });
      setOn("portfolio");
      const hd = gal.querySelector("h1"); hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true });
      return;
    }
    const wasHidden = home.hidden;
    Object.values(views).forEach(v => { v.hidden = true; });
    home.hidden = false;
    document.title = baseTitle;
    const target = h && h !== "home" && h !== "top" ? document.getElementById(h) : null;
    if (wasHidden || fromLoad) {
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
      else if (wasHidden) window.scrollTo({ top: 0, behavior: "instant" });
    } else if (!target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  window.addEventListener("hashchange", () => route(false));
  route(true);
  // Clicking a link to the hash you're already on (e.g. "Home" twice) still scrolls
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.getAttribute("href") === location.hash && !views[location.hash.slice(1)]) {
      const t = document.getElementById(location.hash.slice(1));
      if (t && location.hash !== "#home") { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
      else { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    }
  });

  /* =====================================================================
     7. MOBILE MENU, ACTIVE SECTION, GENTLE REVEAL
     ===================================================================== */
  const btn = $(".menu-btn"), menu = $("#menu");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) setMenu(false); });

  // Highlight the nav item for the section in view
  const secs = [["home", "home"], ["about", "about"], ["services", "services"], ["portfolio", "portfolio"], ["experience", "about"], ["contact", "contact"]]
    .map(([id, sec]) => [document.getElementById(id), sec]).filter(x => x[0]);
  let ticking = false;
  const spy = () => {
    ticking = false;
    if (home.hidden) return;
    const line = window.innerHeight * 0.4;
    let cur = "home";
    secs.forEach(([el, sec]) => { if (el.getBoundingClientRect().top <= line) cur = sec; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
    setOn(cur);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();

  if ("IntersectionObserver" in window) {
    // (active nav item is tracked by the scroll listener below)
    // Only elements that start below the fold fade in; nothing visible at load is ever hidden.
    const revObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.remove("pre"); revObs.unobserve(en.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("pre"); revObs.observe(el); }
    });
  }
}
