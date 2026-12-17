/* Cody Nicholson · portfolio · renders everything from js/data.js (window.PORTFOLIO) */
(function () {
  'use strict';
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const ext = 'target="_blank" rel="noopener"';

  $('#yr').textContent = new Date().getFullYear();
  $('#sum').textContent = D.summary;
  $('#medium').href = D.contacts.medium;
  if (!isMac) $$('.kbd').forEach(k => (k.textContent = 'Ctrl K'));

  /* ---------- toast + clipboard ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(D.contacts.email); toast('email copied ✓'); }
    catch (e) { location.href = 'mailto:' + D.contacts.email; }
  }
  $('#mail').addEventListener('click', copyEmail);

  /* ---------- header: border, mobile menu, active section ---------- */
  const bar = $('#bar'), menuBtn = $('#menuBtn');
  addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 20), { passive: true });
  function setMenu(open) { document.body.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); }
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  const navIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('#nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['impact', 'experience', 'skills', 'projects', 'writing', 'contact'].forEach(id => navIO.observe($('#' + id)));

  /* ---------- hero name scramble ---------- */
  if (!reduced) {
    const GL = '!<>-_\\/[]{}=+*^?#01';
    $$('.scr').forEach((el, k) => {
      const fin = el.textContent, tot = 26 + k * 10; let f = 0;
      (function run() {
        el.textContent = [...fin].map((ch, i) => (i < (f / tot) * fin.length ? ch : GL[(Math.random() * GL.length) | 0])).join('');
        if (f++ < tot) setTimeout(run, 33); else el.textContent = fin;
      })();
    });
  }

  /* ---------- hero network canvas (services passing events) ---------- */
  (function net() {
    const c = $('#net'), x = c.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2);
    let W, H, N = [], P = [], mouse = { x: -999, y: -999 }, running = false, raf;
    function size() {
      W = c.clientWidth; H = c.clientHeight; c.width = W * DPR; c.height = H * DPR; x.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(70, Math.round((W * H) / 26000));
      N = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.8 + 1 }));
      if (reduced) draw();
    }
    function draw() {
      x.clearRect(0, 0, W, H);
      for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
        const a = N[i], b = N[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          x.strokeStyle = `rgba(94,234,212,${(1 - d / 130) * 0.18})`; x.lineWidth = 1;
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          if (!reduced && Math.random() < 0.0009) P.push({ a, b, t: 0, col: Math.random() < 0.5 ? '#5eead4' : '#93c5fd' });
        }
      }
      x.fillStyle = 'rgba(147,197,253,.55)';
      for (const n of N) { x.beginPath(); x.arc(n.x, n.y, n.r, 0, 7); x.fill(); }
      P = P.filter(p => p.t < 1);
      for (const p of P) {
        p.t += 0.015;
        const px = p.a.x + (p.b.x - p.a.x) * p.t, py = p.a.y + (p.b.y - p.a.y) * p.t;
        x.fillStyle = p.col; x.shadowColor = p.col; x.shadowBlur = 10;
        x.beginPath(); x.arc(px, py, 2.4, 0, 7); x.fill(); x.shadowBlur = 0;
      }
    }
    function step() {
      for (const n of N) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (dm < 140 && dm > 0) { n.x += ((n.x - mouse.x) / dm) * 0.6; n.y += ((n.y - mouse.y) / dm) * 0.6; }
      }
      draw();
      if (running) raf = requestAnimationFrame(step);
    }
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });
    c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    c.parentElement.addEventListener('pointerleave', () => (mouse = { x: -999, y: -999 }));
    size();
    if (reduced) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; step(); }
      else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    }).observe(c);
  })();

  /* ---------- terminal ---------- */
  const out = $('#out'), cmd = $('#cmd');
  const CMDS = {
    help: () => `<span class="m">available commands:</span>
  <span class="c">whoami</span>      about me
  <span class="c">impact</span>      key accomplishments
  <span class="c">experience</span>  work history
  <span class="c">skills</span>      tech stack
  <span class="c">projects</span>    selected work
  <span class="c">writing</span>     published articles
  <span class="c">contact</span>     get in touch
  <span class="c">resume</span>      download my résumé
  <span class="c">clear</span>       clear the screen
<span class="m">tip: ↑/↓ for history, tab to autocomplete</span>`,
    whoami: () => `<span class="k">${esc(D.name)}</span> · ${esc(D.role)} · ${esc(D.location)}\n${esc(D.tagline)}`,
    impact: () => D.accomplishments.map(a => `<span class="c">✔</span> ${esc(a.title)} <span class="m">· ${esc(a.tag)}</span>`).join('\n'),
    experience: () => D.experience.map(j => `<span class="k">${esc(j.dates.padEnd(13))}</span> ${esc(j.title)} <span class="m">@ ${esc(j.company)}</span>`).join('\n'),
    skills: () => Object.entries(D.skills).map(([k, v]) => `<span class="c">${esc(k)}:</span> ${esc(v.join(', '))}`).join('\n'),
    projects: () => D.projects.map(p => `<span class="c">▸</span> <a href="${esc(p.link)}" ${ext}>${esc(p.title)}</a> <span class="m">(${esc(p.year)})</span>`).join('\n'),
    writing: () => D.publications.map(p => `<span class="c">▸</span> <a href="${esc(p.url)}" ${ext}>${esc(p.title)}</a> <span class="m">${esc(p.outlet)}</span>`).join('\n'),
    contact: () => `email    <a href="mailto:${esc(D.contacts.email)}">${esc(D.contacts.email)}</a>
linkedin <a href="${esc(D.contacts.linkedin)}" ${ext}>/in/codynicholson</a>
github   <a href="${esc(D.contacts.github)}" ${ext}>/CodyNicholson</a>`,
    resume: () => { const a = document.createElement('a'); a.href = D.resume; a.download = ''; a.click(); return '<span class="m">downloading résumé…</span>'; },
    ls: () => `<span class="k">impact/  experience/  skills/  projects/  writing/  contact/</span>  resume.pdf`,
    sudo: () => `<span class="m">permission denied 😄 but I'd love to talk: try</span> <span class="c">contact</span>`
  };
  CMDS.cv = CMDS.resume; CMDS.about = CMDS.whoami; CMDS.email = CMDS.contact;
  const names = ['help', 'whoami', 'impact', 'experience', 'skills', 'projects', 'writing', 'contact', 'resume', 'clear', 'ls'];
  const hist = []; let hi = 0;
  function print(html) { const d = document.createElement('div'); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
  function run(raw) {
    const c = raw.trim().toLowerCase();
    print(`<span class="c">❯</span> ${esc(c)}`);
    if (!c) return;
    hist.push(c); hi = hist.length;
    if (c === 'clear') { out.innerHTML = ''; return; }
    const f = CMDS[c.split(/\s+/)[0]];
    print(f ? f() : `<span class="m">command not found: ${esc(c)}, try</span> <span class="c">help</span>`);
  }
  $('#chips').innerHTML = ['whoami', 'impact', 'experience', 'skills', 'projects', 'contact'].map(c => `<button type="button">${c}</button>`).join('');
  $('#chips').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') run(e.target.textContent); });
  cmd.addEventListener('keydown', e => {
    if (e.key === 'Enter') { run(cmd.value); cmd.value = ''; }
    else if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); cmd.value = hist[hi]; }
    else if (e.key === 'ArrowDown' && hist.length) { e.preventDefault(); hi = Math.min(hist.length, hi + 1); cmd.value = hist[hi] || ''; }
    else if (e.key === 'Tab' && cmd.value) {
      const m = names.filter(n => n.startsWith(cmd.value.toLowerCase()));
      if (m.length) { e.preventDefault(); if (m.length === 1) cmd.value = m[0]; else print(`<span class="m">${m.join('  ')}</span>`); }
    }
  });
  (async function intro() {
    const wait = ms => new Promise(r => setTimeout(r, reduced ? 0 : ms));
    print('<span class="m">Last login: today on ttys001</span>');
    await wait(700);
    if (!reduced) for (const ch of 'whoami') { if (document.activeElement === cmd) break; cmd.value += ch; await wait(90); }
    await wait(250);
    if (document.activeElement !== cmd) cmd.value = '';
    run('whoami');
    print('<span class="m">type</span> <span class="c">help</span> <span class="m">or tap a command below ↓</span>');
  })();

  /* ---------- metrics + wins ---------- */
  $('#metrics').innerHTML = D.stats.map(s => `<div class="metric rv"><div class="v"><span data-n="${s.value}">${reduced ? s.value : 0}</span><em>${esc(s.suffix)}</em></div><div class="l">${esc(s.label)}</div></div>`).join('');
  $('#wins').innerHTML = D.accomplishments.slice(1).map((a, i) => `<li><span class="n">0${i + 2}</span><div><b>${esc(a.title)}</b><small>${esc(a.text)}</small></div></li>`).join('');

  /* ---------- architecture diagram ---------- */
  const node = (x, y, w, h, t, s, cls = '') => `<g class="node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><text x="${x + w / 2}" y="${y + h / 2 - 2}">${t}</text><text class="s" x="${x + w / 2}" y="${y + h / 2 + 14}">${s}</text></g>`;
  const ARCH = {
    before: {
      label: 'Before: a tightly coupled procedural 4GL system feeding a nightly batch job, so downstream systems stay stale for hours.',
      svg: `${node(30, 40, 170, 60, 'Order Intake', '4GL · procedural', 'legacy')}${node(30, 160, 170, 60, 'Fulfillment Core', 'Informix 4GL', 'legacy hot')}${node(30, 280, 170, 60, 'Nightly Batch', 'cron · 02:00', 'legacy')}
        ${node(360, 160, 170, 60, 'Downstream', 'stale until morning', 'legacy')}
        <path class="flow b" d="M115 100 V160"/><path class="flow b" d="M115 220 V280"/><path class="flow b slow" d="M200 310 C300 310 300 190 360 190"/>
        <text class="cap" x="280" y="368">tightly coupled · hours of latency</text>`
    },
    after: {
      label: 'After: services publish and consume events through Kafka, so picking, notifications and analytics react in real time.',
      svg: `${node(20, 40, 150, 56, 'Order Intake', 'Spring Boot')}${node(20, 162, 150, 56, 'Fulfillment', 'legacy core', 'legacy')}${node(20, 284, 150, 56, 'Inventory', 'Kotlin svc')}
        <g class="node hot"><rect x="215" y="120" width="130" height="140" rx="14"/><text x="280" y="180">Kafka</text><text class="s" x="280" y="198">event bus</text><text class="s" x="280" y="216">topics · streams</text></g>
        ${node(390, 40, 150, 56, 'Picking', 'event consumer')}${node(390, 162, 150, 56, 'Notifications', 'real-time')}${node(390, 284, 150, 56, 'Analytics', 'Postgres')}
        <path class="flow" d="M170 68 C200 68 190 150 215 150"/><path class="flow" d="M170 190 H215"/><path class="flow" d="M170 312 C200 312 190 230 215 230"/>
        <path class="flow b" d="M345 150 C370 150 360 68 390 68"/><path class="flow b" d="M345 190 H390"/><path class="flow b" d="M345 230 C370 230 360 312 390 312"/>
        <text class="cap ok" x="280" y="368">decoupled · event-driven · real-time</text>`
    }
  };
  function arch(m) {
    $('#archSvg').innerHTML = ARCH[m].svg; $('#archSvg').setAttribute('aria-label', ARCH[m].label);
    $$('#archToggle button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
  }
  arch('after');
  $('#archToggle').addEventListener('click', e => { if (e.target.dataset.m) arch(e.target.dataset.m); });

  /* ---------- experience: pinned horizontal scroll ---------- */
  const track = $('#track'), hx = $('#experience');
  track.innerHTML = D.experience.map(j => `<article class="xp"><div class="d"><span>${esc(j.dates)}</span><span>${j.current ? '● current' : esc(j.location)}</span></div><h3>${esc(j.title)}</h3><div class="co">${esc(j.company)}</div><ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><div class="tags">${j.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div></article>`).join('')
    + `<article class="xp edu"><div class="d"><span>${esc(D.education.dates)}</span></div><h3>${esc(D.education.degree)}</h3><div class="co">${esc(D.education.school)} · ${esc(D.education.gpa)}</div><p style="color:var(--muted);font-size:14.5px">Where it started: data structures, distributed systems, and a capstone I proposed and led.</p></article>`;
  const wide = () => innerWidth > 920;
  let dist = 0;
  function layoutHx() {
    if (!wide()) { hx.style.height = ''; track.style.transform = ''; return; }
    dist = Math.max(0, track.scrollWidth - innerWidth + 64);
    hx.style.height = innerHeight + dist + 'px';
    scrollHx();
  }
  function scrollHx() {
    if (!wide()) return;
    const r = hx.getBoundingClientRect(), max = hx.offsetHeight - innerHeight;
    const k = max > 0 ? Math.min(Math.max(-r.top / max, 0), 1) : 0;
    track.style.transform = `translate3d(${-k * dist}px,0,0)`;
    $('#meter').style.width = k * 100 + '%';
  }
  addEventListener('scroll', scrollHx, { passive: true });
  addEventListener('resize', layoutHx);
  if (document.fonts) document.fonts.ready.then(layoutHx);
  layoutHx();
  // keyboard users: bring a focused card into the pinned view
  track.addEventListener('focusin', e => {
    if (!wide()) return;
    const card = e.target.closest('.xp'); if (!card) return;
    const k = Math.min(card.offsetLeft / (dist || 1), 1);
    scrollTo({ top: hx.offsetTop + k * (hx.offsetHeight - innerHeight) });
  });

  /* ---------- skills radar + modules ---------- */
  (function radar() {
    const S = D.topSkills, cx = 200, cy = 200, R = 140, n = S.length;
    const pt = (i, r) => [cx + r * Math.sin((i / n) * 2 * Math.PI), cy - r * Math.cos((i / n) * 2 * Math.PI)];
    let h = '';
    [0.25, 0.5, 0.75, 1].forEach(f => (h += `<polygon class="ring" points="${S.map((_, i) => pt(i, R * f).join(',')).join(' ')}"/>`));
    S.forEach((s, i) => { const [a, b] = pt(i, R), [tx, ty] = pt(i, R + 28); h += `<line class="ax" x1="${cx}" y1="${cy}" x2="${a}" y2="${b}"/><text x="${tx}" y="${ty + 4}" text-anchor="middle">${esc(s.name)}</text>`; });
    const poly = S.map((s, i) => pt(i, (R * s.level) / 100));
    h += `<g class="shape"><polygon points="${poly.map(p => p.join(',')).join(' ')}"/>${poly.map(p => `<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="3.5"/>`).join('')}</g>`;
    $('#radar').innerHTML = `<title>Core skills: ${S.map(s => s.name).join(', ')}</title>` + h;
  })();
  $('#mods').innerHTML = Object.entries(D.skills).map(([k, v], i) => `<div class="mod rv" style="transition-delay:${i * 60}ms"><h3>${esc(k.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_'))}</h3><p>${esc(v.join(' · '))}</p></div>`).join('');

  /* ---------- projects: repo browser (ARIA tabs) ---------- */
  const rlist = $('#rlist');
  rlist.innerHTML = D.projects.map((p, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="rview" aria-selected="false" tabindex="-1">${esc(p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}<small>${esc(p.cat)} · ${esc(p.year)}</small></button>`).join('');
  const tabs = $$('button', rlist);
  function showRepo(i, focus) {
    const p = D.projects[i];
    tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    $('#rview').setAttribute('aria-labelledby', 'tab-' + i);
    $('#rview').innerHTML = `<div class="shot"><img src="${esc(p.img)}" alt="Screenshot of ${esc(p.title)}" loading="lazy"></div><div class="info"><div class="ttl"><h3>${esc(p.title)}</h3><a class="b sm" href="${esc(p.link)}" ${ext} aria-label="Open ${esc(p.title)}">open ↗</a></div><p>${esc(p.text)}</p><div class="tags">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>`;
  }
  rlist.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showRepo(tabs.indexOf(b)); });
  rlist.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (keys[e.key]) { e.preventDefault(); showRepo((i + keys[e.key] + tabs.length) % tabs.length, true); }
    if (e.key === 'Home') { e.preventDefault(); showRepo(0, true); }
    if (e.key === 'End') { e.preventDefault(); showRepo(tabs.length - 1, true); }
  });
  showRepo(0);

  /* ---------- writing, credentials, community, testimonials ---------- */
  $('#log').innerHTML = D.publications.map(p => `<a href="${esc(p.url)}" ${ext}><span class="dt">${esc(p.date)}</span><span class="tt">${esc(p.title)}</span><span class="o">${esc(p.outlet)} ↗</span></a>`).join('');
  $('#certs').innerHTML = D.certifications.map(c => `<div class="cert"><div><b>${esc(c.name)}</b><br><small>${esc(c.org)} · ${esc(c.date)}</small></div><span class="ok">✔ earned</span></div>`).join('')
    + `<div class="cert"><div><b>${esc(D.education.degree)}</b><br><small>${esc(D.education.school)} · ${esc(D.education.dates)} · ${esc(D.education.gpa)}</small></div></div>`;
  $('#community-cards').innerHTML = D.community.map((c, i) => `<div class="card rv" style="transition-delay:${i * 80}ms"><span class="n">0${i + 1}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('');
  if (D.testimonials && D.testimonials.length) {
    $('#testimonials').hidden = false;
    $('#quotes').innerHTML = D.testimonials.map(t => `<figure class="rv"><blockquote>${esc(t.quote)}</blockquote><figcaption>${esc(t.who)} · ${esc(t.where)}</figcaption></figure>`).join('');
  }

  /* ---------- reveal on scroll + counters ---------- */
  function countUp(n) {
    const end = +n.dataset.n, t0 = performance.now();
    (function f(t) { const k = Math.min((t - t0) / 1400, 1); n.textContent = Math.round(end * k * (2 - k)); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; t.classList.add('in');
    if (!reduced) $$('[data-n]', t).forEach(countUp);
    io.unobserve(t);
  }), { threshold: 0.15 });
  $$('.rv').forEach(e => io.observe(e));

  /* ---------- command palette ---------- */
  const pal = $('#pal'), palIn = $('#palIn'), palList = $('#palList');
  const ITEMS = [
    ['Impact', '#impact', 'section'], ['Experience', '#experience', 'section'], ['Skills', '#skills', 'section'],
    ['Projects', '#projects', 'section'], ['Writing', '#writing', 'section'], ['Beyond code', '#community', 'section'], ['Contact', '#contact', 'section'],
    ['Download résumé', D.resume, 'file'], ['Copy email address', 'copy', 'action'],
    ['LinkedIn', D.contacts.linkedin, 'link'], ['GitHub', D.contacts.github, 'link'], ['Medium', D.contacts.medium, 'link']
  ];
  let sel = 0, flt = ITEMS, lastFocus = null;
  function renderPal() {
    palList.innerHTML = flt.map((it, i) => `<li role="option" id="opt-${i}" aria-selected="${i === sel}" data-i="${i}">${esc(it[0])}<small>${it[2]}</small></li>`).join('') || '<li aria-disabled="true"><span class="m">no matches</span></li>';
    palIn.setAttribute('aria-activedescendant', flt.length ? 'opt-' + sel : '');
    const s = $('[aria-selected=true]', palList); if (s) s.scrollIntoView({ block: 'nearest' });
  }
  function openPal() { lastFocus = document.activeElement; pal.classList.add('open'); palIn.value = ''; flt = ITEMS; sel = 0; renderPal(); palIn.focus(); }
  function closePal() { pal.classList.remove('open'); if (lastFocus) lastFocus.focus(); }
  function go(it) {
    closePal();
    if (it[1] === 'copy') return copyEmail();
    if (it[2] === 'section') { const t = $(it[1]); t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); return; }
    if (it[2] === 'file') { const a = document.createElement('a'); a.href = it[1]; a.download = ''; a.click(); return; }
    window.open(it[1], '_blank', 'noopener');
  }
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? closePal() : openPal(); return; }
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
    if (!pal.classList.contains('open')) return;
    if (e.key === 'Escape') closePal();
    else if (e.key === 'ArrowDown' && flt.length) { e.preventDefault(); sel = (sel + 1) % flt.length; renderPal(); }
    else if (e.key === 'ArrowUp' && flt.length) { e.preventDefault(); sel = (sel - 1 + flt.length) % flt.length; renderPal(); }
    else if (e.key === 'Enter' && flt[sel]) { e.preventDefault(); go(flt[sel]); }
    else if (e.key === 'Tab') e.preventDefault();
  });
  palIn.addEventListener('input', () => { const q = palIn.value.toLowerCase(); flt = ITEMS.filter(i => i[0].toLowerCase().includes(q)); sel = 0; renderPal(); });
  palList.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) go(flt[+li.dataset.i]); });
  pal.addEventListener('click', e => { if (e.target === pal) closePal(); });
  $('#palBtn').addEventListener('click', openPal);
  $('#palBtn2').addEventListener('click', openPal);
})();
