/* =============================================================================
   SITE SCRIPT
   -----------------------------------------------------------------------------
   Builds the header, footer, project cards, carousels and skills from the data
   in content.js. You normally don't need to edit this file; edit content.js.
   ============================================================================= */
(() => {
  "use strict";

  // Path prefix back to the site root: "" on index.html, "../" inside /projects.
  // Each page sets it with <body data-root="...">.
  const root = document.body.dataset.root || "";
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Tiny element builder: h("a", { class: "btn", href: "#" }, "Text", childNode) */
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    el.append(...kids.flat().filter((k) => k != null && k !== false));
    return el;
  }

  /* ---------- Contact links (only the ones filled in content.js) ---------- */
  function contactLinks() {
    const out = [];
    if (SITE.email)    out.push({ label: "Email", href: `mailto:${SITE.email}` });
    if (SITE.github)   out.push({ label: "GitHub", href: SITE.github, external: true });
    if (SITE.linkedin) out.push({ label: "LinkedIn", href: SITE.linkedin, external: true });
    if (SITE.resume)   out.push({ label: "Résumé (PDF)", href: root + SITE.resume, external: true });
    return out;
  }
  const linkEl = (l, cls) =>
    h("a", { class: cls, href: l.href, target: l.external ? "_blank" : null, rel: l.external ? "noopener" : null }, l.label);

  /* ---------- Header and footer (same on every page) ---------- */
  function renderChrome() {
    const header = $("#site-header");
    if (header) {
      header.classList.add("site-header");
      header.append(
        h("div", { class: "wrap" },
          h("a", { class: "brand", href: root + "index.html" }, SITE.name),
          h("nav", { "aria-label": "Main" },
            h("ul", { class: "nav" }, SITE.nav.map((n) => h("li", {}, h("a", { href: root + n.href }, n.label)))))
        )
      );
    }
    const footer = $("#site-footer");
    if (footer) {
      footer.classList.add("site-footer");
      footer.append(
        h("div", { class: "wrap" },
          h("p", {}, `© ${new Date().getFullYear()} ${SITE.name}`),
          h("ul", {}, contactLinks().map((l) => h("li", {}, linkEl(l))))
        )
      );
    }
  }

  /* ---------- Image carousel ----------
     Native scroll-snap does the sliding (so touch swiping just works); buttons,
     dots and arrow keys call track.scrollTo. Used on home and project pages. */
  function carousel(images, label) {
    const track = h("div", { class: "car-track", tabindex: "0" },
      images.map((im, i) =>
        h("figure", { class: "slide", role: "group", "aria-roledescription": "slide", "aria-label": `${i + 1} of ${images.length}` },
          h("img", {
            src: root + im.src, alt: im.alt || "", width: 1600, height: 1000, loading: i ? "lazy" : "eager",
            // If an image file is missing, fall back to a neutral placeholder once.
            onerror: (e) => { e.target.onerror = null; e.target.src = root + "assets/img/placeholder.svg"; },
          }),
          h("figcaption", {}, im.caption || ""))));
    const el = h("div", { class: "carousel", role: "region", "aria-roledescription": "carousel", "aria-label": label }, track);
    if (images.length < 2) return el;

    const index = () => Math.round(track.scrollLeft / track.clientWidth);
    const go = (i) => {
      const n = images.length;
      track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    };
    const dots = images.map((_, i) =>
      h("button", { type: "button", "aria-label": `Show image ${i + 1}`, onclick: () => go(i) }));
    const setActive = () => dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === index());
      d.toggleAttribute("aria-current", i === index());
    });

    track.addEventListener("scroll", setActive, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(index() + 1); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); go(index() - 1); }
    });
    el.append(
      h("div", { class: "car-bar" },
        h("button", { class: "car-btn", type: "button", "aria-label": "Previous image", onclick: () => go(index() - 1) }, "‹"),
        h("div", { class: "car-dots" }, dots),
        h("button", { class: "car-btn", type: "button", "aria-label": "Next image", onclick: () => go(index() + 1) }, "›"))
    );
    setActive();
    return el;
  }

  /* ---------- Home page ---------- */
  function renderHome() {
    // Hero buttons: the primary button is in index.html; add the contact links after it.
    const heroLinks = $("#hero-links");
    if (heroLinks) contactLinks().forEach((l) => heroLinks.append(linkEl(l, "btn")));
    const contact = $("#contact-links");
    if (contact) contactLinks().forEach((l) => contact.append(linkEl(l, "btn")));

    // Project rows: image carousel + description + link to the full page.
    const list = $("#project-list");
    if (list) {
      PROJECTS.forEach((p) =>
        list.append(
          h("article", { class: "project", id: p.id },
            carousel(p.images, `${p.title} images`),
            h("div", { class: "project-body" },
              h("p", { class: "kicker" }, p.kicker),
              h("h3", {}, p.title),
              h("p", { class: "role" }, `${p.role} · ${p.dates}`),
              h("p", {}, p.summary),
              h("ul", { class: "tags", "aria-label": "Technologies" }, p.tags.map((t) => h("li", {}, t))),
              h("a", { class: "more", href: root + p.page }, "Read the full write-up")))));
    }

    const skills = $("#skills-grid");
    if (skills) {
      SKILLS.forEach((s) =>
        skills.append(h("div", { class: "skill-card" }, h("h3", {}, s.group),
          h("ul", { class: "tags" }, s.items.map((i) => h("li", {}, i))))));
    }

    const about = $("#about-body");
    if (about) about.append(...ABOUT.paragraphs.map((t) => h("p", {}, t)));
    const facts = $("#about-facts");
    if (facts) facts.append(...ABOUT.facts.flatMap((f) => [h("dt", {}, f.label), h("dd", {}, f.value)]));
  }

  /* ---------- Project pages (body has data-project="<id>") ---------- */
  function renderProjectPage(id) {
    const i = PROJECTS.findIndex((p) => p.id === id);
    if (i < 0) return;
    const p = PROJECTS[i];
    document.title = `${p.title} · ${SITE.name}`;
    $("#project-kicker").textContent = p.kicker;
    $("#project-title").textContent = p.title;
    $("#project-summary").textContent = p.summary;

    const meta = $("#project-meta");
    const row = (label, value) => h("div", {}, h("dt", {}, label), h("dd", {}, value));
    meta.append(row("Role", p.role), row("When", p.dates), row("Stack", p.tags.join(", ")));
    if (p.links && p.links.length) {
      meta.append(h("div", {}, h("dt", {}, "Links"),
        h("dd", {}, p.links.map((l, n) => [n ? " · " : "", h("a", { href: l.href, target: "_blank", rel: "noopener" }, l.label)]))));
    }

    $("#project-gallery").append(carousel(p.images, `${p.title} images`));

    // "Next project" card at the bottom wraps around to the first project.
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    $("#project-next").append(h("small", {}, "Next project"), h("strong", {}, next.title));
    $("#project-next").href = root + next.page;
  }

  /* ---------- Run ---------- */
  document.documentElement.dataset.todos = SITE.showTodos ? "on" : "off";
  document.querySelectorAll("[data-site]").forEach((n) => {
    const v = SITE[n.dataset.site];
    if (v) n.textContent = v; else n.hidden = true;
  });
  renderChrome();
  renderHome();
  if (document.body.dataset.project) renderProjectPage(document.body.dataset.project);
})();
