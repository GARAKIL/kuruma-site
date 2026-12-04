/* ===== SIDEBAR SYNC, SNOWFALL, SCROLL REVEAL & INTERACTIVE EFFECTS ===== */

/* 1. Language Switcher Click */
document.querySelectorAll('#langSwitch button').forEach(b => {
  b.addEventListener('click', () => setLang(b.dataset.l, true));
});

/* 2. Fixed Sidebar Active Link Sync (accurate getBoundingClientRect + click scroll lock) */
(function initSidebarSync() {
  const navLinks = [...document.querySelectorAll('.nav-item')];
  const sectionIds = ['top', 'booking', 'cal', 'benefits', 'how'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  let clickLockUntil = 0;

  function setActive(id) {
    navLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === id));
  }

  navLinks.forEach(a => {
    a.addEventListener('click', e => {
      const targetId = a.dataset.sec;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      e.preventDefault();
      clickLockUntil = Date.now() + 850;
      setActive(targetId);
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  function updateOnScroll() {
    if (typeof hideCloudTip === 'function') hideCloudTip();
    if (Date.now() < clickLockUntil) return;

    // If user reached bottom of page, highlight last section (#how)
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActive('how');
      return;
    }

    const triggerY = 170;
    let active = 'top';
    for (const sec of sections) {
      const top = sec.getBoundingClientRect().top;
      if (top <= triggerY) {
        active = sec.id;
      }
    }
    setActive(active);
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
})();

/* 3. Scroll Reveal Observer */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach(el => io.observe(el));
})();

/* 4. Playful Cat Sticker Bounce on Click */
(function initCatFun() {
  const cat = $('.cat-perch');
  if (!cat) return;
  cat.addEventListener('click', () => {
    cat.animate(
      [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-16px) rotate(-6deg) scale(1.1)' },
        { transform: 'translateY(0) rotate(3deg) scale(0.97)' },
        { transform: 'translateY(0) scale(1)' }
      ],
      { duration: 520, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
    );
  });
})();

/* 5. Natural Canvas Snowfall */
(function initSnow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cvs = $('#snowCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  let W, H;
  const flakes = [];

  function resize() {
    W = cvs.width = window.innerWidth;
    H = cvs.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(62, Math.floor(window.innerWidth / 24));
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.45 + Math.random() * 0.85,
      vx: -0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      op: 0.34 + Math.random() * 0.5
    });
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.phase) * 0.35;
      if (f.y > H + 6) {
        f.y = -6;
        f.x = Math.random() * W;
      }
      if (f.x > W + 6) f.x = -6;
      if (f.x < -6) f.x = W + 6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.op})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

/* Initialize default language */
setLang('uk', false);
