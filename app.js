/* ═══════════════════════════════════════════════════════════════
   For Unnati Mishra — from Shubham Mishra
   Eight little scenes. No dependencies, no build step.
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const C = window.LOVE_CONFIG || {};
  const TOTAL = 8;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const rand = (min, max) => min + Math.random() * (max - min);

  /* ── artwork ──────────────────────────────────────────────── */

  const ART = {
    heart: (fill = '#E8899E') =>
      `<svg viewBox="0 0 24 24" fill="${fill}" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,

    petal: (fill = '#F5B8C4') =>
      `<svg viewBox="0 0 24 24" fill="${fill}" aria-hidden="true"><path d="M12 2c3.5 3 6 6.2 6 9.6A6 6 0 0 1 6 11.6C6 8.2 8.5 5 12 2Z"/></svg>`,

    /* a single blossom on a stem — scene 1 */
    flower: () => {
      const petals = [0, 60, 120, 180, 240, 300]
        .map(
          (deg) =>
            `<ellipse cx="50" cy="30" rx="15" ry="25" fill="url(#pet)" transform="rotate(${deg} 50 52)"/>`
        )
        .join('');
      return `<svg viewBox="0 0 100 132" aria-hidden="true">
        <defs>
          <linearGradient id="pet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFD3DE"/><stop offset="100%" stop-color="#E8899E"/>
          </linearGradient>
          <radialGradient id="core"><stop offset="0%" stop-color="#F6E3B8"/><stop offset="100%" stop-color="#D4A574"/></radialGradient>
        </defs>
        <path d="M50 62c-2 22 2 42 0 68" stroke="#8FAE7B" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M50 96c-14-4-20-14-20-22 12 0 19 8 20 22Z" fill="#9CBB86"/>
        <path d="M50 112c13-4 19-13 19-21-11 0-18 8-19 21Z" fill="#8FAE7B"/>
        ${petals}
        <circle cx="50" cy="52" r="11" fill="url(#core)"/>
      </svg>`;
    },

    /* the love jar — scene 3 */
    jar: () => `<svg viewBox="0 0 200 262" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,.85)"/>
          <stop offset="42%" stop-color="rgba(255,255,255,.35)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,.6)"/>
        </linearGradient>
        <linearGradient id="lid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E8C69F"/><stop offset="50%" stop-color="#D4A574"/><stop offset="100%" stop-color="#B98A5C"/>
        </linearGradient>
      </defs>
      <rect x="60" y="6" width="80" height="22" rx="8" fill="url(#lid)"/>
      <rect x="52" y="24" width="96" height="16" rx="6" fill="url(#lid)"/>
      <rect x="68" y="40" width="64" height="14" fill="rgba(255,255,255,.5)" stroke="rgba(232,137,158,.4)" stroke-width="2"/>
      <path d="M54 54h92a16 16 0 0 1 16 16v152a26 26 0 0 1-26 26H64a26 26 0 0 1-26-26V70a16 16 0 0 1 16-16Z"
            fill="url(#glass)" stroke="rgba(232,137,158,.45)" stroke-width="2.5"/>
      <path d="M62 78c-4 8-6 18-6 34v96" stroke="rgba(255,255,255,.9)" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="38" y="150" width="124" height="26" rx="4" fill="rgba(212,165,116,.22)"/>
    </svg>`,

    /* wrapped bouquet — scene 5 */
    bouquet: () => {
      const roses = [
        [66, 66, 20, '#E8899E'], [104, 54, 22, '#D96F8B'], [140, 70, 19, '#F2A3B6'],
        [50, 100, 18, '#F5B8C4'], [86, 96, 21, '#E8899E'], [124, 100, 18, '#D96F8B'],
        [156, 104, 16, '#F2A3B6'],
      ]
        .map(
          ([cx, cy, r, c]) => `<g>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>
            <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="rgba(255,255,255,.22)"/>
            <path d="M${cx - r * 0.4} ${cy} a${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.8} 0 a${r * 0.28} ${r * 0.28} 0 1 0 -${r * 0.56} 0"
                  fill="none" stroke="rgba(122,46,66,.35)" stroke-width="2"/>
          </g>`
        )
        .join('');
      return `<svg viewBox="0 0 200 246" aria-hidden="true">
        <defs>
          <linearGradient id="wrap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF3F6"/><stop offset="55%" stop-color="#FBD9E2"/><stop offset="100%" stop-color="#E9C6A3"/>
          </linearGradient>
        </defs>
        <path d="M74 116h52l-8 44H82Z" fill="#8FAE7B" opacity=".55"/>
        <path d="M46 122h108l-24 116H70Z" fill="url(#wrap)" stroke="rgba(212,165,116,.55)" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M100 122 84 238M100 122l16 116" stroke="rgba(212,165,116,.4)" stroke-width="2" fill="none"/>
        <path d="M36 96c14 8 26 18 34 30M164 96c-14 8-26 18-34 30" stroke="#9CBB86" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${roses}
        <path d="M62 168c-16 4-26 14-26 26 12 2 24-8 26-26Z" fill="#D4A574" opacity=".75"/>
        <path d="M138 168c16 4 26 14 26 26-12 2-24-8-26-26Z" fill="#D4A574" opacity=".75"/>
        <circle cx="100" cy="168" r="9" fill="#D4A574"/>
      </svg>`;
    },

    /* kiss mark — scene 7 */
    lips: () => `<svg viewBox="0 0 100 92" aria-hidden="true">
      <path d="M8 38C18 20 32 20 41 29c4 4 5 5 9 1 4 4 5 3 9-1 9-9 23-9 33 9-12 26-28 38-42 38S20 64 8 38Z"
            fill="#D64B6E"/>
      <path d="M8 38c12 4 26 6 42 6s30-2 42-6" stroke="rgba(255,255,255,.5)" stroke-width="2.5" fill="none"/>
      <ellipse cx="30" cy="30" rx="7" ry="4" fill="rgba(255,255,255,.35)" transform="rotate(-20 30 30)"/>
    </svg>`,

    camera: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/>
      <circle cx="12" cy="13" r="3.5"/></svg>`,

    /* the little animated keepsake on the closing card */
    closing: () => `<svg viewBox="0 0 320 240" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE9F0"/><stop offset="60%" stop-color="#FFD3E0"/><stop offset="100%" stop-color="#F7C0B4"/>
        </linearGradient>
        <style>
          .rise { animation: rise 7s ease-in infinite; }
          .rise2 { animation: rise 7s ease-in 2.3s infinite; }
          .rise3 { animation: rise 7s ease-in 4.6s infinite; }
          .beat  { animation: beat 1.5s ease-in-out infinite; transform-origin: 160px 122px; }
          .orbit { animation: orbit 9s linear infinite; transform-origin: 160px 122px; }
          @keyframes rise { 0% { transform: translateY(0); opacity: 0 } 15% { opacity: .85 }
                            100% { transform: translateY(-190px); opacity: 0 } }
          @keyframes beat { 0%,100% { transform: scale(1) } 50% { transform: scale(1.09) } }
          @keyframes orbit { to { transform: rotate(360deg) } }
          @media (prefers-reduced-motion: reduce) { .rise,.rise2,.rise3,.beat,.orbit { animation: none } }
        </style>
      </defs>
      <rect width="320" height="240" fill="url(#sky)"/>
      <circle cx="252" cy="52" r="26" fill="#FFF3D6" opacity=".8"/>
      <g fill="#E8899E" opacity=".55">
        <circle class="rise"  cx="72"  cy="230" r="6"/>
        <circle class="rise2" cx="150" cy="238" r="4"/>
        <circle class="rise3" cx="238" cy="234" r="7"/>
      </g>
      <g class="orbit">
        <path d="M160 74c1.6-1.6 3.3-3.5 3.3-6a6 6 0 0 0-6-6c-1.9 0-3.3.6-4.9 2.2-1.6-1.6-3-2.2-4.9-2.2a6 6 0 0 0-6 6c0 2.5 1.7 4.4 3.3 6l7.6 7.6Z"
              fill="#D96F8B" opacity=".7" transform="translate(4 0)"/>
      </g>
      <g class="beat">
        <path d="M160 186c22-21 44-46 44-79a34 34 0 0 0-34-34c-11 0-19 3-27 12-8-9-16-12-27-12a34 34 0 0 0-34 34c0 33 22 58 44 79l17 17Z"
              transform="translate(-8 -22) scale(.86) translate(26 34)" fill="#E8899E"/>
      </g>
      <path d="M0 214c40-16 78-16 118 0s84 16 122 0 60-12 80-4v30H0Z" fill="#F7B7C8" opacity=".75"/>
    </svg>`,
  };

  /* ── ambient falling hearts & petals ──────────────────────── */

  function buildAmbient() {
    const box = $('#ambient');
    box.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const size = rand(10, 26);
      const bit = document.createElement('div');
      bit.className = 'ambient__bit';
      bit.style.cssText = `left:${rand(0, 100)}%;width:${size}px;height:${size}px;
        opacity:${rand(0.15, 0.4)};animation-duration:${rand(10, 18)}s;animation-delay:${-rand(0, 6)}s;`;
      bit.dataset.slot = String(i);
      box.appendChild(bit);
    }
    paintAmbient(1);
  }

  /* even chapters rain hearts, odd ones rain petals — as in the original */
  function paintAmbient(scene) {
    const hearts = scene % 2 === 0;
    $$('.ambient__bit').forEach((bit) => {
      bit.innerHTML = hearts ? ART.heart('#E8899E') : ART.petal('#F5B8C4');
    });
  }

  /* ── confetti burst on every chapter change ───────────────── */

  const BURST_COLORS = ['#fda1b7', '#f7e086', '#ffffff'];

  function burst(count = 46) {
    const box = $('#confetti');
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const size = rand(7, 16);
      const dur = rand(2.2, 3.8);
      const delay = rand(0, 0.4);
      const color = BURST_COLORS[i % BURST_COLORS.length];
      const bit = document.createElement('div');
      bit.className = 'confetti__bit';
      bit.style.cssText = `left:${rand(0, 100)}%;width:${size}px;height:${size}px;`;
      bit.innerHTML = Math.random() > 0.5 ? ART.heart(color) : ART.petal(color);

      bit.animate(
        [
          { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
          { transform: `translateY(60dvh) rotate(${rand(0, 180)}deg)`, opacity: 1, offset: 0.6 },
          { transform: `translateY(118dvh) rotate(${rand(180, 360)}deg)`, opacity: 0 },
        ],
        { duration: dur * 1000, delay: delay * 1000, easing: 'ease-in', fill: 'forwards' }
      ).onfinish = () => bit.remove();

      frag.appendChild(bit);
    }
    box.appendChild(frag);
  }

  /* ── text binding ─────────────────────────────────────────── */

  function bindText() {
    $$('[data-field]').forEach((el) => {
      const val = C[el.dataset.field];
      if (typeof val === 'string') el.textContent = val;
    });
  }

  /* ── scene 2 · reasons ────────────────────────────────────── */

  function buildReasons() {
    const box = $('#reasons');
    box.innerHTML = '';
    (C.reasons || []).slice(0, 6).forEach((text, i) => {
      const row = document.createElement('div');
      row.className = 'reason';
      row.style.animationDelay = `${i * 0.12}s`;
      row.innerHTML = `${ART.heart('#E8899E')}<p></p>`;
      $('p', row).textContent = text;
      box.appendChild(row);
    });
  }

  /* ── scene 3 · the love jar ───────────────────────────────── */

  let jarOpen = false;

  function fillJar() {
    const box = $('#jarHearts');
    box.innerHTML = '';
    (C.jarHearts || []).slice(0, 7).forEach((text, i) => {
      const chip = document.createElement('div');
      chip.className = 'jar-heart';
      chip.style.setProperty('--tilt', `${((i * 37) % 20) - 10}deg`);
      chip.style.animationDelay = `${i * 0.15}s`;
      chip.textContent = text;
      box.appendChild(chip);
    });
  }

  function resetJar() {
    jarOpen = false;
    $('#jarHearts').innerHTML = '';
    $('#openJarBtn').classList.remove('is-hidden');
    $('#jarNextBtn').classList.add('is-hidden');
  }

  /* ── scene 4 · the song ───────────────────────────────────── */

  function youTubeId(url) {
    if (!url) return null;
    const patterns = [
      /youtube\.com\/watch\?v=([^&\s]+)/,
      /youtu\.be\/([^?&\s]+)/,
      /youtube\.com\/embed\/([^?&\s]+)/,
      /youtube\.com\/shorts\/([^?&\s]+)/,
    ];
    for (const re of patterns) {
      const m = url.match(re);
      if (m && m[1]) return m[1];
    }
    return null;
  }

  function buildPlayer() {
    const id = youTubeId(C.songUrl);
    const link = $('#songLink');
    const thumb = $('#songThumb');

    link.href = C.songUrl || '#';
    if (!C.songUrl) link.addEventListener('click', (e) => e.preventDefault());

    const fallback = () => {
      thumb.replaceWith(
        Object.assign(document.createElement('div'), {
          style:
            'width:100%;height:100%;display:grid;place-items:center;' +
            'background:linear-gradient(140deg,#7A2E42,#3a1a24)',
          innerHTML: `<div style="width:46%">${ART.heart('#E8899E')}</div>`,
        })
      );
    };

    if (id) {
      thumb.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      thumb.addEventListener('error', fallback, { once: true });
    } else {
      fallback();
    }
  }

  /* ── scene 5 · the letter ─────────────────────────────────── */

  let letterTimer = null;
  let letterOpen = false;

  function typeLetter() {
    const target = $('#letterBody');
    const text = C.letterMessage || '';
    let i = 0;
    target.textContent = '';

    const caret = document.createElement('span');
    caret.className = 'caret';
    target.appendChild(caret);

    clearInterval(letterTimer);
    letterTimer = setInterval(() => {
      if (i >= text.length) {
        clearInterval(letterTimer);
        caret.remove();
        $('#letterNextBtn').classList.remove('is-hidden');
        return;
      }
      caret.before(document.createTextNode(text[i++]));
    }, 30);
  }

  function openLetter() {
    if (letterOpen) return;
    letterOpen = true;
    $('#envelopeStage').classList.add('is-hidden');
    $('#letterRow').classList.remove('is-hidden');
    $('#bouquetArt').innerHTML = ART.bouquet();
    typeLetter();
  }

  function resetLetter() {
    clearInterval(letterTimer);
    letterOpen = false;
    $('#envelopeStage').classList.remove('is-hidden');
    $('#letterRow').classList.add('is-hidden');
    $('#letterNextBtn').classList.add('is-hidden');
    $('#letterBody').textContent = '';
  }

  /* ── scene 6 · swipeable memories ─────────────────────────── */

  /* order[last] is the card on top of the pile */
  let order = [];

  const VISIBLE_DEPTH = 4; // deeper cards are hidden behind the pile anyway

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDeck() {
    const photos = C.galleryPhotos && C.galleryPhotos.length ? C.galleryPhotos : ['', '', ''];
    order = shuffle(photos).map((url, id) => ({ id, url }));
    renderDeck();
  }

  function renderDeck() {
    const deck = $('#deck');
    deck.innerHTML = '';

    order.forEach((photo, i) => {
      const depth = order.length - 1 - i;
      if (depth > VISIBLE_DEPTH) return; // keeps the DOM light with a big pile

      // clamp the offset so a tall stack doesn't shrink itself into nothing
      const d = Math.min(depth, 3);
      const top = depth === 0;
      const card = document.createElement('div');
      card.className = 'card';
      card.style.zIndex = String(i);
      card.style.transform =
        `translateY(${d * 12}px) scale(${1 - d * 0.05}) ` +
        `rotate(${top ? 0 : i % 2 === 0 ? -4 : 4}deg)`;

      // encodeURI keeps spaces/brackets in filenames from breaking the src
      const inner = photo.url
        ? `<img src="${encodeURI(photo.url).replace(/"/g, '%22')}" alt="">`
        : `<div class="card__ph">${ART.camera()}<span>Photo Placeholder</span></div>`;
      card.innerHTML = `<div class="card__frame">${inner}</div><p class="card__cap">(swipe)</p>`;

      if (top) makeDraggable(card);
      deck.appendChild(card);
    });
  }

  function makeDraggable(card) {
    let startX = 0;
    let dx = 0;
    let dragging = false;

    card.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      card.setPointerCapture(e.pointerId);
      card.classList.add('is-dragging');
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      card.style.transform = `translateX(${dx}px) rotate(${dx * 0.06}deg)`;
    });

    const release = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('is-dragging');

      if (Math.abs(dx) > 80) {
        flingTop(Math.sign(dx));
      } else {
        card.style.transform = 'translateX(0) rotate(0deg)';
      }
      dx = 0;
    };

    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
  }

  function flingTop(dir = 1) {
    const card = $('#deck').lastElementChild;
    if (!card || order.length < 2) return;

    card.style.transition = 'transform .35s ease-in, opacity .35s ease-in';
    card.style.transform = `translateX(${dir * 320}px) rotate(${dir * 20}deg)`;
    card.style.opacity = '0';

    setTimeout(() => {
      order.unshift(order.pop()); // top card goes to the bottom of the pile
      renderDeck();
    }, 260);
  }

  /* ── scene 7 · kisses ─────────────────────────────────────── */

  function sendKiss(e) {
    const field = $('#kissField');
    const box = field.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;

    for (let i = 0; i < 6; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = rand(10, 35);
      const scale = rand(1, 2.5);
      const rot = rand(0, 360);
      const dur = rand(1, 1.5) * 1000;

      const mark = document.createElement('div');
      mark.className = 'kiss-mark';
      mark.style.cssText = `left:${x}%;top:${y}%;`;
      mark.innerHTML = ART.lips();

      mark.animate(
        [
          { transform: `translate(0,0) rotate(${rot}deg) scale(${scale * 0.3})`, opacity: 1 },
          { opacity: 1, offset: 0.6 },
          {
            transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) ` +
              `rotate(${rot + (Math.random() > 0.5 ? 15 : -15)}deg) scale(${scale})`,
            opacity: 0,
          },
        ],
        { duration: dur, easing: 'ease-out', fill: 'forwards' }
      ).onfinish = () => mark.remove();

      field.appendChild(mark);
    }
  }

  /* ── background music ─────────────────────────────────────── */

  const bgm = $('#bgm');
  const TARGET_VOL = 0.5;
  let musicOn = false;
  let musicDead = false;
  let fadeTimer = null;

  function setMusicLabel(on) {
    musicOn = on;
    $('#musicBtn').setAttribute('aria-pressed', String(on));
    $('#musicLabel').textContent = on ? 'MUSIC ON' : 'MUSIC OFF';
  }

  /* ease the volume rather than slamming it on/off */
  function fadeTo(target, done) {
    clearInterval(fadeTimer);
    const step = (target - bgm.volume) / 22;
    if (step === 0) return done && done();

    fadeTimer = setInterval(() => {
      const next = bgm.volume + step;
      const arrived = step > 0 ? next >= target : next <= target;
      bgm.volume = Math.min(1, Math.max(0, arrived ? target : next));
      if (arrived) {
        clearInterval(fadeTimer);
        if (done) done();
      }
    }, 55);
  }

  function startMusic() {
    if (musicDead) return Promise.reject(new Error('no track'));
    bgm.volume = 0;
    return bgm.play().then(() => {
      setMusicLabel(true);
      fadeTo(TARGET_VOL);
    });
  }

  function stopMusic() {
    setMusicLabel(false);
    fadeTo(0, () => bgm.pause());
  }

  function markNoTrack() {
    musicDead = true;
    setMusicLabel(false); // resets the label, so say our piece afterwards
    $('#musicBtn').classList.add('is-muted');
    $('#musicLabel').textContent = 'NO TRACK';
  }

  function initMusic() {
    if (!C.musicFile) return markNoTrack();

    bgm.src = C.musicFile;
    bgm.volume = 0;
    bgm.addEventListener('error', markNoTrack);
    bgm.load();

    // autoplay is blocked until the first gesture — try anyway, then wait for one
    startMusic().catch(() => {
      const onFirstGesture = () => {
        startMusic()
          .then(() => window.removeEventListener('pointerdown', onFirstGesture))
          .catch(() => {});
      };
      window.addEventListener('pointerdown', onFirstGesture);
    });
  }

  $('#musicBtn').addEventListener('click', () => {
    if (musicDead) return;
    if (musicOn) stopMusic();
    else startMusic().catch(() => setMusicLabel(false));
  });

  /* ── navigation ───────────────────────────────────────────── */

  let current = 1;

  function buildDots() {
    const box = $('#dots');
    box.innerHTML = '';
    for (let i = 1; i <= TOTAL; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === 1 ? ' is-on' : '');
      box.appendChild(dot);
    }
  }

  function go(to, dir = 1) {
    if (to < 1 || to > TOTAL || to === current) return;

    const from = $(`.scene[data-scene="${current}"]`);
    const next = $(`.scene[data-scene="${to}"]`);

    from.classList.remove('is-active', 'is-entering', 'is-entering-back');
    next.classList.remove('is-entering', 'is-entering-back');
    void next.offsetWidth; // restart the animation
    next.classList.add('is-active', dir > 0 ? 'is-entering' : 'is-entering-back');

    current = to;
    document.body.dataset.scene = String(to);
    paintAmbient(to);
    burst();
    $$('.dot').forEach((d, i) => d.classList.toggle('is-on', i === to - 1));

    onEnter(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* per-chapter setup that has to run fresh each visit */
  function onEnter(scene) {
    if (scene !== 3) resetJar();
    if (scene !== 5) resetLetter();
    if (scene === 6) renderDeck();
  }

  /* ── wiring ───────────────────────────────────────────────── */

  function init() {
    bindText();
    buildAmbient();
    buildDots();
    buildReasons();
    buildPlayer();
    buildDeck();

    $('#awardFlower').innerHTML = ART.flower();
    $('#jarArt').innerHTML = ART.jar();
    $('#kissHeart').innerHTML = ART.heart('#E8899E');
    $('#closingHeart').innerHTML = ART.heart('#E8899E');
    $('#closingArt').innerHTML = ART.closing();

    $(`.scene[data-scene="1"]`).classList.add('is-active');

    $$('[data-next]').forEach((btn) => btn.addEventListener('click', () => go(current + 1, 1)));

    $('#openJarBtn').addEventListener('click', () => {
      if (jarOpen) return;
      jarOpen = true;
      fillJar();
      $('#openJarBtn').classList.add('is-hidden');
      $('#jarNextBtn').classList.remove('is-hidden');
    });

    $('#envelopeBtn').addEventListener('click', openLetter);
    $('#nextPhotoBtn').addEventListener('click', () => flingTop(1));
    $('#kissField').addEventListener('click', sendKiss);

    $('#replayBtn').addEventListener('click', () => {
      resetJar();
      resetLetter();
      buildDeck();
      go(1, -1);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(current + 1, 1);
      if (e.key === 'ArrowLeft') go(current - 1, -1);
    });

    initMusic();
  }

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', init)
    : init();
})();
