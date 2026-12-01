/* Mise Studio — premium motion layer. Pure JS, no dependencies.
   Works after main.js has rendered the page. Skipped entirely when the visitor prefers reduced motion. */
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  let started = false;

  function start() {
    if (started) return;
    const main = document.querySelector('main');
    if (!main || !main.children.length) return;
    started = true;
    document.body.classList.add('mx-ready');
    progress(); header(); split(); reveal(); counters(); tilt(); magnetic(); glow(); parallax(); transitions();
  }

  /* ---- reading progress bar ---- */
  function progress() {
    const bar = document.createElement('div'); bar.className = 'mx-progress'; document.body.appendChild(bar);
    const h = () => { const m = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; };
    addEventListener('scroll', h, { passive: true }); h();
  }

  /* ---- header shadow ---- */
  function header() {
    const el = document.querySelector('header, .site-header'); if (!el) return;
    const f = () => el.classList.toggle('mx-scrolled', scrollY > 24);
    addEventListener('scroll', f, { passive: true }); f();
  }

  /* ---- headline word-by-word rise ---- */
  function split() {
    $$('main h1, main .hx-head h2, main .section-head h2').forEach((h, n) => {
      if (h.querySelector('img, svg, input') || h.dataset.mxSplit) return;
      h.dataset.mxSplit = '1';
      let i = 0;
      const walk = node => {
        [...node.childNodes].forEach(c => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
              const w = document.createElement('span'); w.className = 'mx-w';
              const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--mx-i', i++);
              w.appendChild(s); frag.appendChild(w);
            });
            c.replaceWith(frag);
          } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
        });
      };
      walk(h);
      h.classList.add('mx-split');
      if (h.tagName === 'H1') h.style.setProperty('--mx-base', '150ms');
      io.observe(h);
    });
  }

  /* ---- scroll reveal ---- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('mx-in'); io.unobserve(e.target); } });
  }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });

  function reveal() {
    const sel = [
      'main .eyebrow', 'main .hx-kicker', 'main .hx-head > p', 'main .section-head > p', 'main .section-head > a',
      'main .hx1-tile', 'main .hx1-stat', 'main .hx1-next', 'main .hx1-intro',
      'main .hx1-crave-item', 'main .hx1-mc', 'main .hx1-od', 'main .hx1-voice', 'main .hx1-flow',
      'main .hx1-chef-copy', 'main .hx1-chef-panel', 'main .hx1-group-copy', 'main .hx1-faq > *',
      'main .hx2-term', 'main .hx2-row', 'main .hx2-page', 'main .hx2-quote', 'main .hx2-gift > *',
      'main .hx2-visit-copy', 'main .hx2-plan-panelwrap', 'main .hx2-art-main', 'main .hx2-journal-card',
      'main .hx-band > *', 'main .class-card', 'main .chef-card', 'main .stat-item', 'main .story-copy',
      'main .workshop-feature .copy', 'main .workshop-row', 'main .ws-format', 'main .price-card', 'main .plan-card',
      'main .gallery-tile', 'main .detail-list-item', 'main .contact-info-item', 'main .article-layout > *',
      'main .editorial-copy > p', 'main .editorial-copy > h2', 'main .auth-form', 'main .faq-item', 'main .summary-line'
    ].join(',');
    const used = new Set();
    $$(sel).forEach(el => {
      if (el.closest('.mx-split') || used.has(el) || el.closest('.mx-reveal')) return;
      used.add(el);
      el.classList.add('mx-reveal');
      /* stagger siblings that sit in the same grid/row */
      const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('mx-reveal') || used.has(c)) : [];
      const idx = Math.max(0, sibs.indexOf(el));
      el.style.setProperty('--mx-delay', Math.min(idx, 7) * 90 + 'ms');
      io.observe(el);
    });

    /* directional entrances for two-column splits */
    $$('main .hx1-chef-copy, main .story-copy, main .workshop-feature .copy, main .hx2-visit-copy, main .hx1-group-copy').forEach(e => e.classList.add('mx-left'));
    $$('main .hx1-chef-panel, main .story-photo, main .workshop-feature .photo').forEach(e => e.classList.add('mx-right'));

    /* photo unveil */
    $$('main .story-photo, main .workshop-feature .photo, main .hx1-group-photo, main .hx2-gift-photo, main .hx2-visit-photo, main .hx2-art-main, main .hx2-nb-photo, main .hx1-photo, main .hx1-photo2, main .auth-image')
      .forEach(e => { if (e.querySelector(':scope > img') || e.querySelector('img')) { e.classList.remove('mx-reveal'); e.classList.add('mx-unveil'); io.observe(e); } });
    $$('main .mx-unveil').forEach(e => { if (e.querySelector(':scope > img') === null) { const i = e.querySelector('img'); if (i) i.style.transform = 'scale(1.14)'; } });
  }

  /* ---- number counters ---- */
  function counters() {
    const targets = $$('main .stat-item strong, main .hx1-stat b, main .hx1-stat strong, main .hx2-facts b, main .hx2-facts li b')
      .filter(el => /^\s*[\d,.]+\s*[+%LKk]?\s*$/.test(el.textContent));
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      const el = e.target, txt = el.textContent.trim(), m = txt.match(/^([\d,.]+)(.*)$/); if (!m) return;
      const end = parseFloat(m[1].replace(/,/g, '')), suf = m[2], dec = (m[1].split('.')[1] || '').length, t0 = performance.now(), dur = 1600;
      el.dataset.mxCount = '1';
      const tick = t => { const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 4)); el.textContent = v.toFixed(dec) + suf; if (p < 1) requestAnimationFrame(tick); else el.textContent = txt; };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    targets.forEach(el => co.observe(el));
  }

  /* ---- 3D tilt on cards (pointer devices only) ---- */
  function tilt() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    $$('main .class-card, main .hx1-mc, main .hx1-voice, main .hx1-tile, main .ws-format, main .price-card, main .plan-card, main .chef-card').forEach(el => {
      el.classList.add('mx-tilt');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--mx-ry', (x * 7).toFixed(2) + 'deg'); el.style.setProperty('--mx-rx', (-y * 7).toFixed(2) + 'deg');
        el.classList.add('mx-tilting');
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('mx-tilting'); el.style.removeProperty('--mx-rx'); el.style.removeProperty('--mx-ry'); });
    });
  }

  /* ---- magnetic buttons ---- */
  function magnetic() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    $$('.btn-mise, .hx-btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx-mx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px');
        b.style.setProperty('--mx-my', ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx-mx', '0px'); b.style.setProperty('--mx-my', '0px'); });
    });
  }

  /* ---- cursor glow on plum / butter bands ---- */
  function glow() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    $$('main .hx-band, main .hx2-hero, main .hx1-railwrap, main .chef-band, main .hx2-quote').forEach(el => {
      el.classList.add('mx-glow');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx-gx', (e.clientX - r.left) + 'px'); el.style.setProperty('--mx-gy', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---- parallax: banner background + floating hero art ---- */
  function parallax() {
    const banners = $$('.has-banner-image'), floats = $$('.hx2-art-round, .hx2-art-tile');
    floats.forEach((f, i) => { f.dataset.mxFloat = ''; f.dataset.mxSpeed = i ? '-.06' : '.05'; });
    let ticking = false;
    const run = () => {
      ticking = false;
      banners.forEach(b => { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; b.style.setProperty('--mx-bg', (-r.top * .18).toFixed(1) + 'px'); });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    /* banners are added a moment after render, so refresh the list once */
    setTimeout(() => { banners.length = 0; $$('.has-banner-image').forEach(b => banners.push(b)); run(); }, 900);
    run();
  }

  /* ---- soft fade between pages ---- */
  function transitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/.test(href)) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin && location.protocol !== 'file:') return;
      if (u.pathname === location.pathname && u.hash) return;
      e.preventDefault(); document.body.classList.add('mx-leaving');
      setTimeout(() => { location.href = a.href; }, 260);
    });
    addEventListener('pageshow', ev => { if (ev.persisted) document.body.classList.remove('mx-leaving'); });
  }

  /* main.js renders the page into <main>; wait for it, then start */
  const boot = () => {
    start();
    if (!started) new MutationObserver((_, o) => { start(); if (started) o.disconnect(); }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0)); else setTimeout(boot, 0);
})();
