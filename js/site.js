/* Bedrock Engineering Services: site interactions.
   Original implementations of: pill navigation, line reveals, rotating text, tile reveal,
   image wipe reveals, pinned service sequence, comparison slider, scroll stack, tilt cards with
   pixel reveal, 3D curved carousel, blur highlight, decode numbers, expanding grid, loupe,
   scroll-spy, timelines, scroll-mask CTA and a lightbox. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const desk = () => innerWidth > 960;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- basics (work without GSAP) ---------- */
  $$('.ph img').forEach((im) => {
    const fail = () => im.parentElement.classList.add('noimg');
    if (im.complete && !im.naturalWidth) fail(); else im.addEventListener('error', fail);
  });
  const themeBtn = $('#themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('bes-theme', next); } catch (e) {}
    dispatchEvent(new CustomEvent('themechange', { detail: next }));
  });
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  const menuBtn = $('#menuBtn'), sheet = $('#sheet');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open); sheet.setAttribute('aria-hidden', !open);
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false); });

  $$('.qa').forEach((qa) => {
    const q = $('.q', qa);
    q.addEventListener('click', () => {
      const open = !qa.classList.contains('open');
      qa.classList.toggle('open', open); q.setAttribute('aria-expanded', open);
      setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 650);
    });
  });

  $$('.filters .chip').forEach((chip) => chip.addEventListener('click', () => {
    $$('.filters .chip').forEach((c) => { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', c === chip); });
    const f = chip.dataset.filter;
    $$('.masonry .mcard').forEach((card) => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('hide', !show);
      if (show && window.gsap && !reduce) gsap.fromTo(card, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out', clearProps: 'all' });
    });
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* dialogs: articles + lightbox */
  const openDialog = (d) => { d.showModal(); window.__lenis && window.__lenis.stop(); };
  const closeDialog = (d) => { d.close(); };
  $$('dialog').forEach((d) => {
    d.addEventListener('close', () => window.__lenis && window.__lenis.start());
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.art-close')) closeDialog(d); });
  });
  $$('[data-dialog]').forEach((b) => b.addEventListener('click', () => { const d = document.getElementById(b.dataset.dialog); if (d) openDialog(d); }));
  const lb = $('#lightbox');
  if (lb) $$('[data-lightbox]').forEach((b) => b.addEventListener('click', () => {
    $('img', lb).src = b.dataset.lightbox; $('img', lb).alt = b.dataset.caption; $('p', lb).textContent = b.dataset.caption;
    openDialog(lb);
  }));

  /* comparison slider */
  $$('[data-compare]').forEach((c) => {
    const r = $('.cmp-range', c);
    r.addEventListener('input', () => c.style.setProperty('--pos', r.value + '%'));
  });

  /* expanding grid */
  $$('.xgrid').forEach((g) => {
    const ps = $$('.xpanel', g);
    const open = (p) => ps.forEach((q) => q.classList.toggle('open', q === p));
    ps.forEach((p) => {
      p.addEventListener('click', () => open(p));
      p.addEventListener('focus', () => open(p));
      if (fine) p.addEventListener('pointerenter', () => desk() && open(p));
    });
  });

  /* loupe */
  $$('[data-loupe]').forEach((box) => {
    const im = $('img', box), lens = $('.loupe-lens', box), Z = 2.4;
    const move = (e) => {
      const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      lens.style.transform = `translate(${x}px,${y}px)`;
      lens.style.backgroundImage = `url("${im.currentSrc || im.src}")`;
      lens.style.backgroundSize = `${b.width * Z}px ${b.height * Z}px`;
      lens.style.backgroundPosition = `${-(x * Z - 95)}px ${-(y * Z - 95)}px`;
    };
    box.addEventListener('pointerenter', (e) => { box.classList.add('active'); move(e); });
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', () => box.classList.remove('active'));
  });

  /* contact form: posts to /api/enquiry, which emails it through Zoho Mail */
  const form = $('#form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = form.elements, status = $('#formStatus'), btn = $('button[type="submit"]', form);
    const name = f.name.value.trim(), email = f.email.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.className = 'form-status err'; status.textContent = 'Please add your name and a valid email address.';
      (!name ? f.name : f.email).focus(); return;
    }
    if (f._honey.value) return; // spam bot filled the hidden field
    const data = {
      name, email,
      company: f.company.value.trim(),
      phone: f.phone.value.trim(),
      needs: $$('input[name="need"]:checked', form).map((c) => c.value),
      message: f.message.value.trim(),
      page: location.href
    };
    btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    status.className = 'form-status'; status.textContent = 'Sending your enquiry…';
    try {
      const res = await fetch(form.dataset.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || res.status);
      form.reset();
      status.className = 'form-status ok';
      status.textContent = `Thank you, ${name}. Your enquiry has been sent successfully. We’ll get back to you shortly.`;
    } catch (err) {
      status.className = 'form-status err';
      status.textContent = 'Sorry, your enquiry could not be sent. Please try again or email us directly.';
      console.error('Enquiry form:', err);
    } finally {
      btn.disabled = false; btn.removeAttribute('aria-busy');
    }
  });

  /* 3D curved carousel (portfolio): drag, swipe, keys, buttons; loops */
  $$('[data-c3d]').forEach((box) => {
    const sec = box.closest('section'), cards = $$('.c3d-card', box), n = cards.length, count = $('.c3d-count b', sec);
    let p = 0, target = 0, down = false, moved = 0, sx = 0, st = 0, lastX = 0, vel = 0, running = false;
    const wrapO = (o) => ((o % n) + n * 1.5) % n - n / 2;
    const render = () => {
      const cw = cards[0].offsetWidth, narrow = innerWidth <= 600;
      const gap = cw * (narrow ? 0.84 : 0.92), ang = narrow ? 16 : 24;
      cards.forEach((c, i) => {
        const o = wrapO(i - p), a = Math.abs(o);
        const x = Math.sign(o) * (Math.min(a, 1) * gap + Math.max(0, a - 1) * gap * 0.74);
        const z = -Math.pow(a, 1.15) * cw * 0.42;
        const ry = -Math.max(-2.6, Math.min(2.6, o)) * ang;
        c.style.transform = `translate3d(${x.toFixed(1)}px,-50%,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
        c.style.opacity = a > 2.6 ? 0 : Math.min(1, 2.9 - a).toFixed(3);
        c.style.zIndex = 100 - Math.round(a * 10);
        c.style.pointerEvents = a > 2.2 ? 'none' : '';
        c.setAttribute('aria-hidden', a > 0.5);
      });
      if (count) count.textContent = String((((Math.round(target) % n) + n) % n) + 1).padStart(2, '0');
    };
    const tick = () => {
      p += (target - p) * (reduce ? 1 : 0.1); render();
      if (down || Math.abs(target - p) > 0.0008) requestAnimationFrame(tick); else { p = target; render(); running = false; }
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
    const go = (d) => { target = Math.round(target) + d; kick(); };
    box.addEventListener('pointerdown', (e) => { if (e.button > 0) return; down = true; moved = 0; sx = lastX = e.clientX; st = target; vel = 0; box.classList.add('dragging'); kick(); });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      target = st - dx / (cards[0].offsetWidth * 0.9); vel = e.clientX - lastX; lastX = e.clientX;
    });
    const up = () => { if (!down) return; down = false; box.classList.remove('dragging'); target = Math.round(target - vel / 35); kick(); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    cards.forEach((c, i) => c.addEventListener('click', () => { if (moved < 6) { const o = wrapO(i - target); if (Math.abs(o) > 0.5) { target += Math.round(o); kick(); } } }));
    box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } });
    const prev = $('[data-c3d-prev]', sec), next = $('[data-c3d-next]', sec);
    if (prev) prev.addEventListener('click', () => go(-1));
    if (next) next.addEventListener('click', () => go(1));
    addEventListener('resize', render); render();
  });

  /* industries: tilt + pixel reveal (desktop pointers) */
  $$('[data-tilt]').forEach((card) => {
    const inner = $('.ind-card', card), px = $('.ind-pixels', card);
    let cells = [], state = false, tl = null;
    const build = () => {
      const b = inner.getBoundingClientRect(), cols = 14, rows = Math.max(5, Math.round(cols * b.height / b.width));
      px.style.gridTemplateColumns = `repeat(${cols},1fr)`; px.style.gridTemplateRows = `repeat(${rows},1fr)`;
      px.innerHTML = '<i></i>'.repeat(cols * rows); cells = Array.from(px.children);
    };
    const pixel = (show) => {
      if (show === state || !desk()) return; state = show;
      if (!window.gsap || reduce) { card.classList.toggle('show', show); return; }
      if (!cells.length) build();
      if (tl) tl.kill();
      tl = gsap.timeline()
        .to(cells, { opacity: 1, duration: 0.01, stagger: { amount: 0.28, from: 'random' } })
        .add(() => card.classList.toggle('show', show))
        .to(cells, { opacity: 0, duration: 0.01, stagger: { amount: 0.28, from: 'random' } }, '+=0.04');
    };
    addEventListener('resize', () => { cells = []; px.innerHTML = ''; });
    card.addEventListener('focus', () => pixel(true));
    card.addEventListener('blur', () => pixel(false));
    if (!fine) return;
    card.addEventListener('pointerenter', () => pixel(true));
    card.addEventListener('pointermove', (e) => {
      if (!desk() || reduce) return;
      const b = card.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      inner.style.transition = 'transform .2s ease-out';
      inner.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); inner.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      pixel(false); inner.style.transition = '';
      inner.style.setProperty('--rx', '0deg'); inner.style.setProperty('--ry', '0deg');
    });
  });

  const gsap = window.gsap, ST = window.ScrollTrigger;
  const curtain = $('.curtain');
  if (!gsap || !ST) { if (curtain) curtain.style.display = 'none'; return; }
  gsap.registerPlugin(ST);
  if (curtain) curtain.style.animation = 'none';

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); if (document.body.classList.contains('menu-open')) setMenu(false);
    lenis ? lenis.scrollTo(t, { offset: -80, duration: 1.4 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- page transitions ---------- */
  const enter = gsap.timeline();
  if (curtain) {
    enter.to('.curtain img', { scale: 0.85, opacity: 0, duration: 0.45, ease: 'power2.in', delay: 0.1 })
      .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: 0.85, ease: 'expo.inOut' }, '-=0.1')
      .set(curtain, { display: 'none' });
  }
  $$('a[href$=".html"], a[href*=".html#"]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || !curtain || reduce) return;
    const href = a.getAttribute('href');
    if (href.split('#')[0] === (location.pathname.split('/').pop() || 'index.html')) return;
    e.preventDefault();
    gsap.set(curtain, { display: 'grid', clipPath: 'inset(100% 0 0 0)' });
    gsap.set('.curtain img', { scale: 1, opacity: 1 });
    gsap.to(curtain, { clipPath: 'inset(0% 0 0 0)', duration: 0.65, ease: 'expo.inOut', onComplete: () => { location.href = href; } });
  }));
  addEventListener('pageshow', (e) => { if (e.persisted && curtain) gsap.set(curtain, { display: 'none' }); });

  /* ---------- nav: hide on scroll, sliding pill ---------- */
  const nav = $('#nav');
  let lastY = 0;
  const onScroll = (y) => {
    nav.classList.toggle('scrolled', y > 10);
    nav.classList.toggle('hide', y > lastY && y > 500 && !document.body.classList.contains('menu-open'));
    lastY = y;
  };
  lenis ? lenis.on('scroll', (l) => onScroll(l.scroll)) : addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  const pill = $('.pill'), links = $$('.nav-links a');
  const pillTo = (a) => {
    if (!pill) return;
    if (!a) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const current = $('.nav-links a[aria-current]');
  links.forEach((a) => a.addEventListener('pointerenter', () => pillTo(a)));
  $('.nav-links') && $('.nav-links').addEventListener('pointerleave', () => pillTo(current));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => pillTo(current));
  addEventListener('resize', () => pillTo(current));

  /* ---------- rotating text ---------- */
  $$('[data-rotate]').forEach((el) => {
    const words = el.dataset.rotate.split('|'); let i = 0;
    if (reduce) return;
    setInterval(() => {
      i = (i + 1) % words.length;
      gsap.timeline()
        .to(el, { yPercent: -60, opacity: 0, duration: 0.35, ease: 'power2.in' })
        .add(() => { el.textContent = words[i]; })
        .fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
    }, 2600);
  });

  /* ---------- pinned service sequence: holds until the sixth service has had its turn ---------- */
  const ss = $('[data-ss]');
  if (ss) {
    const slides = $$('.ss-slide', ss), n = slides.length, cur = $('.ss-cur', ss), btns = $$('.ss-rail button', ss), fills = $$('.ss-rail b', ss);
    let ssST = null, active = -1;
    const set = (k) => {
      if (k === active) return; active = k;
      slides.forEach((sl, i) => { sl.classList.toggle('on', i === k); sl.classList.toggle('past', i < k); });
      btns.forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
      if (cur) cur.textContent = String(k + 1).padStart(2, '0');
    };
    gsap.matchMedia().add('(min-width: 961px)', () => {
      active = -1;
      ssST = ST.create({
        trigger: ss, start: 'top top', end: () => '+=' + Math.round(innerHeight * 0.7 * n), pin: true, anticipatePin: 1,
        onUpdate: (st) => {
          const f = st.progress * n;
          set(Math.min(n - 1, Math.floor(f)));
          fills.forEach((b, i) => (b.style.transform = `scaleX(${Math.max(0, Math.min(1, f - i)).toFixed(3)})`));
        }
      });
      set(0);
      return () => { ssST = null; slides.forEach((sl) => sl.classList.remove('past')); };
    });
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (!ssST) return;
      const y = ssST.start + ((i + 0.5) / n) * (ssST.end - ssST.start);
      if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' });
    }));
  }

  if (reduce) { $$('.tiles').forEach((t) => t.remove()); return; }

  /* ---------- hero entrances ---------- */
  const heroLines = $$('.hero .lines .ln > span, .phero .lines .ln > span');
  const heroFades = $$('.hero [data-fade], .phero [data-fade]');
  gsap.set(heroLines, { yPercent: 105 });
  gsap.set(heroFades, { opacity: 0, y: 20 });
  enter.add(() => {
    const tiles = $$('.tiles i');
    const tl = gsap.timeline();
    if (tiles.length) tl.to(tiles, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, ease: 'power3.inOut', stagger: { amount: 0.7, from: 'random' } });
    const hm = $('[data-hero-media] img');
    if (hm) tl.fromTo(hm, { scale: 1.2 }, { scale: 1.05, duration: 2.4, ease: 'expo.out' }, 0);
    tl.to(heroLines, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12 }, tiles.length ? 0.55 : 0.1)
      .to(heroFades, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }, '-=0.9');
  }, curtain ? '-=0.5' : 0);

  /* ---------- generic reveals ---------- */
  $$('[data-rise]').forEach((el) => {
    gsap.fromTo(el, { y: 40, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0 0 -20% 0)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  $$('[data-fade]').forEach((el) => {
    if (el.closest('.hero, .phero')) return;
    gsap.fromTo(el, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  $$('.reveal-img').forEach((el) => {
    const im = $('img', el);
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.inOut' })
      .fromTo(im, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0);
  });
  $$('[data-words]').forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="sw">${esc(w)}</span>`).join(' ');
    gsap.to($$('.sw', el), { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: 0.5 } });
  });
  $$('[data-blur]').forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="bw">${esc(w)}</span>`).join(' ');
    gsap.to($$('.bw', el), { filter: 'blur(0px)', opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 } });
  });
  $$('[data-count]').forEach((el) => {
    const o = { v: 0 }, to = +el.dataset.count;
    gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) });
  });
  $$('[data-decode]').forEach((el) => {
    const final = el.textContent; const glyphs = '0123456789#/';
    ST.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => {
      let n = 0; const id = setInterval(() => {
        el.textContent = final.split('').map((c, k) => (n / 3 > k ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join('');
        if (++n > final.length * 3 + 6) { clearInterval(id); el.textContent = final; }
      }, 45);
    } });
  });

  /* ---------- comparison slider: a gentle hint on first view ---------- */
  $$('[data-compare]').forEach((c) => {
    const r = $('.cmp-range', c), o = { v: 50 };
    gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 70%', once: true } })
      .to(o, { v: 28, duration: 0.9, ease: 'power2.inOut', onUpdate: () => { c.style.setProperty('--pos', o.v + '%'); r.value = o.v; } })
      .to(o, { v: 50, duration: 1.1, ease: 'power3.inOut', onUpdate: () => { c.style.setProperty('--pos', o.v + '%'); r.value = o.v; } });
  });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    /* scroll stack: earlier cards recede as the next one arrives */
    const cards = $$('.stack-card');
    cards.forEach((card, i) => {
      const next = cards[i + 1]; if (!next) return;
      gsap.to(card, { scale: 0.94 - (cards.length - i) * 0.005, opacity: 0.55, ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 25%', scrub: true } });
    });
  });

  /* ---------- capability hover preview ---------- */
  const prev = $('.cap-preview');
  if (prev && fine) {
    const pi = $('img', prev);
    const qx = gsap.quickTo(prev, 'x', { duration: 0.6, ease: 'power3' }), qy = gsap.quickTo(prev, 'y', { duration: 0.6, ease: 'power3' });
    $$('[data-preview] .cap').forEach((c) => {
      c.addEventListener('pointerenter', () => { if (!desk()) return; pi.src = c.dataset.img; prev.classList.add('show'); });
      c.addEventListener('pointerleave', () => prev.classList.remove('show'));
      c.addEventListener('pointermove', (e) => { qx(e.clientX + 200); qy(e.clientY); });
    });
  }

  /* ---------- type with image fill: slow parallax ---------- */
  $$('.type-img').forEach((el) => gsap.fromTo(el, { backgroundPosition: '50% 10%' }, { backgroundPosition: '50% 90%', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* ---------- timelines ---------- */
  $$('[data-line]').forEach((ol) => {
    gsap.to($('.qa-progress i', ol), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 60%', end: 'bottom 60%', scrub: true } });
    $$('li', ol).forEach((li) => ST.create({ trigger: li, start: 'top 60%', onEnter: () => li.classList.add('done'), onLeaveBack: () => li.classList.remove('done') }));
  });
  $$('[data-vtl]').forEach((ol) => {
    gsap.to($('.vtl-line i', ol), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 60%', end: 'bottom 60%', scrub: true } });
    $$('.vtl-item', ol).forEach((li) => ST.create({ trigger: li, start: 'top 60%', onEnter: () => li.classList.add('on'), onLeaveBack: () => li.classList.remove('on') }));
  });
  $$('[data-flow]').forEach((flow) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: flow, start: 'top 80%', once: true } });
    Array.from(flow.children).forEach((el, i) => {
      if (el.classList.contains('sl')) tl.fromTo(el, { '--p': 0 }, { '--p': 1, duration: 0.4, ease: 'power2.inOut' }, i * 0.15);
      else tl.fromTo(el, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', clearProps: 'transform,opacity' }, i * 0.15);
    });
  });

  /* ---------- services scroll-spy ---------- */
  const spyLinks = $$('.spy-nav a'), spyNav = $('.spy-nav');
  $$('.spy-body .svc').forEach((sec) => ST.create({
    trigger: sec, start: 'top 45%', end: 'bottom 45%',
    onToggle: (s) => {
      if (!s.isActive) return;
      spyLinks.forEach((a) => {
        const on = a.getAttribute('href') === '#' + sec.id;
        a.classList.toggle('on', on);
        if (on && !desk() && spyNav) spyNav.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
      });
    }
  }));

  /* ---------- page hero parallax ---------- */
  const ph = $('[data-hero]');
  if (ph) {
    gsap.to('[data-hero-media]', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.phero-copy', { y: -60, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: ph, start: 'center center', end: 'bottom top', scrub: true } });
  }

  /* ---------- scroll-mask CTA ---------- */
  $$('[data-mask]').forEach((sec) => {
    const frame = $('.cta-frame', sec), im = $('.cta-media img', sec);
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: true } })
      .fromTo(frame, { width: desk() ? '82%' : 'calc(100% - 16px)', borderRadius: 28 }, { width: '100%', borderRadius: 0, ease: 'none' }, 0)
      .fromTo(im, { scale: 1.25 }, { scale: 1, ease: 'none' }, 0);
  });

  addEventListener('load', () => ST.refresh());
})();
