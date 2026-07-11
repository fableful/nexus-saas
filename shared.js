/* ============================================================
   NEXUS — shared.js
   All interactivity for every page. No build step, no modules.
   Order of operations:
     1. Inject shared chrome (nav, drawer, footer, cursor)
     2. Loader
     3. Smooth scroll (Lenis) + GSAP/ScrollTrigger animations
     4. Components: accordion, tabs, pricing toggle, filters,
        forms, copy buttons, load-more, page transitions
   Everything is defensive: if a CDN fails (offline), the page
   still renders and remains fully usable.
   ============================================================ */
(function () {
  'use strict';

  var PAGES = [
    { key: 'product',   label: 'Product',   href: 'product.html' },
    { key: 'pricing',   label: 'Pricing',   href: 'pricing.html' },
    { key: 'customers', label: 'Customers', href: 'customers.html' },
    { key: 'company',   label: 'Company',   href: 'company.html' },
    { key: 'docs',      label: 'Docs',      href: 'docs.html' },
    { key: 'changelog', label: 'Changelog', href: 'changelog.html' },
    { key: 'blog',      label: 'Blog',      href: 'blog.html' }
  ];

  var body = document.body;
  var page = body.getAttribute('data-page') || '';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  /* Flag JS-driven hidden states only when we can actually animate them. */
  if (hasGsap && !reduced) document.documentElement.classList.add('js');

  /* ---------- 1. Inject shared chrome ---------- */

  function navLink(p) {
    var active = p.key === page ? ' class="active" aria-current="page"' : '';
    return '<li><a href="' + p.href + '"' + active + '>' + p.label + '</a></li>';
  }

  var navHTML =
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<header class="nav" id="site-nav">' +
      '<a class="nav-logo" href="index.html" aria-label="NEXUS home"><span class="dot"></span>NEXUS</a>' +
      '<nav aria-label="Primary"><ul class="nav-links">' + PAGES.map(navLink).join('') + '</ul></nav>' +
      '<div class="nav-actions">' +
        '<a class="nav-signin" href="contact.html">Sign in</a>' +
        '<a class="btn btn-primary btn-sm" href="pricing.html" data-magnetic="0.25">Get Started &rarr;</a>' +
        '<button class="nav-burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>' +
    '</header>' +
    '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
      '<button class="drawer-close" aria-label="Close menu">&times;</button>' +
      '<a href="index.html"' + (page === 'index' ? ' class="active"' : '') + '>Home</a>' +
      PAGES.map(function (p) {
        return '<a href="' + p.href + '"' + (p.key === page ? ' class="active"' : '') + '>' + p.label + '</a>';
      }).join('') +
      '<a href="contact.html"' + (page === 'contact' ? ' class="active"' : '') + '>Contact</a>' +
      '<a class="btn btn-primary btn-lg drawer-cta" href="pricing.html">Get Started &rarr;</a>' +
    '</div>';

  var footerHTML =
    '<footer class="footer">' +
      '<div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<a class="nav-logo" href="index.html"><span class="dot"></span>NEXUS</a>' +
          '<p>The AI analytics platform built for modern teams. Ship insights 10&times; faster.</p>' +
          '<form class="newsletter" data-fake-form>' +
            '<label class="sr-only" for="footer-email" style="position:absolute;left:-9999px">Email</label>' +
            '<input id="footer-email" type="email" placeholder="Work email" required>' +
            '<button type="submit" aria-label="Subscribe">&rarr;</button>' +
          '</form>' +
        '</div>' +
        '<div><h4>Product</h4><ul>' +
          '<li><a href="product.html">Features</a></li>' +
          '<li><a href="pricing.html">Pricing</a></li>' +
          '<li><a href="product.html#integrations">Integrations</a></li>' +
          '<li><a href="changelog.html">Changelog</a></li>' +
          '<li><a href="docs.html">Docs</a></li>' +
        '</ul></div>' +
        '<div><h4>Company</h4><ul>' +
          '<li><a href="company.html">About</a></li>' +
          '<li><a href="company.html#careers">Careers</a></li>' +
          '<li><a href="customers.html">Customers</a></li>' +
          '<li><a href="blog.html">Blog</a></li>' +
          '<li><a href="contact.html">Contact</a></li>' +
        '</ul></div>' +
        '<div><h4>Resources</h4><ul>' +
          '<li><a href="docs.html">Documentation</a></li>' +
          '<li><a href="docs.html#api">API Reference</a></li>' +
          '<li><a href="changelog.html">System Status</a></li>' +
          '<li><a href="blog.html">Community</a></li>' +
          '<li><a href="contact.html">Support</a></li>' +
        '</ul></div>' +
        '<div><h4>Legal</h4><ul>' +
          '<li><a href="contact.html">Privacy</a></li>' +
          '<li><a href="contact.html">Terms</a></li>' +
          '<li><a href="product.html#security">Security</a></li>' +
          '<li><a href="product.html#security">GDPR</a></li>' +
          '<li><a href="product.html#security">Compliance</a></li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>&copy; 2026 NEXUS Inc. &middot; San Francisco</span>' +
        '<div class="socials">' +
          '<a href="#" aria-label="X (Twitter)">𝕏</a>' +
          '<a href="#" aria-label="LinkedIn">in</a>' +
          '<a href="#" aria-label="GitHub">GH</a>' +
          '<a href="#" aria-label="YouTube">▶</a>' +
          '<a href="#" aria-label="Discord">DC</a>' +
        '</div>' +
      '</div>' +
      '<div class="footer-wordmark" aria-hidden="true">NEXUS</div>' +
    '</footer>';

  body.insertAdjacentHTML('afterbegin', navHTML);
  body.insertAdjacentHTML('beforeend', footerHTML);

  if (!reduced && window.matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    body.insertAdjacentHTML('beforeend',
      '<div class="cursor-dot" aria-hidden="true"></div><div class="cursor-ring" aria-hidden="true"></div>');
  }

  /* ---------- 2. Loader ---------- */

  var loader = document.querySelector('.loader');

  function hideLoader() {
    if (!loader || loader.classList.contains('hidden')) return;
    var done = function () {
      loader.style.display = 'none';
      loader.classList.add('hidden');
    };
    if (hasGsap && !reduced) {
      gsap.to(loader, { opacity: 0, duration: 0.7, ease: 'power2.out', onComplete: done });
    } else {
      done();
    }
  }

  function runLoader() {
    if (!loader) return;
    var letters = loader.querySelectorAll('.loader-word span');
    var fill = loader.querySelector('.loader-bar-fill');
    var count = loader.querySelector('.loader-count');
    var isInternal = body.getAttribute('data-page') !== 'index';
    var dur = isInternal ? 0.9 : 1.7;

    if (!hasGsap || reduced) {
      letters.forEach(function (l) { l.style.opacity = 1; l.style.transform = 'none'; });
      setTimeout(hideLoader, reduced ? 100 : 400);
      return;
    }
    var tl = gsap.timeline({ onComplete: hideLoader });
    tl.to(letters, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out' }, 0);
    tl.to(fill, { scaleX: 1, duration: dur, ease: 'power2.inOut' }, 0.1);
    var counter = { v: 0 };
    tl.to(counter, {
      v: 100, duration: dur, ease: 'power2.inOut',
      onUpdate: function () { if (count) count.textContent = Math.round(counter.v) + '%'; }
    }, 0.1);
    tl.to({}, { duration: 0.15 });
  }

  /* Safety net: never trap the user behind the loader. */
  setTimeout(hideLoader, 8000);

  /* ---------- 3. Smooth scroll + animations ---------- */

  var lenis = null;

  function initScroll() {
    if (reduced) return;
    if (typeof window.Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.2,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }
      });
      if (hasGsap && window.ScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }
  }

  function initAnimations() {
    if (!hasGsap || reduced) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    /* Hero line reveal */
    document.querySelectorAll('.reveal-line > span').forEach(function (el, i) {
      gsap.to(el, {
        y: 0, duration: 1.1, delay: 0.15 + i * 0.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 95%' }
      });
    });

    /* Generic scroll reveal */
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('gsap-managed');
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          delay: parseFloat(el.getAttribute('data-reveal-delay') || 0),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        });
    });

    /* Staggered groups (bento, card grids) */
    document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
      var items = group.children;
      gsap.fromTo(items,
        { opacity: 0, y: 36 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true }
        });
    });

    /* Divider draw */
    document.querySelectorAll('.divider[data-draw]').forEach(function (el) {
      gsap.to(el, {
        scaleX: 1, duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    /* Number counters */
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: function () {
          var v = decimals ? obj.v.toFixed(decimals) : Math.round(obj.v).toLocaleString('en-US');
          el.textContent = prefix + v + suffix;
        }
      });
    });

    /* Image parallax */
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      var amt = parseFloat(el.getAttribute('data-parallax')) || 0.3;
      gsap.fromTo(el, { yPercent: amt * 30 }, {
        yPercent: amt * -30, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* Magnetic buttons */
  function initMagnetic() {
    if (reduced || !window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = parseFloat(el.getAttribute('data-magnetic')) || 0.3;
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
      function tick() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        el.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(tick);
        else raf = null;
      }
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        tx = (e.clientX - r.left - r.width / 2) * strength;
        ty = (e.clientY - r.top - r.height / 2) * strength;
        if (!raf) raf = requestAnimationFrame(tick);
      });
      el.addEventListener('mouseleave', function () {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(tick);
      });
    });
  }

  /* Custom cursor */
  function initCursor() {
    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    var hoverSel = 'a, button, .card, .int-card, .post-card, .price-card, input, select, textarea, .acc-trigger';
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest(hoverSel)) ring.classList.add('is-hover');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest(hoverSel)) ring.classList.remove('is-hover');
    });
  }

  /* ---------- 4. Components ---------- */

  function initNav() {
    var nav = document.getElementById('site-nav');
    if (!nav) return;
    var update = function () {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var burger = document.querySelector('.nav-burger');
    var close = document.querySelector('.drawer-close');
    if (!drawer || !burger) return;
    function setOpen(open) {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      body.style.overflow = open ? 'hidden' : '';
      if (lenis) open ? lenis.stop() : lenis.start();
    }
    burger.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  function initAccordions() {
    document.querySelectorAll('.acc-item').forEach(function (item) {
      var trigger = item.querySelector('.acc-trigger');
      var bodyEl = item.querySelector('.acc-body');
      if (!trigger || !bodyEl) return;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(open));
        bodyEl.style.maxHeight = open ? bodyEl.scrollHeight + 'px' : '0px';
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var buttons = root.querySelectorAll('[data-tab]');
      var panels = root.querySelectorAll('[data-panel]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab');
          buttons.forEach(function (b) { b.classList.toggle('active', b === btn); });
          panels.forEach(function (p) {
            p.classList.toggle('active', p.getAttribute('data-panel') === id);
          });
        });
      });
    });
  }

  function initPricingToggle() {
    var toggle = document.querySelector('.price-toggle');
    if (!toggle) return;
    var buttons = toggle.querySelectorAll('button');
    function apply(mode) {
      buttons.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-billing') === mode);
      });
      document.querySelectorAll('[data-monthly]').forEach(function (el) {
        el.textContent = el.getAttribute(mode === 'monthly' ? 'data-monthly' : 'data-yearly');
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-billing')); });
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var pills = group.querySelectorAll('[data-filter]');
      var scope = document.querySelector(group.getAttribute('data-filter-group'));
      if (!scope) return;
      pills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          var f = pill.getAttribute('data-filter');
          pills.forEach(function (p) { p.classList.toggle('active', p === pill); });
          scope.querySelectorAll('[data-category]').forEach(function (item) {
            var cats = item.getAttribute('data-category').split(' ');
            var show = f === 'all' || cats.indexOf(f) !== -1;
            item.style.display = show ? '' : 'none';
          });
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        });
      });
    });
  }

  function initLoadMore() {
    var btn = document.getElementById('load-more');
    if (!btn) return;
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-more]').forEach(function (el) {
        el.style.display = '';
        el.removeAttribute('data-more');
      });
      btn.style.display = 'none';
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  function initForms() {
    document.querySelectorAll('form[data-fake-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var success = form.querySelector('.form-success') ||
                      (form.parentElement && form.parentElement.querySelector('.form-success'));
        if (success) {
          success.classList.add('show');
          success.setAttribute('role', 'status');
        } else {
          var note = document.createElement('p');
          note.className = 'form-success show';
          note.textContent = 'Thanks! You are on the list. (Demo form — no data was sent.)';
          form.insertAdjacentElement('afterend', note);
        }
        form.reset();
        var btn = form.querySelector('[type="submit"]');
        if (btn) { btn.disabled = true; setTimeout(function () { btn.disabled = false; }, 2500); }
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var block = btn.closest('.code-block');
        var pre = block && (block.querySelector('.tab-panel.active pre') || block.querySelector('pre'));
        if (!pre) return;
        var text = pre.textContent;
        var ok = function () {
          var prev = btn.textContent;
          btn.textContent = 'Copied ✓';
          setTimeout(function () { btn.textContent = prev; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok).catch(ok);
        } else { ok(); }
      });
    });
  }

  /* Fade-out page transitions for internal links */
  function initTransitions() {
    if (reduced) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank' ||
          href.indexOf('://') !== -1 || href.indexOf('.html') === -1) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      body.classList.add('page-leaving');
      setTimeout(function () { window.location.href = href; }, 320);
    });
  }

  /* Smooth-scroll same-page anchors through Lenis */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.length < 2) { e.preventDefault(); return; }
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -90 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    runLoader();
    initScroll();
    initAnimations();
    initNav();
    initDrawer();
    initCursor();
    initMagnetic();
    initAccordions();
    initTabs();
    initPricingToggle();
    initFilters();
    initLoadMore();
    initForms();
    initCopyButtons();
    initTransitions();
    initAnchors();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
