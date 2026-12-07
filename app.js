/* Renders the portfolio from content.js. You normally don't need to edit this file. */
{
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  document.documentElement.classList.add("js");
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Contact links ---------- */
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
    `<li><a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}: ${esc(s.handle)}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${icons[s.name] || ""}</svg>${esc(s.name)}</a></li>`).join("");

  /* ---------- Portfolio grid + filters ---------- */
  const P = S.projects;
  let current = "All", shown = P;
  const filters = $(".filters");
  const cats = ["All", ...S.categories];
  filters.innerHTML = cats.map(cat => {
    const n = cat === "All" ? P.length : P.filter(p => p.categories.includes(cat)).length;
    return `<button class="chip" type="button" data-cat="${esc(cat)}" aria-pressed="${cat === "All"}">${esc(cat)}<b>${n}</b></button>`;
  }).join("");

  const grid = $("#grid");
  const render = () => {
    shown = current === "All" ? P : P.filter(p => p.categories.includes(current));
    grid.innerHTML = shown.map((p, i) => `
      <li class="tile" style="animation-delay:${Math.min(i, 8) * 60}ms">
        <button type="button" data-i="${i}" aria-label="View ${esc(p.title)}">
          <div class="media">
            <img src="${esc(p.type === "video" ? p.poster : p.thumb)}" alt="${esc(p.title)}" loading="lazy" decoding="async" width="640" height="800">
            ${p.type === "video" ? `<span class="play">Video · ${esc(p.duration)}</span>` : ""}
            <span class="view"><span>${p.type === "video" ? "Play video" : "View project"}</span><i>↗</i></span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.client || p.categories[0])}</p>
        </button>
      </li>`).join("");
    $(".count").textContent = `Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"}${current === "All" ? "" : " in " + current}`;
  };
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    current = b.dataset.cat;
    filters.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  });
  render();

  /* ---------- Lightbox ---------- */
  const lb = $("#lb"), media = $("#lbMedia");
  let at = 0;
  const show = i => {
    at = (i + shown.length) % shown.length;
    const p = shown[at];
    media.innerHTML = p.type === "video"
      ? `<video src="${esc(p.video)}" poster="${esc(p.poster)}" controls playsinline autoplay></video>`
      : `<img src="${esc(p.image)}" alt="${esc(p.title)}">`;
    $("#lbTitle").textContent = p.title;
    $("#lbClient").textContent = p.client ? "For " + p.client : "";
    $("#lbDesc").textContent = p.description;
    $("#lbTags").textContent = p.categories.join(" · ");
  };
  const close = () => { media.innerHTML = ""; if (lb.open) lb.close(); };
  grid.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    show(+b.dataset.i);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  });
  $(".lb-x").addEventListener("click", close);
  $(".lb-nav.prev").addEventListener("click", () => show(at - 1));
  $(".lb-nav.next").addEventListener("click", () => show(at + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-in")) close(); });
  lb.addEventListener("close", () => { media.innerHTML = ""; });
  document.addEventListener("keydown", e => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });

  /* ---------- Video showcase ----------
     The featured video spans the full width; the rest sit in rows of up to 3,
     sized so every video in a row has the same height whatever its shape. */
  const vids = P.filter(p => p.type === "video");
  const feat = vids.find(v => v.featured);
  const rest = vids.filter(v => v !== feat);
  const card = (v, cls) => `
    <figure class="vid is-${esc(v.orientation)} ${cls} reveal" style="flex-grow:${v.orientation === "portrait" ? 0.5625 : 1.7778}">
      <video src="${esc(v.video)}" poster="${esc(v.poster)}" controls playsinline preload="none" aria-label="${esc(v.title)}"></video>
      <figcaption><h3>${esc(v.title)}</h3><p>${esc(v.description)} <span class="dur">${esc(v.duration)}</span></p></figcaption>
    </figure>`;
  let rows = "";
  for (let i = 0; i < rest.length; i += 3) rows += `<div class="vrow">${rest.slice(i, i + 3).map(v => card(v, "")).join("")}</div>`;
  $("#vidGrid").innerHTML = (feat ? card(feat, "vfeat") : "") + rows;
  // Only one video plays at a time
  document.addEventListener("play", e => {
    document.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); });
  }, true);

  /* ---------- Experience timeline ---------- */
  $("#timeline").innerHTML = S.experience.map(x => `
    <li class="job reveal ${/present/i.test(x.period) ? "now" : ""}">
      <p class="when">${esc(x.period)}</p>
      <h3>${esc(x.org)}</h3>
      <p>${esc(x.role)}</p>
    </li>`).join("");

  /* ---------- Mobile menu ---------- */
  const btn = $(".menu-btn"), menu = $("#menu");
  const setMenu = open => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Active nav link + scroll reveal ---------- */
  const links = [...menu.querySelectorAll("a[href^='#']")];
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(el => revealObs.observe(el));
    const navObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(s => navObs.observe(s));
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }
}
