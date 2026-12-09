/* Two Keys v2 — page behaviour. No dependencies. */
(() => {
  const root = document.documentElement;

  /* ---------- Hero keys: short, non-blocking, skippable ---------- */
  if (root.classList.contains('keys-in')) {
    const settle = () => {
      root.classList.add('settled');
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t => removeEventListener(t, settle));
    };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t => addEventListener(t, settle, { passive: true }));
    setTimeout(settle, 2200);
  }

  // Reveal each composition once, including projects opened later in the gallery.
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
    const groups = [
      ['.sec-head, .faq-head, .inquiry-intro, .faq-callout h2', 'heading'],
      ['.project .browser, .detail-art', 'image'],
      ['.tiers > article, .reasons li, .steps li, .rings li, .qa', 'card']
    ];
    const entrances = {
      heading: [{opacity: 0, transform: 'translateY(24px)'}, {opacity: 1, transform: 'none'}],
      image: [{clipPath: 'inset(6% 0 14% 0)'}, {clipPath: 'inset(0)'}],
      card: [{opacity: .25, transform: 'translateY(28px)'}, {opacity: 1, transform: 'none'}]
    };
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (motionPreference.matches || target.contains(document.activeElement)) return;
        const {motion, delay} = target.dataset;
        const animation = target.animate(entrances[motion], {
          duration: motion === 'image' ? 900 : 680, delay: Number(delay),
          easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards'
        });
        running.add(animation);
        animation.finished.then(() => running.delete(animation), () => running.delete(animation));
      });
    }, {threshold: 0.06});
    for (const [selector, type] of groups) {
      document.querySelectorAll(selector).forEach(el => {
        el.dataset.motion = type;
        const siblings = Array.from(el.parentElement.children);
        el.dataset.delay = type === 'card' ? Math.min(siblings.indexOf(el), 3) * 65 : 0;
        observer.observe(el);
      });
    }
    motionPreference.addEventListener('change', () => {
      if (motionPreference.matches) running.forEach(animation => animation.cancel());
    });
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Before / after comparison sliders ---------- */
  document.querySelectorAll('.compare').forEach(frame => {
    const input = frame.querySelector('input[type=range]');
    const lock = frame.querySelector('.tag-before');
    const key = frame.querySelector('.tag-after');
    // Each icon fades out once the divider reaches it: the key goes when you
    // slide toward the locked site, the lock goes when you slide toward the redesign.
    const hideCovered = v => {
      const box = frame.getBoundingClientRect();
      if (!box.width) return;
      const pct = x => ((x - box.left) / box.width) * 100;
      const l = lock.getBoundingClientRect(), k = key.getBoundingClientRect();
      lock.classList.toggle('gone', v < pct(l.right));
      key.classList.toggle('gone', v > pct(k.left));
    };
    const set = value => {
      const v = Math.max(0, Math.min(100, value));
      frame.style.setProperty('--pos', v + '%');
      hideCovered(v);
      input.value = Math.round(v);
      input.setAttribute('aria-valuetext', `${Math.round(v)}% locked site, ${100 - Math.round(v)}% unlocked redesign`);
    };
    const fromPointer = e => {
      const box = frame.getBoundingClientRect();
      set(((e.clientX - box.left) / box.width) * 100);
    };
    let dragging = false;

    input.addEventListener('input', () => set(Number(input.value)));

    frame.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      dragging = true;
      frame.setPointerCapture(e.pointerId);
      // Touch waits for movement so a vertical scroll doesn't jump the divider.
      if (e.pointerType !== 'touch') { fromPointer(e); e.preventDefault(); }
      input.focus({ preventScroll: true });
    });
    frame.addEventListener('pointermove', e => { if (dragging) fromPointer(e); });
    const stop = () => { dragging = false; };
    frame.addEventListener('pointerup', stop);
    frame.addEventListener('pointercancel', stop);
    frame.addEventListener('lostpointercapture', stop);

    set(50);
  });

  /* ---------- "Inquire" links pre-fill the goal field ---------- */
  const goal = document.getElementById('f-goal');
  document.querySelectorAll('[data-interest]').forEach(link => {
    link.addEventListener('click', () => {
      const line = `I’m interested in ${link.dataset.interest}.`;
      if (!goal.value.trim()) goal.value = line + ' ';
      else if (!goal.value.includes(line)) goal.value = line + '\n' + goal.value;
    });
  });

  /* ---------- Inquiry form ----------
     Keeps the live site's working delivery path (Supabase `inquiries` table,
     columns name / email / business / message). The four new questions are
     folded into `message` so no database change is needed. */
  const form = document.getElementById('inquiry-form');
  document.getElementById('year').textContent = new Date().getFullYear();
  if (!form) return;
  const jump = document.querySelector('.section-jump');
  const projects = [...document.querySelectorAll('.work-grid .project')];
  const galleryNav = document.querySelector('.gallery-nav');
  const showAll = document.getElementById('all-projects');
  let selected = 0;
  let expanded = false;
  function renderGallery() {
    projects.forEach((project, index) => { project.hidden = !expanded && index !== selected; });
    document.getElementById('project-position').textContent = expanded ? 'All projects' :
      (selected + 1) + ' / ' + projects.length + ' · ' + projects[selected].querySelector('h3').textContent;
    showAll.setAttribute('aria-expanded', String(expanded));
    showAll.textContent = expanded ? 'Show one project' : 'View all work';
  }
  galleryNav.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === showAll) expanded = !expanded;
    else {
      selected = (selected + Number(button.dataset.project) + projects.length) % projects.length;
      expanded = false;
    }
    renderGallery();
  });
  galleryNav.hidden = false;
  renderGallery();
  const sections = [...document.querySelectorAll('main > section, .site-foot')];
  const header = document.querySelector('.site-head');
  jump.hidden = false;
  jump.addEventListener('click', event => {
    const direction = Number(event.target.closest('button')?.dataset.step);
    if (!direction) return;
    const ordered = direction > 0 ? sections : [...sections].reverse();
    const target = ordered.find(section =>
      (section.getBoundingClientRect().top - header.offsetHeight) * direction > 12);
    if (target) target.scrollIntoView({block: 'start'});
  });
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type=submit]');
  const fields = [...form.querySelectorAll('.fields input, .fields textarea')];
  const ENDPOINT = 'https://fvikbznvelmbckcyvepn.supabase.co/rest/v1/inquiries';
  const PUBLISHABLE_KEY = 'sb_publishable_Ad3ES-QZVISlO9wk3QWdlg_S2Q4GA96';

  const check = field => {
    const value = field.value.trim();
    let ok = value.length > 0;
    if (ok && field.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (ok && field.type === 'tel') ok = /^[+()\d\s.\-]+$/.test(value) && value.replace(/\D/g, '').length >= 10;
    field.setAttribute('aria-invalid', String(!ok));
    document.getElementById(field.id + '-err').hidden = ok;
    return ok;
  };
  fields.forEach(f => {
    f.addEventListener('blur', () => { if (f.value) check(f); });
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });

  const say = (text, tone) => {
    status.className = 'form-status' + (tone ? ' ' + tone : '');
    status.textContent = text;
    status.focus({ preventScroll: false });
  };

  /* Pop-up shown once the send has a real result */
  const dialog = document.getElementById('sent-dialog');
  const popup = (ok, firstName) => {
    dialog.classList.toggle('failed', !ok);
    document.getElementById('sent-title').textContent = ok ? 'Inquiry received' : 'Your inquiry didn’t send';
    document.getElementById('sent-body').textContent = ok
      ? `Thank you${firstName ? ', ' + firstName : ''}. We’ll reach out by email or phone to set up your complimentary 15-minute consultation.`
      : 'Your answers are still in the form. Check your connection and try again.';
    document.getElementById('sent-close').textContent = ok ? 'Close' : 'Try again';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else alert(document.getElementById('sent-title').textContent);
  };
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // click outside closes
  dialog.addEventListener('close', () => button.focus());

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled) return;

    const invalid = fields.filter(f => !check(f));
    if (invalid.length) {
      say(`Please complete ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`}. Enter N/A or Not sure yet if a question doesn’t fit.`, 'bad');
      invalid[0].focus();
      return;
    }

    const v = name => form.elements[name].value.trim();

    // Honeypot: bots fill hidden fields. Show the normal confirmation, send nothing.
    if (form.elements.website.value) { form.reset(); popup(true); return; }

    const payload = {
      name: v('name'),
      email: v('email'),
      business: v('business'),
      message: [
        `Phone: ${v('phone')}`,
        `Online: ${v('online')}`,
        `What's missing: ${v('missing')}`,
        `Goal: ${v('goal')}`,
        `Timeline: ${v('timeline')}`,
        `Source: Two Keys v2 inquiry form`
      ].join('\n\n')
    };

    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Sending…';
    say('Sending your inquiry…');

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: PUBLISHABLE_KEY, Prefer: 'return=minimal' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      fields.forEach(f => f.removeAttribute('aria-invalid'));
      const firstName = payload.name.split(/\s+/)[0];
      say('Inquiry received. We’ll reach out to set up your complimentary 15-minute consultation.', 'ok');
      popup(true, firstName);
    } catch {
      say('Your inquiry didn’t send. Your answers are still here, so try again in a moment.', 'bad');
      popup(false);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
