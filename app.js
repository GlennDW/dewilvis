import { sites, navigationItems, signedInNavigationItems } from "./site-registry.js";
import { applyAppearance } from "./appearance.js";
import { mountAppearance } from "./appearance-ui.js";

const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
})[character]);

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const siteGrid = document.querySelector("[data-site-grid]");
if (siteGrid) {
  siteGrid.innerHTML = sites.map((site) => `
    <article class="site-card site-card-${site.accent} reveal" id="${site.id}">
      <div class="site-card-top"><span>${site.number}</span><span class="status-pill">${escapeHtml(site.status)}</span></div>
      <img class="site-card-icon" src="${site.icon}" width="5500" height="5500" alt="" loading="lazy">
      <div><p class="eyebrow">${escapeHtml(site.kicker)}</p><h3>${escapeHtml(site.name)}</h3><p>${escapeHtml(site.description)}</p></div>
      ${site.state === "live" || site.id === "instagram" ? `<a class="site-card-action" href="${escapeHtml(site.href)}">${site.id === "lab" ? "Open het lab" : site.id === "recipes" ? "Open de recepten" : site.id === "private" ? "Open de privéplekken" : "Open het dashboard"} <span aria-hidden="true">↗</span></a>` : `<span class="site-card-action">${site.requiresAuth ? "Klaar voor toegang" : "Binnenkort verkennen"} <span aria-hidden="true">↗</span></span>`}
    </article>
  `).join("");
}

const menuToggle = document.querySelector("[data-menu-toggle]");
if (menuToggle) {
  const overlay = document.createElement("div");
  overlay.className = "menu-overlay";
  overlay.dataset.menuOverlay = "";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="menu-overlay-panel" role="dialog" aria-modal="true" aria-labelledby="menu-overlay-title">
      <div class="overlay-head shell">
        <a class="brand overlay-brand" href="/index.html">
          <img src="${new URL("./ClearBG/DeWilVis-whale-blue.png", import.meta.url).href}" width="5500" height="5500" alt="">
          <span>De WilVis</span>
        </a>
        <div class="overlay-actions">
          <a class="overlay-account" href="${new URL('./private.html', import.meta.url).href}" data-overlay-link aria-label="Privéplekken en aanmelden">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 21v-2a7 7 0 0 1 14 0v2"></path></svg>
          </a>
          <button class="menu-close" type="button" data-menu-close aria-label="Sluit menu">
            <span></span><span></span>
          </button>
        </div>
      </div>
      <div class="overlay-content">
      <nav class="overlay-nav shell" aria-label="Alle plekken" id="menu-overlay-title">
        <p class="eyebrow">Alle plekken</p>
        <ol>

        </ol>
      </nav>
      <p class="overlay-foot shell">Home of De WilVis · Gent, België</p>
      </div>
    </div>
  `;
  document.body.append(overlay);
  applyAppearance();
  const actions = overlay.querySelector('.overlay-actions');
  mountAppearance(actions, actions.firstElementChild);

  const menuItems = overlay.querySelector(".overlay-nav ol");
  const renderHouseLinks = (signedIn) => {
    menuItems.innerHTML = (signedIn ? signedInNavigationItems : navigationItems).map((item, index) => `
      <li><a href="${escapeHtml(item.href)}" data-overlay-link>
        <span class="overlay-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="overlay-name">${escapeHtml(item.name)}</span>
        <span class="overlay-arrow" aria-hidden="true">↗</span>
      </a></li>`).join("");
  };
  const refreshHouseSession = async () => {
    try {
      const response = await fetch("https://drinks.dewilvis.be/api/me", {
        credentials: "include", cache: "no-store", signal: AbortSignal.timeout(10000),
      });
      renderHouseLinks(response.ok);
    } catch { renderHouseLinks(false); }
  };
  renderHouseLinks(false);
  refreshHouseSession();
  window.addEventListener("dewilvis-session-change", refreshHouseSession);
  window.addEventListener("pageshow", refreshHouseSession);

  const closeButton = overlay.querySelector("[data-menu-close]");
  let previouslyFocused = null;
  let openingFrame = null;

  const setMenu = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    overlay.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (open) {
      previouslyFocused = document.activeElement;
      openingFrame = requestAnimationFrame(() => {
        openingFrame = null;
        overlay.classList.add("is-open");
        closeButton.focus();
      });
    } else {
      if (openingFrame !== null) cancelAnimationFrame(openingFrame);
      openingFrame = null;
      overlay.classList.remove("is-open");
      previouslyFocused?.focus();
    }
  };

  menuToggle.addEventListener("click", () => setMenu(true));
  closeButton.addEventListener("click", () => setMenu(false));
  overlay.addEventListener("click", (event) => { if (event.target.closest("[data-overlay-link]")) setMenu(false); });
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
    if (event.key !== "Tab") return;
    const focusable = [...overlay.querySelectorAll("a[href], button:not([disabled])")];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

const menuList = document.querySelector("[data-menu-list]");
const filterRow = document.querySelector("[data-menu-filters]");
const searchInput = document.querySelector("[data-menu-search]");

if (menuList && filterRow && searchInput) {
  let menuGroups = [];
  let activeFilter = "all";
  let query = "";

  const renderFilters = () => {
    const filters = [{ id: "all", label: "Alles" }, ...menuGroups];
    filterRow.innerHTML = filters.map((filter) => `
      <button type="button" class="filter-chip" data-filter="${filter.id}" aria-pressed="${filter.id === activeFilter}">${escapeHtml(filter.label)}</button>
    `).join("");
  };

  const renderMenu = () => {
    const normalizedQuery = query.trim().toLocaleLowerCase("nl");
    const groups = menuGroups
      .map((group) => ({ ...group, items: group.items.filter((item) => item.join(" ").toLocaleLowerCase("nl").includes(normalizedQuery)) }))
      .filter((group) => group.items.length);

    menuList.innerHTML = groups.length ? groups.map((group) => `
      <article class="menu-group" id="menu-${group.id}">
        <header><p class="eyebrow">${escapeHtml(group.label)}</p><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.intro)}</p></header>
        <ul>${group.items.map(([name, details]) => `<li><span class="drink-name">${escapeHtml(name)}</span>${details ? `<span class="drink-detail">${escapeHtml(details)}</span>` : ""}</li>`).join("")}</ul>
        ${group.footnote ? `<p class="menu-footnote">${escapeHtml(group.footnote)}</p>` : ""}
      </article>
    `).join("") : `
      <div class="empty-state"><span aria-hidden="true">○</span><h2>Niets gevonden</h2><p>Probeer een andere naam of toon opnieuw alle drankjes.</p><button class="button button-primary" type="button" data-reset-menu>Wis zoekopdracht</button></div>
    `;
    menuList.setAttribute("aria-busy", "false");
  };

  const loadMenu = async () => {
    menuList.setAttribute("aria-busy", "true");
    searchInput.disabled = true;
    const local = ["localhost", "127.0.0.1", "drinks.dewilvis.be"].includes(location.hostname);
    try {
      const response = await fetch(local ? "/api/menu" : "https://drinks.dewilvis.be/api/menu", { credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error("menu");
      const data = await response.json();
      if (!Array.isArray(data.groups)) throw new Error("menu");
      menuGroups = data.groups;
      if (!menuGroups.some(group => group.id === activeFilter)) activeFilter = "all";
      renderFilters();
      renderMenu();
      searchInput.disabled = !menuGroups.length;
      if (!menuGroups.length) menuList.innerHTML = '<div class="empty-state"><h2>Even geen drankjes op de kaart.</h2><p>Vraag ons wat we vandaag kunnen aanbieden.</p></div>';
    } catch {
      menuGroups = [];
      filterRow.innerHTML = "";
      menuList.innerHTML = '<div class="empty-state"><h2>De drankkaart is even niet bereikbaar.</h2><p>Vraag ons wat er vandaag beschikbaar is.</p><button class="button button-primary" type="button" data-retry-menu>Opnieuw laden</button></div>';
    } finally { menuList.setAttribute("aria-busy", "false"); }
  };
  menuList.addEventListener("click", event => { if (event.target.closest("[data-retry-menu]")) loadMenu(); });
  loadMenu();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadMenu(); });
  filterRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderFilters();
    renderMenu();
    {
      requestAnimationFrame(() => {
        const section = menuList.querySelector(activeFilter === "all" ? ".menu-group" : `#menu-${CSS.escape(activeFilter)}`);
        if (!section) return;
        const heading = section.querySelector("h2") || section;
        const tools = document.querySelector(".menu-tools");
        const toolsOffset = tools?.getBoundingClientRect().height ?? 0;
        const stickyTop = tools ? parseFloat(getComputedStyle(tools).top) || 0 : 0;
        const targetTop = heading.getBoundingClientRect().top + window.scrollY - stickyTop - toolsOffset - 16;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
    }
  });
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    renderMenu();
  });
  menuList.addEventListener("click", (event) => {
    if (!event.target.closest("[data-reset-menu]")) return;
    query = "";
    activeFilter = "all";
    searchInput.value = "";
    searchInput.focus();
    renderFilters();
    renderMenu();
  });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealNodes = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });
  revealNodes.forEach((node) => observer.observe(node));
}

const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 520);
  updateBackToTop();
  window.addEventListener("scroll", updateBackToTop, { passive: true });
}

if (location.hostname === "dewilvis.be" && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
