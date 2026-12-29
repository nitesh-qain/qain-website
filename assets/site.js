/* QAInfinity site script: menu, motion setting, test-run demo, reveal, preview form. */
{
  const root = document.documentElement;
  const sysReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userOff = false;
  try { userOff = localStorage.getItem('qain-motion') === 'off'; } catch (e) {}
  const motionOn = () => !sysReduce.matches && !userOff;
  const applyMotion = () => {
    root.classList.toggle('no-motion', !motionOn());
    root.classList.toggle('js-motion', motionOn());
    for (const b of document.querySelectorAll('.motion-toggle')) {
      b.textContent = motionOn() ? 'Turn animations off' : 'Turn animations on';
      b.setAttribute('aria-pressed', String(!motionOn()));
    }
  };
  applyMotion();

  /* WhatsApp links: the number lives only here, so it is never in the page text for search engines to list */
  for (const a of document.querySelectorAll('[data-wa]')) {
    const text = a.dataset.wa;
    a.href = 'https://wa.me/' + ['91', '93155', '52593'].join('') + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* Funnel tracking: which button on which page leads to a call or a chat */
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const name = a.href.includes('calendar.app.google') ? 'book_call_click' : a.href.includes('wa.me/') ? 'whatsapp_click' : a.pathname?.endsWith('/free-app-preview/') ? 'preview_cta_click' : a.hostname === 'go.qainfinity.com' ? 'hiring_site_click' : '';
    if (name) window.gtag?.('event', name, { placement: a.closest('.svc-bar') ? 'switch' : a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('.hero') ? 'hero' : 'body', page: location.pathname });
  });

  /* Mobile menu */
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of reveals) revealObs.observe(el);

  /* Test-run demo */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const demos = [];
  for (const demo of document.querySelectorAll('[data-demo]')) {
    const scrs = demo.querySelectorAll('.scr');
    const items = demo.querySelectorAll('.steps-card li');
    const tap = demo.querySelector('.tap');
    const status = demo.querySelector('.sc-foot .status');
    const pill = demo.querySelector('.sc-foot .pill');
    const fill = demo.querySelectorAll('[data-fill]');
    const showScreen = (n) => scrs.forEach((s, i) => s.classList.toggle('on', i === n));
    const doTap = (li) => {
      const t = li.dataset.tap;
      if (!t || !tap || !motionOn()) return;
      const [x, y] = t.split(',');
      tap.style.left = x + '%'; tap.style.top = y + '%';
      tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go');
    };
    const setFill = (on) => fill.forEach((f) => { f.textContent = on ? f.dataset.fill : f.dataset.empty; f.classList.toggle('filled', on); });
    const setProgress = (count) => {
      const n = Math.min(count, items.length);
      items.forEach((li, i) => { li.classList.remove('run'); li.classList.toggle('ok', i < n); });
      const last = n > 0 ? items[n - 1] : items[0];
      showScreen(Number(last.dataset.scr || 0));
      setFill(n >= 1);
      const all = n >= items.length;
      if (pill) pill.classList.toggle('show', all);
      if (status) status.textContent = all ? 'Run finished' : n === 0 ? 'Steps written, ready to run' : 'Running…';
    };
    const state = { demo, setProgress, running: false, visible: false };
    state.play = async () => {
      if (state.running) return;
      state.running = true;
      while (state.visible && motionOn()) {
        setProgress(0);
        await sleep(1200);
        for (const li of items) {
          if (!state.visible || !motionOn()) break;
          showScreen(Number(li.dataset.scr || 0));
          li.classList.add('run');
          if (status) status.textContent = 'Running…';
          await sleep(500);
          doTap(li);
          await sleep(650);
          if (li.dataset.fillstep) setFill(true);
          li.classList.remove('run'); li.classList.add('ok');
          await sleep(350);
        }
        if (!state.visible || !motionOn()) break;
        if (pill) pill.classList.add('show');
        if (status) status.textContent = 'Run finished';
        await sleep(3600);
      }
      state.running = false;
      if (!motionOn()) setProgress(items.length);
    };
    demos.push(state);
    if (demo.dataset.demo === 'auto') {
      setProgress(items.length);
      const obs = new IntersectionObserver((en) => {
        state.visible = en[0].isIntersecting;
        if (state.visible && motionOn()) state.play();
      }, { threshold: 0.35 });
      obs.observe(demo);
    } else {
      setProgress(0);
    }
  }

  /* Scroll story: each step sets how far the run has got */
  const storySteps = document.querySelectorAll('.story-step');
  const scrollDemo = demos.find((d) => d.demo.dataset.demo === 'scroll');
  if (storySteps.length && scrollDemo) {
    const storyObs = new IntersectionObserver((en) => {
      for (const e of en) {
        if (!e.isIntersecting) continue;
        storySteps.forEach((s) => s.classList.toggle('active', s === e.target));
        scrollDemo.setProgress(Number(e.target.dataset.progress || 0));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    storySteps.forEach((s) => storyObs.observe(s));
    storySteps[0].classList.add('active');
  }

  /* Bring everything back in line with what is on screen. Runs on load and when the
     browser restores the page from its back/forward cache, where observers may not fire again. */
  const inView = (el, margin = 0) => {
    const r = el.getBoundingClientRect();
    return r.bottom > margin && r.top < window.innerHeight - margin && r.width + r.height > 0;
  };
  const syncView = () => {
    applyMotion();
    for (const el of reveals) if (!motionOn() || inView(el)) el.classList.add('in');
    if (storySteps.length && scrollDemo) {
      const mid = window.innerHeight / 2;
      let best = storySteps[0], bestDist = Infinity;
      storySteps.forEach((s) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < bestDist) { bestDist = d; best = s; }
      });
      storySteps.forEach((s) => s.classList.toggle('active', s === best));
      scrollDemo.setProgress(Number(best.dataset.progress || 0));
    }
    for (const d of demos) {
      if (d.demo.dataset.demo !== 'auto') continue;
      d.visible = inView(d.demo);
      if (d.visible && motionOn()) d.play(); else if (!d.running) d.setProgress(99);
    }
  };
  window.addEventListener('pageshow', (e) => { if (e.persisted) syncView(); });
  window.addEventListener('load', () => requestAnimationFrame(syncView));

  for (const b of document.querySelectorAll('.motion-toggle')) {
    b.addEventListener('click', () => {
      userOff = motionOn();
      try { localStorage.setItem('qain-motion', userOff ? 'off' : 'on'); } catch (e) {}
      applyMotion();
      for (const d of demos) {
        if (d.demo.dataset.demo === 'auto') { if (motionOn() && d.visible) d.play(); else if (!motionOn()) d.setProgress(99); }
      }
      if (!motionOn()) for (const el of reveals) el.classList.add('in');
    });
  }
  sysReduce.addEventListener?.('change', applyMotion);

  /* Free app preview form: same Google Apps Script endpoint as the previous site's contact form */
  const PREVIEW_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxYEaPXiPbx_rlPuM1159VK92HhiYRBqxLBupZ1g6mfRna2lRpGe3W2uCHjd3yusAlkMw/exec';
  const form = document.getElementById('preview-form');
  if (form) {
    const out = document.getElementById('preview-result');
    const storeRe = /^https:\/\/(play\.google\.com\/store\/apps\/details\?(.*&)?id=[A-Za-z0-9._]+|apps\.apple\.com\/[a-z]{2}\/app\/[^\s]*id\d+)/i;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const setErr = (id, msg) => {
      const input = document.getElementById(id);
      const err = document.getElementById(id + '-err');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
      return !msg;
    };
    const showResult = (html, wait) => {
      out.innerHTML = html;
      out.classList.add('show');
      out.classList.toggle('wait', !!wait);
      out.setAttribute('tabindex', '-1');
      out.focus();
    };
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      let ok = setErr('store', storeRe.test((d.store || '').trim()) ? '' : 'Paste the full Google Play or App Store link to your app.');
      ok = setErr('email', emailRe.test((d.email || '').trim()) ? '' : 'Enter a work email we can reply to.') && ok;
      if (!ok) { form.querySelector('[aria-invalid=true]').focus(); return; }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; btn.textContent = 'Sending…';
      const book = form.dataset.book || '';
      const callOffer = book ? '<div class="result-call"><b>Book a call while we build it.</b><p>30 minutes with Nitesh, the founder. You leave with a written scope and a start date for your critical flow suite.</p><a class="btn btn-primary" href="' + esc(book) + '" target="_blank" rel="noopener">Book a 30-minute call <span class="arrow">→</span></a></div>' : '';
      const okMsg = '<h3>Thanks, your request is in.</h3><p>We will confirm by email the same working day, and we usually send your preview within 3 working days to <b>' + esc(d.email) + '</b>. If your app needs a login, we will email you at that address.</p>' + callOffer;
      try {
        if ((d.website || '').trim()) throw new Error('Rejected');
        const body = new URLSearchParams({
          name: 'Free app preview request', company: '', phone: '', email: d.email.trim(),
          message: 'App: ' + d.store.trim() + '\nFlows: ' + ((d.flows || '').trim() || 'not given'),
          source: 'Free app preview',
        });
        const res = await fetch(PREVIEW_ENDPOINT, { method: 'POST', body });
        const j = await res.json();
        if (j.result !== 'success') throw new Error('Request failed');
        window.gtag?.('event', 'generate_lead', { form: 'free_app_preview' });
        showResult(okMsg);
        form.reset();
        form.hidden = true;
      } catch (e) {
        showResult('<h3>That didn’t go through.</h3><p>Please try again, or email your app link to <a href="mailto:info@qainfinity.com">info@qainfinity.com</a>.</p>', true);
      }
      btn.disabled = false; btn.textContent = 'Request my free preview';
    });
  }
}
