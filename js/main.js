/**
 * MZG Connect — page controller (English only)
 * Header/footer, hero arches, marquee, counters, filters, tilt cards,
 * team grid, contact channels, business pages and gallery lightbox.
 */
import { BUSINESSES, CATEGORY_FILTERS, DEVELOPERS, SITE_CONTACT, getBusinessById } from './businesses.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bizId = document.body.dataset.businessId;
const isHome = !bizId;

/* Site root, resolved from this module's own URL (/js/main.js -> /).
   Works from the home page AND from /businesses/*.html, and on sub-path hosting. */
const ROOT = new URL('../', import.meta.url);
const asset = (p) => (!p || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(p) ? p : new URL(String(p).replace(/^\/+/, ''), ROOT).href);

const svg = (d, fill) => `<svg class="icon" viewBox="0 0 24 24" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${d}</svg>`;
const ICON = {
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  up: svg('<path d="M12 19V5M5 12l7-7 7 7"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  pin: svg('<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  ig: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>'),
  in: svg('<path d="M4 9h4v11H4zM6 3.5a2.3 2.3 0 110 4.6 2.3 2.3 0 010-4.6zM10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.4 0 4 2.2 4 5.1V20h-4v-5.4c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20h-4z"/>', true),
  wa: svg('<path d="M3 21l1.6-4.8A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.1-1.1L3 21z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.8a3.5 3.5 0 01-1.5-1.5l.8-.8-1-2z"/>'),
};

/* Pick readable text color for any accent */
function onColor(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (L + 0.05) > (L + 0.05) / 0.062 ? '#fff' : '#2A1408';
}
const accentStyle = (hex) => `--accent:${hex};--on-accent:${onColor(hex)}`;

/* ---------- Header, mobile menu, footer ---------- */
const LINKS = [['Home', '#home'], ['Businesses', '#businesses'], ['About', '#about'], ['Team', '#developers'], ['Contact', '#contact']];
const href = (h) => (isHome ? h : asset(`index.html${h}`));
const brand = `<a href="${href('#home')}" class="brand" aria-label="MZG Connect home"><img src="${asset('assets/icons/mzg-logo.svg')}" alt="" width="36" height="36" /><span>MZG Connect</span></a>`;

function renderChrome() {
  const links = LINKS.map(([t, h]) => `<li><a href="${href(h)}" class="nav-link${!isHome && h === '#businesses' ? ' is-active' : ''}" data-target="${h.slice(1)}">${t}</a></li>`).join('');
  const header = $('#site-header');
  if (header) {
    header.innerHTML = `
      <div class="container hdr">${brand}
        <nav aria-label="Primary"><ul class="nav">${links}</ul></nav>
        <a class="btn btn--sm btn--chili hdr-cta" href="${href('#contact')}">Get a website</a>
        <button type="button" id="menu-open" class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${ICON.menu}</button>
      </div>
      <div id="menu" class="menu" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="menu-top">${brand}<button type="button" id="menu-close" class="burger" aria-label="Close menu">${ICON.close}</button></div>
        <ul>${LINKS.map(([t, h]) => `<li><a href="${href(h)}">${t}</a></li>`).join('')}</ul>
        <div class="menu-foot"><a class="btn btn--light btn--sm" href="${SITE_CONTACT.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="btn btn--light btn--sm" href="${SITE_CONTACT.emailHref}">Email</a></div>
      </div>`;
  }
  const footer = $('#site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>${brand}<p class="footer-tag">Muzaffargarh's local businesses, all in one place.</p></div>
          <div><h3>Explore</h3><ul>${LINKS.map(([t, h]) => `<li><a href="${href(h)}">${t}</a></li>`).join('')}</ul></div>
          <div><h3>Say hello</h3><ul>
            <li><a href="${SITE_CONTACT.emailHref}">Email</a></li>
            <li><a href="${SITE_CONTACT.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="${SITE_CONTACT.linkedinHref}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="${SITE_CONTACT.instagramHref}" target="_blank" rel="noopener noreferrer">Instagram</a></li></ul></div>
        </div>
        <div class="footer-bottom"><p>© 2026 MZG Connect, Muzaffargarh.</p><p>Built by ${DEVELOPERS.map((d) => d.name).join(', ').replace(/, ([^,]*)$/, ' & $1')}.</p></div>
      </div>`;
  }
  const up = $('#back-to-top');
  if (up) up.innerHTML = ICON.up;
}

function initMenu() {
  const menu = $('#menu'), openBtn = $('#menu-open'), closeBtn = $('#menu-close');
  if (!menu || !openBtn) return;
  const set = (open) => {
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    (open ? closeBtn : openBtn).focus();
  };
  openBtn.addEventListener('click', () => set(true));
  closeBtn.addEventListener('click', () => set(false));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => { menu.classList.remove('is-open'); document.body.classList.remove('menu-open'); openBtn.setAttribute('aria-expanded', 'false'); }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) set(false); });
  matchMedia('(min-width: 821px)').addEventListener('change', (e) => e.matches && set(false));
}

function initMobileBar() {
  const biz = bizId && getBusinessById(bizId);
  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML = biz
    ? `<a class="btn btn--light" href="tel:+${biz.whatsapp.match(/wa\.me\/(\d+\w*)/)?.[1] || ''}">${ICON.phone} Call</a><a class="btn btn--wa" href="${esc(biz.whatsapp)}" target="_blank" rel="noopener noreferrer">${ICON.wa} WhatsApp</a>`
    : `<a class="btn btn--light" href="#businesses">Businesses</a><a class="btn btn--chili" href="#contact">Get a website</a>`;
  document.body.appendChild(bar);
}

function initScrollUi() {
  const up = $('#back-to-top');
  if (up) {
    const f = () => up.classList.toggle('is-visible', scrollY > 420);
    addEventListener('scroll', f, { passive: true });
    f();
    up.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }
  if (!isHome || !('IntersectionObserver' in window)) return;
  const links = $$('.nav-link');
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.dataset.target === en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => io.observe(s));
}

function initCounters() {
  const els = $$('[data-count]');
  if (!els.length || reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const end = +en.target.dataset.count, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1100, 1);
      en.target.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  els.forEach((el) => { el.textContent = '0'; io.observe(el); });
}

/* ---------- Home ---------- */
function renderHero() {
  const arches = $('#hero-arches');
  if (arches) {
    const pick = ['al-khair-shawarma', 'flavor-bazzar', 'butt-brothers-electric-store', 'jameel-electronics-store'].map(getBusinessById);
    arches.innerHTML = pick.map((b, i) => `<a class="arch" style="${accentStyle(b.accentColor)}" href="${esc(asset(b.url))}" aria-label="${esc(b.name)}"><img src="${esc(asset(b.coverImage))}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" /><span>${esc(b.name)}</span></a>`).join('');
  }
  const track = $('#marquee-track');
  if (track) {
    const one = BUSINESSES.map((b) => `<span>${esc(b.name)}</span><span><i>✦</i></span>`).join('');
    track.innerHTML = one + one;
  }
}

let activeFilter = 'all';
function renderFilters() {
  const box = $('#category-filters');
  if (!box) return;
  box.innerHTML = CATEGORY_FILTERS.map((c) => `<button type="button" class="chip${c.key === activeFilter ? ' is-active' : ''}" data-key="${c.key}" aria-pressed="${c.key === activeFilter}">${esc(c.label)}</button>`).join('');
  $$('.chip', box).forEach((b) => b.addEventListener('click', () => { activeFilter = b.dataset.key; renderFilters(); renderGrid(); }));
}

function renderGrid() {
  const grid = $('#businesses-grid'), count = $('#businesses-count');
  if (!grid) return;
  const list = activeFilter === 'all' ? BUSINESSES : BUSINESSES.filter((b) => b.filterGroup === activeFilter);
  if (count) count.textContent = `Showing ${list.length} of ${BUSINESSES.length} businesses`;
  grid.innerHTML = list.map((b, i) => `
    <a class="card" href="${esc(asset(b.url))}" style="${accentStyle(b.accentColor)};--i:${i}" aria-label="${esc(b.name)}, ${esc(b.category)}">
      <div class="card-media"><img src="${esc(asset(b.coverImage))}" alt="${esc(b.coverAlt)}" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async" /><em>Open profile</em></div>
      <div class="card-body">
        <span class="sticker">${esc(b.category)}</span>
        <h3 class="card-name">${b.logo ? `<img class="business-logo" src="${esc(asset(b.logo))}" alt="" loading="lazy" />` : ""}<span>${esc(b.name)}</span></h3>
        <p>${esc(b.shortDesc)}</p>
        <span class="loc">${ICON.pin}<span>${esc(b.location)}</span></span>
      </div>
    </a>`).join('');
  if (!reduce && matchMedia('(hover: hover)').matches) $$('.card', grid).forEach(tilt);
  fallbacks(grid);
}

function tilt(card) {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    card.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
  });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
}

function renderTeam() {
  const grid = $('#developers-grid');
  if (!grid) return;
  grid.innerHTML = DEVELOPERS.map((d) => `
    <article class="dev" data-dev="${esc(d.id)}">
      <div class="dev-photo"><img src="${esc(asset(d.image))}" alt="Portrait of ${esc(d.name)}" loading="lazy" decoding="async" /></div>
      <div class="dev-info">
        <span class="dev-role">[ ${esc(d.role)} ]</span>
        <h3 class="dev-name">${esc(d.name)}</h3>
        <p class="dev-bio">${esc(d.bio)}</p>
        <div class="soc">
          <a href="${esc(d.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(d.name)} on Instagram">${ICON.ig}</a>
          <a href="${esc(d.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(d.name)} on LinkedIn">${ICON.in}</a>
          <a href="mailto:${esc(d.email)}" aria-label="Email ${esc(d.name)}">${ICON.mail}</a>
        </div>
      </div>
    </article>`).join('');
  fallbacks(grid);
}

function renderChannels() {
  const box = $('#contact-channels');
  if (!box) return;
  const items = [
    ['Email', ICON.mail, SITE_CONTACT.email, SITE_CONTACT.emailHref],
    ['WhatsApp', ICON.wa, SITE_CONTACT.whatsappDisplay, SITE_CONTACT.whatsappHref],
    ['LinkedIn', ICON.in, SITE_CONTACT.linkedinDisplay, SITE_CONTACT.linkedinHref],
    ['Instagram', ICON.ig, SITE_CONTACT.instagramDisplay, SITE_CONTACT.instagramHref],
  ];
  box.innerHTML = items.map(([l, ic, v, h]) => `<a class="channel" href="${esc(h)}" ${l === 'Email' ? '' : 'target="_blank" rel="noopener noreferrer"'}><b>${ic}${l}</b><span>${esc(v)}</span></a>`).join('');
}

/* ---------- Business page ---------- */
let shots = [], shotIndex = 0, lastFocus = null;
function renderBusiness(id) {
  const b = getBusinessById(id);
  if (!b) return;
  document.documentElement.style.cssText += `;${accentStyle(b.accentColor)}`;
  document.title = `${b.name} — MZG Connect`;
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  set('#b-crumb', esc(b.name));
  set('#b-name', `${b.logo ? `<img class="profile-logo" src="${esc(asset(b.logo))}" alt="" />` : ""}<span>${esc(b.name)}</span>`);
  set('#b-tag', esc(b.shortDesc));
  set('#b-chips', `<span class="sticker">${esc(b.category)}</span><span class="sticker">${esc(b.hours)}</span><span class="sticker">${esc(b.location)}</span>`);
  set('#b-cover', `<img src="${esc(asset(b.coverImage))}" alt="${esc(b.coverAlt)}" loading="eager" decoding="async" />`);
  set('#b-prose', b.about.map((p) => `<p>${esc(p)}</p>`).join(''));
  set('#b-facts', [['Category', b.category], ['Location', b.location], ['Opening hours', b.hours], ['Known for', b.specialty]].map(([k, v]) => `<div class="fact"><small>${k}</small><b>${esc(v)}</b></div>`).join(''));
  shots = b.gallery;
  set('#b-gallery', shots.map((g, i) => `<button type="button" class="shot" data-i="${i}" aria-label="Enlarge photo: ${esc(g.caption)}"><img src="${esc(asset(g.src))}" alt="${esc(g.alt)}" loading="lazy" decoding="async" /><span class="sticker">${esc(g.caption)}</span></button>`).join(''));
  $$('.shot').forEach((s) => s.addEventListener('click', () => openShot(+s.dataset.i, s)));
  set('#b-reviews', b.reviews.map((r) => `<article class="review"><q>${esc(r.text)}</q><footer><i>${esc(r.author[0])}</i>${esc(r.author)}</footer></article>`).join(''));
  set('#b-cta-name', `Say hello to ${esc(b.name)}`);
  set('#b-cta-info', `<dl><div><dt>Where: </dt><dd>${esc(b.location)}</dd></div><div><dt>When: </dt><dd>${esc(b.hours)}</dd></div><div><dt>Phone: </dt><dd>${esc(b.phoneDisplay)}</dd></div></dl>`);
  const wa = $('#b-wa'); if (wa) wa.href = b.whatsapp;
  fallbacks();
}

function initLightbox() {
  const box = $('#lightbox');
  if (!box) return;
  $('#lb-close').addEventListener('click', closeShot);
  $('#lb-prev').addEventListener('click', () => step(-1));
  $('#lb-next').addEventListener('click', () => step(1));
  box.addEventListener('click', (e) => { if (e.target === box) closeShot(); });
  addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeShot();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}
function paintShot() {
  const g = shots[shotIndex];
  $('#lb-img').src = asset(g.src); $('#lb-img').alt = g.alt;
  $('#lb-cap').textContent = `${g.caption} (${shotIndex + 1} of ${shots.length})`;
}
function openShot(i, trigger) {
  lastFocus = trigger; shotIndex = i; paintShot();
  $('#lightbox').classList.add('is-open'); document.body.style.overflow = 'hidden';
  $('#lb-close').focus();
}
function closeShot() {
  $('#lightbox').classList.remove('is-open'); document.body.style.overflow = '';
  lastFocus?.focus();
}
function step(d) { shotIndex = (shotIndex + d + shots.length) % shots.length; paintShot(); }

/* Broken-image fallback: show a colored block instead of a broken icon */
function fallbacks(root = document) {
  $$('img', root).forEach((img) => {
    if (img.dataset.fb) return;
    img.dataset.fb = '1';
    img.addEventListener('error', () => { img.style.visibility = 'hidden'; img.parentElement.style.background = 'var(--gold)'; });
  });
}

/* ---------- Boot ---------- */
renderChrome();
initMenu();
initMobileBar();
initScrollUi();
if (isHome) {
  renderHero(); renderFilters(); renderGrid(); renderTeam(); renderChannels(); initCounters();
} else {
  renderBusiness(bizId); initLightbox();
}
fallbacks();
