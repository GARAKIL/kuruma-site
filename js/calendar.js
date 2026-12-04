/* ===== SCHEDULE DATA, CALENDAR, CLOUD TOOLTIP & BOOKING MODALS ===== */
let sel = null;
let slot = null;
let off = 0;

const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const add = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : '');

const t0 = new Date();
t0.setHours(0, 0, 0, 0);
const start = add(t0, -((t0.getDay() + 6) % 7));

const BUSY = new Set([key(add(t0, 3)) + '|16:00', key(add(t0, 5)) + '|18:00']);
const slotsOf = d => (d.getDay() === 6 ? ['11:00', '13:00'] : ['16:00', '18:00']);

const future = (d, s) => {
  const [h, m] = s.split(':').map(Number);
  const x = new Date(d);
  x.setHours(h, m, 0, 0);
  return x - Date.now() >= 4 * 36e5;
};

const freeSlots = d => slotsOf(d).filter(s => future(d, s) && !BUSY.has(key(d) + '|' + s));

function dayState(d) {
  if (d.getDay() === 0) return 'off';
  const fu = slotsOf(d).filter(s => future(d, s)).length;
  if (!fu) return 'off';
  const f = freeSlots(d).length;
  return !f ? 'busy' : f < fu ? 'part' : 'free';
}

const badgeStyle = st =>
  ({
    free: ['#dcfce7', '#15803d', 'lf'],
    part: ['#fef3c7', '#b45309', 'lp'],
    busy: ['#ffe4e6', '#be123c', 'lb'],
    off: ['#e2e8f0', '#475569', 'lo']
  }[st]);

/* ===== CLOUD TOOLTIP LOGIC ===== */
const cloudTip = $('#cloudTip');
const cloudBody = $('#cloudBody');

function showCloudTip(btn, d) {
  if (!cloudTip || !cloudBody) return;
  const st = dayState(d);
  const sl = slotsOf(d);
  const fr = freeSlots(d);
  const [bg, fg, lbl] = badgeStyle(st);
  const dd = d.toLocaleDateString(loc(), { day: 'numeric', month: 'long' });
  const wd = cap(d.toLocaleDateString(loc(), { weekday: 'long' }));

  const slotsHTML =
    st === 'off'
      ? `<span style="font-size:12px;color:var(--mut);font-weight:600">${t('lo')}</span>`
      : sl.map(s => `<span class="ct-slot${fr.includes(s) ? '' : ' busy'}">${s}</span>`).join('');

  cloudBody.innerHTML = `
    <div class="ct-top">
      <div class="ct-date">${dd}</div>
      <span class="ct-badge" style="background:${bg};color:${fg}">${t(lbl)}</span>
    </div>
    <div class="ct-wd">${wd}</div>
    <div class="ct-slots-head">
      <span>${t('sl')}</span>
      <strong>${st === 'off' ? '0 / 0' : fr.length + ' / ' + sl.length + ' ' + t('fr')}</strong>
    </div>
    <div class="ct-slots">${slotsHTML}</div>
    <div class="ct-foot">
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
        ${t('min_short')}
      </span>
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/></svg>
        250 kr
      </span>
    </div>
  `;

  const rect = btn.getBoundingClientRect();
  const halfW = 160;
  const cx = Math.min(window.innerWidth - halfW - 12, Math.max(halfW + 12, rect.left + rect.width / 2));
  cloudTip.style.left = cx + 'px';
  cloudTip.style.top = rect.top + 'px';
  cloudBody.classList.remove('cloud-swap');
  void cloudBody.offsetWidth;
  cloudBody.classList.add('cloud-swap');
  cloudTip.classList.add('show');
  cloudTip.setAttribute('aria-hidden', 'false');
}

function hideCloudTip() {
  if (!cloudTip) return;
  cloudTip.classList.remove('show');
  cloudTip.setAttribute('aria-hidden', 'true');
}

/* ===== QUICK-PICK UPCOMING DAYS (Diia-style 1-tap simplicity) ===== */
function drawQuickDays() {
  const qBox = $('#quickDays');
  if (!qBox) return;
  qBox.innerHTML = '';

  const picked = [];
  for (let i = 0; i < 45 && picked.length < 6; i++) {
    const d = add(t0, i);
    const fr = freeSlots(d);
    if (d.getDay() !== 0 && fr.length > 0) {
      picked.push({ d, fr });
    }
  }

  picked.forEach(({ d, fr }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qday' + (sel && key(d) === key(sel) ? ' on' : '');
    const wdLong = cap(d.toLocaleDateString(loc(), { weekday: 'long' }));
    const dLong = d.toLocaleDateString(loc(), { day: 'numeric', month: 'long' });
    btn.innerHTML = `<b>${dLong}</b><span>${wdLong} · ${fr.join(', ')}</span>`;
    btn.onclick = () => {
      sel = d;
      slot = fr[0] || null;
      draw();
      panel();
    };
    qBox.append(btn);
  });
}

/* Toggle full 6-month calendar */
const toggleFullCalBtn = $('#toggleFullCal');
const fullCalBox = $('#fullCalBox');
if (toggleFullCalBtn && fullCalBox) {
  toggleFullCalBtn.addEventListener('click', () => {
    const opening = fullCalBox.hidden;
    fullCalBox.hidden = !opening;
    const span = toggleFullCalBtn.querySelector('span');
    if (span) {
      span.dataset.i = opening ? 'hide_all_cal' : 'show_all_cal';
      span.textContent = t(span.dataset.i);
    }
  });
}

/* ===== CALENDAR RENDER ===== */
function draw() {
  const s = add(start, off * 7);
  const g = $('#grid');
  const m = $('#mrow');
  if (!g || !m) return;

  g.innerHTML = '';
  m.innerHTML = '';
  let freeCount = 0;
  let prevMonth = -1;
  let lastMonthCol = -3;

  for (let w = 0; w < 26; w++) {
    const mon = add(s, w * 7);
    const midWeek = add(mon, 3);
    if (midWeek.getMonth() !== prevMonth && w - lastMonthCol >= 2) {
      prevMonth = midWeek.getMonth();
      lastMonthCol = w;
      const mn = cap(midWeek.toLocaleDateString(loc(), { month: 'short' }).replace('.', ''));
      m.insertAdjacentHTML('beforeend', `<span style="grid-column:${w + 1}">${mn}</span>`);
    }
    for (let r = 0; r < 7; r++) {
      const d = add(mon, r);
      const st = dayState(d);
      if (st === 'free' || st === 'part') freeCount++;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'd ' + st + (st === 'off' ? ' off' : '') + (sel && key(d) === key(sel) ? ' sel' : '');
      b.disabled = st === 'off';
      b.setAttribute('aria-label', d.toLocaleDateString(loc(), { day: 'numeric', month: 'long' }));
      b.addEventListener('mouseenter', () => showCloudTip(b, d));
      b.addEventListener('focus', () => showCloudTip(b, d));
      b.addEventListener('mouseleave', hideCloudTip);
      b.addEventListener('blur', hideCloudTip);
      if (st !== 'off') {
        b.onclick = () => {
          sel = d;
          slot = freeSlots(d)[0] || null;
          draw();
          panel();
        };
      }
      g.append(b);
    }
  }

  const fdEl = $('#fd');
  if (fdEl) fdEl.textContent = freeCount;
  const fmt = x => cap(x.toLocaleDateString(loc(), { month: 'short', year: 'numeric' }).replace('.', ''));
  $('#range').textContent = fmt(s) + ' — ' + fmt(add(s, 181));
  $('#prev').disabled = off <= 0;
  drawQuickDays();
}

function panel() {
  if (!sel) {
    const first = [...document.querySelectorAll('.d:not(:disabled)')][0];
    if (first) {
      first.click();
      return;
    }
  }
  if (!sel) return;
  const d = sel;
  const st = dayState(d);
  const sl = slotsOf(d);
  const fr = freeSlots(d);
  if (!slot && fr.length) {
    slot = fr[0];
  }
  const dd = d.toLocaleDateString(loc(), { day: 'numeric', month: 'long' });
  const wd = cap(d.toLocaleDateString(loc(), { weekday: 'long' }));

  const dtEl = $('#dt');
  const wdEl = $('#wd');
  const tmEl = $('#tm');
  if (dtEl) dtEl.textContent = dd;
  if (wdEl) wdEl.textContent = wd;
  if (tmEl) tmEl.textContent = slot || '—';
  $('#dt2').textContent = dd;
  $('#wd2').textContent = wd;

  const [bg, fg, lbl] = badgeStyle(st);
  const bd = $('#bd');
  bd.style.background = bg;
  bd.style.color = fg;
  bd.textContent = t(lbl);

  $('#cnt').textContent = fr.length + ' / ' + sl.length + ' ' + t('fr');

  const box = $('#slots');
  box.innerHTML = '';
  sl.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot' + (slot === s ? ' on' : '');
    b.textContent = s;
    b.disabled = !fr.includes(s);
    b.onclick = () => {
      slot = s;
      panel();
    };
    box.append(b);
  });

  if (!fr.length) {
    box.insertAdjacentHTML('beforeend', `<span class="sub" style="margin:0">${t('no')}</span>`);
  }

  const goBtn = $('#go');
  const joinBtn = $('#join');
  if (goBtn) {
    goBtn.disabled = !slot;
    goBtn.textContent = slot ? t('book') + ' ' + slot : t('pick');
  }
  if (joinBtn) {
    joinBtn.disabled = !slot;
    joinBtn.textContent = t('join');
  }
}

/* ===== CONFETTI CELEBRATION ON BOOKING ===== */
function burstConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#0ea5e9', '#38bdf8', '#22c58b', '#fde047', '#f472b6', '#ffffff'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 36; i++) {
    const dot = document.createElement('span');
    dot.className = 'confetti-dot';
    dot.style.left = cx + 'px';
    dot.style.top = cy + 'px';
    dot.style.background = colors[i % colors.length];
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.4;
    const dist = 80 + Math.random() * 140;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 30;
    const rot = (Math.random() - 0.5) * 520;

    dot.animate(
      [
        { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0.4) rotate(${rot}deg)`, opacity: 0 }
      ],
      { duration: 850 + Math.random() * 350, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    ).onfinish = () => dot.remove();
  }
}

/* ===== CONTROLS & DIALOGS ===== */
$('#prev').onclick = () => {
  off = Math.max(0, off - 4);
  hideCloudTip();
  draw();
};
$('#next').onclick = () => {
  off += 4;
  hideCloudTip();
  draw();
};
$('#infoBtn').onclick = () => $('#infoDlg').showModal();

document.querySelectorAll('.format-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.format-opt').forEach(x => {
      const active = x === btn;
      x.classList.toggle('on', active);
      x.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const fmt = btn.dataset.fmt;
    const fmtInput = $('#fmtVal');
    if (fmtInput) fmtInput.value = fmt;

    const locBox = $('#locBox');
    const locMap = $('#locMap');
    if (locBox) {
      const isOff = fmt === 'offline';
      locBox.hidden = !isOff;
      if (isOff && locMap && !locMap.src) {
        locMap.src = 'https://maps.google.com/maps?q=59.981369,12.120114&z=15&output=embed';
      }
    }
  });
});

const openBooking = () => {
  if (!slot || !sel) return;
  const fullDate = sel.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' });
  $('#mi').textContent = `${fullDate} · ${slot} · Europe/Oslo`;
  $('#bookForm').reset();
  // Reset format to online & hide map box cleanly
  document.querySelectorAll('.format-opt').forEach(x => {
    const isOn = x.dataset.fmt === 'online';
    x.classList.toggle('on', isOn);
    x.setAttribute('aria-pressed', isOn ? 'true' : 'false');
  });
  if ($('#fmtVal')) $('#fmtVal').value = 'online';
  if ($('#locBox')) $('#locBox').hidden = true;
  $('#bookForm').hidden = false;
  $('#done').hidden = true;
  $('#dlg').showModal();
};

const goBtnEl = $('#go');
const joinBtnEl = $('#join');
if (goBtnEl) goBtnEl.onclick = openBooking;
if (joinBtnEl) joinBtnEl.onclick = openBooking;

$('#bookForm').onsubmit = e => {
  e.preventDefault();
  BUSY.add(key(sel) + '|' + slot);
  slot = null;
  $('#bookForm').hidden = true;
  $('#done').hidden = false;
  $('#doneTxt').textContent = t('ok');
  burstConfetti();
  setTimeout(() => $('#dlg').close(), 2500);
  draw();
  panel();
};
