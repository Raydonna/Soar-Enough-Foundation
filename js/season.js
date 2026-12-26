/* ============================================================
   SOAR ENOUGH FOUNDATION — Seasonal layer (Christmas + New Year)

   Switches itself on and off by the visitor's date, every year:
     1 Dec – 25 Dec   christmas   lights, snow, greeting, flyer, countdown
     26 Dec           boxing      lights, snow, greeting, flyer, countdown
     27 Dec – 31 Dec  countdown   lights, gold sparkle, countdown
     1 Jan – 14 Jan   newyear     lights, fireworks, greeting
     rest of year     nothing, the site looks as normal

   To preview any of them, add this to a page address:
     ?season=christmas   ?season=boxing   ?season=countdown   ?season=newyear   ?season=off
   ============================================================ */
(() => {
  const TEXT = {
    christmas: {
      badge: 'Merry Christmas from Soar Enough',
      title: 'Merry Christmas from our family to yours',
      body: 'Thank you for standing with young people. We pray this season fills your home with peace, joy and hope.',
      button: 'Support Us This Christmas'
    },
    boxing: {
      badge: 'Happy Boxing Day from Soar Enough',
      title: 'Happy Boxing Day!',
      body: 'Wishing you a joyful Boxing Day filled with rest, good health, and quality time with your loved ones.',
      button: 'Support Us This Season'
    },
    countdown: {
      badge: 'A new year is almost here',
      title: 'One more reason to hope: a new year is coming',
      body: 'Thank you for every prayer, every hour and every gift. Step into the new year with us and help a young person soar.',
      button: 'Start the Year With Us'
    },
    newyear: {
      badge: 'Happy New Year from Soar Enough',
      title: 'Happy New Year!',
      body: 'A fresh start, and a new chance to help a young person soar. We are so glad to begin it with you.',
      button: 'Join Us This Year'
    }
  };
  /* Flyers, shown in the greeting card on their own days. To add one for
     another season, put the image in /images and add a line here. */
  const FLYERS = {
    christmas: {
      src: 'images/season-christmas.jpg', small: 'images/web/season-christmas.webp', w: 828, h: 1020, name: 'Christmas',
      alt: 'Christmas flyer from Soar Enough Foundation: Wishing you a Merry Christmas. May the peace, joy, and hope of this season fill your heart and homes, and may the new year bring greater health, strength, and opportunities to live a more purposeful life.'
    },
    boxing: {
      src: 'images/season-boxing.jpg', small: 'images/web/season-boxing.webp', w: 828, h: 1028, name: 'Boxing Day',
      alt: 'Boxing Day flyer from Soar Enough Foundation: Wishing you a joyful Boxing Day filled with rest, good health, and quality time with your loved ones. Sport, health, wellness.'
    }
  };

  /* Surprise messages inside the gift boxes. Add, remove or edit freely. */
  const GIFTS = {
    christmas: [
      'May your home be full of laughter, your table full of food, and your heart full of peace. Merry Christmas!',
      '“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.” — Luke 2:11',
      'You are loved, you are seen, and you are enough. Have a joyful Christmas.',
      'May the hope of Christmas stay with you long after the lights come down.',
      'Your gift today is a small challenge: call someone you have not spoken to in a while and make them smile.',
      'Whatever this year took from you, may this season give you rest, joy and new strength.',
      'Kindness is a gift that fits everyone. Thank you for sharing yours.',
      'May God bless you and everyone you love this Christmas.'
    ],
    boxing: [
      'Rest is a gift too. Take it slowly today, you have earned it.',
      'May today bring you good food, good company and a good laugh.',
      'Your gift today is a small challenge: share a meal, a call or a kind word with someone who may be alone.',
      'May you be blessed with good health and strength for all that is ahead.',
      'Go for a walk, stretch, breathe. Your body and your mind will thank you.',
      '\u201cIt is more blessed to give than to receive.\u201d \u2014 Acts 20:35'
    ],
    countdown: [
      'You made it through every single day of this year. That is worth celebrating.',
      'Before the year ends, write down three things you are thankful for. You may find more than three.',
      'Leave the worry behind and carry the lessons with you. Something good is ahead.',
      'It is not too late to finish this year with one more act of kindness.',
      'May the last days of this year bring you peace, and the first days of the next bring you joy.',
      '“The LORD bless thee, and keep thee.” — Numbers 6:24'
    ],
    newyear: [
      'Happy New Year! May this be the year you soar higher than you ever imagined.',
      '“Behold, I will do a new thing; now it shall spring forth.” — Isaiah 43:19',
      'New year, new mercies, new chances. Go and use them well.',
      'Pick one dream this year and take one small step towards it today.',
      'May doors open for you this year that no one can shut.',
      'You do not have to do everything this year. Just keep going, and keep growing.',
      'May your year be full of good health, good people and good news.',
      'Someone younger is watching you and learning. Show them how to soar this year.'
    ]
  };
  const BULBS = {
    christmas: ['#ef4056', '#ffc857', '#3fcc6d', '#f4923f'],
    boxing:    ['#a4d233', '#fff1cf', '#3fcc6d', '#ffc857'],
    countdown: ['#ffc857', '#fff1cf', '#f4923f'],
    newyear:   ['#ffc857', '#fff1cf', '#f4923f', '#3fcc6d']
  };

  const root = document.documentElement;

  function pickSeason() {
    const asked = new URLSearchParams(location.search).get('season');
    if (asked === 'off') return null;
    if (Object.hasOwn(TEXT, asked || '')) return asked;
    const now = new Date(), m = now.getMonth(), d = now.getDate();
    if (m === 11) return d <= 25 ? 'christmas' : d === 26 ? 'boxing' : 'countdown';
    if (m === 0 && d <= 14) return 'newyear';
    return null;
  }

  /* The year being welcomed: this one in January, otherwise the next */
  function newYear() {
    const now = new Date();
    return now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const season = pickSeason();
    if (!season) return;
    root.classList.add('season', 'season-' + season);
    addLights(season);
    addGreeting(season);
    const scene = addScene(season);
    addToggle(scene);
  });

  /* ---------- String lights ---------- */
  function addLights(season) {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    const box = document.createElement('div');
    box.className = 'season-lights';
    box.setAttribute('aria-hidden', 'true');
    nav.appendChild(box);
    const colors = BULBS[season];
    let drawn = 0;

    function draw() {
      const w = window.innerWidth;
      if (w === drawn) return;
      drawn = w;
      const swags = Math.max(2, Math.round(w / 210));
      const span = w / swags, sag = 32, per = 5;
      let wire = 'M0,0', bulbs = '', n = 0;
      for (let s = 0; s < swags; s++) {
        const x0 = s * span;
        wire += ` Q${x0 + span / 2},${sag} ${x0 + span},0`;
        for (let i = 0; i < per; i++) {
          const t = (i + 0.5) / per;
          const x = x0 + span * t, y = 2 * t * (1 - t) * sag;
          const c = colors[n % colors.length];
          bulbs += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
            <g class="bulb b${n % 3}"><circle class="glow" cy="11" r="11" fill="${c}"/>
            <path d="M-3.6,4 C-7,10 -4,17 0,18 C4,17 7,10 3.6,4Z" fill="${c}"/></g>
            <rect class="cap" x="-3" y="-1" width="6" height="6" rx="1.5"/></g>`;
          n++;
        }
      }
      box.innerHTML = `<svg width="${w}" height="44"><path class="wire" d="${wire}"/>${bulbs}</svg>`;
    }
    draw();
    window.addEventListener('resize', draw);
  }

  /* ---------- Words ---------- */
  function addGreeting(season) {
    const t = TEXT[season];

    const badge = document.querySelector('.hero-badge');
    if (badge) badge.innerHTML = `<span class="pulse"></span> ${t.badge}`;

    const heading = document.querySelector('.page-banner h1');
    if (heading) heading.insertAdjacentHTML('beforebegin', `<div><span class="season-chip">${t.badge}</span></div>`);

    const hero = document.querySelector('.hero');
    if (!hero) return;
    const year = newYear();
    const side = season === 'newyear'
      ? `<div class="season-side-title">Welcome to</div><div class="season-year">${year}</div>`
      : `<div class="season-side-title">Counting down to ${year}</div>
         <div class="season-clock" role="timer">
           <div><b data-t="d">0</b><span>Days</span></div>
           <div><b data-t="h">0</b><span>Hours</span></div>
           <div><b data-t="m">0</b><span>Minutes</span></div>
           <div><b data-t="s">0</b><span>Seconds</span></div>
         </div>`;
    const flyer = FLYERS[season];
    const picture = flyer && `<button type="button" class="season-flyer" aria-label="Open the ${flyer.name} flyer">
      <img src="${flyer.small || flyer.src}" width="${flyer.w}" height="${flyer.h}" alt="${flyer.alt}" loading="lazy">
      <span>View full size</span></button>`;
    hero.insertAdjacentHTML('afterend', `
      <section class="season-greeting" aria-label="Season's greetings">
        <div class="container"><div class="season-card">
          <div><h2>${t.title}</h2><p>${t.body}</p>
            <a href="contact.html" class="btn btn-white">${t.button}</a>
            ${flyer ? `<div class="season-side under">${side}</div>` : ''}</div>
          ${flyer ? picture : `<div class="season-side">${side}</div>`}
        </div>
        <div class="season-gifts">
          <h3>We have a gift for you</h3>
          <p>Pick a box and open it.</p>
          <div class="season-gift-row">${[1, 2, 3].map(giftBox).join('')}</div>
        </div></div>
      </section>`);
    initGifts(season);
    if (flyer) initFlyer(flyer);
    if (season !== 'newyear') startClock(new Date(year, 0, 1));
  }

  /* ---------- Flyer: full size, save, share ---------- */
  function initFlyer(flyer) {
    const box = document.createElement('dialog');
    box.className = 'season-note season-poster';
    box.setAttribute('aria-label', flyer.name + ' flyer');
    const file = `Soar-Enough-${flyer.name.replace(/ /g, '-')}.jpg`;
    box.innerHTML = `
      <button type="button" class="season-note-close" aria-label="Close">&times;</button>
      <img src="${flyer.src}" width="${flyer.w}" height="${flyer.h}" alt="${flyer.alt}" loading="lazy">
      <div class="season-note-actions">
        <a class="btn btn-primary" href="${flyer.src}" download="${file}">Save flyer</a>
        <button type="button" class="btn btn-outline-dark" hidden>Share flyer</button>
      </div>`;
    document.body.appendChild(box);
    const share = box.querySelector('.btn-outline-dark');
    let photo = null;

    /* Share sends the picture itself, on phones and browsers that allow it */
    async function prepare() {
      if (photo || !navigator.canShare) return;
      try {
        const blob = await (await fetch(flyer.src)).blob();
        const f = new File([blob], file, { type: 'image/jpeg' });
        if (navigator.canShare({ files: [f] })) { photo = f; share.hidden = false; }
      } catch (e) { /* Save still works */ }
    }
    share.addEventListener('click', () => {
      navigator.share({ files: [photo], text: `Happy ${flyer.name} from Soar Enough Foundation. ${location.origin}/`.replace('Happy Christmas', 'Merry Christmas') })
        .catch(() => { /* visitor closed the share menu */ });
    });
    document.querySelector('.season-flyer').addEventListener('click', () => { box.showModal(); prepare(); });
    box.querySelector('.season-note-close').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
  }

  /* ---------- Gift boxes ---------- */
  function giftBox(n) {
    return `<button type="button" class="season-gift g${n}" aria-label="Open gift ${n}">
      <svg viewBox="0 0 120 130" aria-hidden="true">
        <g class="gift-base"><rect class="paper" x="16" y="62" width="88" height="62" rx="5"/>
          <rect class="ribbon" x="52" y="62" width="16" height="62"/></g>
        <g class="gift-lid"><path class="bow" d="M60,40 C40,8 14,18 28,34 C35,42 50,41 60,40 C80,8 106,18 92,34 C85,42 70,41 60,40Z"/>
          <rect class="paper" x="9" y="40" width="102" height="25" rx="5"/>
          <rect class="ribbon" x="52" y="40" width="16" height="25"/></g>
      </svg></button>`;
  }

  function initGifts(season) {
    const boxes = document.querySelectorAll('.season-gift');
    const box = document.createElement('dialog');
    box.className = 'season-note';
    box.setAttribute('aria-labelledby', 'seasonNoteTitle');
    box.innerHTML = `
      <button type="button" class="season-note-close" aria-label="Close">&times;</button>
      <h3 id="seasonNoteTitle">A gift for you</h3>
      <p class="season-note-text" aria-live="polite"></p>
      <div class="season-note-actions">
        <button type="button" class="btn btn-primary" data-next>Open another</button>
        <a class="btn btn-outline-dark" data-share target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
      </div>`;
    document.body.appendChild(box);
    const text = box.querySelector('.season-note-text');
    const share = box.querySelector('[data-share]');
    let queue = [], current = '', busy = false;

    /* Every message is seen once before any of them repeats */
    function next() {
      if (!queue.length) {
        queue = GIFTS[season].slice();
        for (let i = queue.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [queue[i], queue[j]] = [queue[j], queue[i]];
        }
        if (queue.length > 1 && queue[queue.length - 1] === current) queue.reverse();
      }
      current = queue.pop();
      text.textContent = current;
      share.href = 'https://wa.me/?text=' + encodeURIComponent(
        current + '\n\nFrom Soar Enough Foundation. Open your own gift: ' + location.origin + '/');
      confetti();
    }

    function confetti() {
      if (root.classList.contains('season-paused')) return;
      const colors = BULBS[season];
      for (let i = 0; i < 26; i++) {
        const bit = document.createElement('i');
        bit.className = 'season-bit';
        bit.style.background = colors[i % colors.length];
        box.appendChild(bit);
        const a = Math.random() * 6.283, d = 90 + Math.random() * 190;
        bit.animate([
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d * .7}px) rotate(${a * 200}deg)`, opacity: 0 }
        ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => bit.remove();
      }
    }

    boxes.forEach(b => b.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      b.classList.add('open');
      setTimeout(() => { busy = false; box.showModal(); next(); },
        root.classList.contains('season-paused') ? 0 : 520);
    }));
    box.querySelector('[data-next]').addEventListener('click', next);
    box.querySelector('.season-note-close').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => boxes.forEach(b => b.classList.remove('open')));
  }

  function startClock(target) {
    const el = k => document.querySelector(`.season-clock [data-t="${k}"]`);
    const parts = { d: el('d'), h: el('h'), m: el('m'), s: el('s') };
    const pad = n => String(n).padStart(2, '0');
    const timer = setInterval(tick, 1000);
    function tick() {
      const left = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      parts.d.textContent = Math.floor(left / 86400);
      parts.h.textContent = pad(Math.floor(left / 3600) % 24);
      parts.m.textContent = pad(Math.floor(left / 60) % 60);
      parts.s.textContent = pad(left % 60);
      if (left === 0) {               /* midnight */
        clearInterval(timer);
        document.querySelector('.season-side-title').textContent = 'Happy New Year!';
      }
    }
    tick();
  }

  /* ---------- Moving scene behind the page heading ---------- */
  function addScene(season) {
    const host = document.querySelector('.hero, .page-banner');
    if (!host) return null;
    const canvas = document.createElement('canvas');
    canvas.className = 'season-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const rand = (a, b) => a + Math.random() * (b - a);
    let w = 0, h = 0, flakes = [], sparks = [], nextBurst = 0;
    let frame = 0, last = 0, wanted = false, onScreen = true;

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = season === 'newyear' ? 0 : Math.min(110, Math.round(w * h / 11000));
      flakes = Array.from({ length: count }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(1, 3.4),
        v: rand(18, 46), sway: rand(6, 22), p: rand(0, 6.28), a: rand(.35, .9)
      }));
    }

    function drawFlakes(dt, now) {
      const gold = season === 'countdown';
      ctx.fillStyle = gold ? '#ffd27a' : '#fff';
      for (const f of flakes) {
        f.y += f.v * dt;
        if (f.y > h + 5) { f.y = -5; f.x = rand(0, w); }
        const x = f.x + Math.sin(now / 1400 + f.p) * f.sway;
        ctx.globalAlpha = gold ? f.a * (.55 + .45 * Math.sin(now / 420 + f.p)) : f.a;
        ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawFireworks(dt, now) {
      if (now > nextBurst) {
        nextBurst = now + rand(1100, 2000);
        const x = rand(w > 900 ? w * .55 : w * .1, w * .94), y = h * rand(.2, .36);
        const color = BULBS.newyear[Math.floor(rand(0, 4))];
        const reach = Math.min(190, w * .32);
        for (let i = 0; i < 64; i++) {
          const a = i / 64 * 6.283, v = reach * rand(.6, 1.25);
          sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
        }
      }
      ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (const s of sparks) {
        s.life -= dt / 1.9;
        const drag = Math.exp(-1.5 * dt);
        s.vx *= drag; s.vy = s.vy * drag + 34 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.strokeStyle = s.color;
        ctx.beginPath(); ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * .09, s.y - s.vy * .09); ctx.stroke();
      }
      sparks = sparks.filter(s => s.life > 0);
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      if (season === 'newyear') drawFireworks(dt, now); else drawFlakes(dt, now);
      frame = requestAnimationFrame(loop);
    }

    function update() {
      const run = wanted && onScreen;
      if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
      if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
    }

    size();
    new ResizeObserver(() => {
      if (host.clientWidth !== w || host.clientHeight !== h) size();
    }).observe(host);
    new IntersectionObserver(e => { onScreen = e[0].isIntersecting; update(); }).observe(host);
    return { play(on) { wanted = on; update(); } };
  }

  /* ---------- Pause button (remembers the visitor's choice) ---------- */
  function addToggle(scene) {
    const KEY = 'sef-season-motion';
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
    let on = saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'season-toggle';
    (document.querySelector('.hero, .page-banner') || document.body).appendChild(btn);

    function apply() {
      root.classList.toggle('season-paused', !on);
      if (scene) scene.play(on);
      const label = on ? 'Pause festive animation' : 'Play festive animation';
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${
        on ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4l13 8-13 8z"/>'}</svg>`;
    }
    btn.addEventListener('click', () => {
      on = !on;
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* storage blocked */ }
      apply();
    });
    apply();
  }
})();
