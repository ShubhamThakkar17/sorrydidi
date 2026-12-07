import './style.css';
import { gsap } from 'gsap';
import raw from '../content.json';
import { chhotu, didi, hugScene, padlock, doodles } from './characters.js';
import { typewriter } from './typewriter.js';
import { burst, celebrate, floatHearts, poof } from './fx.js';

/* ------------------------------------------------------------------ setup */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) gsap.globalTimeline.timeScale(6); // keep the flow, tone down motion
document.documentElement.classList.toggle('reduced', reduced);

const NAME = raw.sisterName || 'Didi';
const fillName = (v) =>
  typeof v === 'string'
    ? v.replaceAll('{sisterName}', NAME)
    : Array.isArray(v)
      ? v.map(fillName)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fillName(x)]))
        : v;
const C = fillName(raw);
const UI = {
  openTitle: `${NAME}, ek minute? 🥺`,
  openHint: '(tap karo)',
  next: 'Aage 👉',
  skip: 'skip ⏩',
  question: `${NAME}, mera sorry padhogi?`,
  readBtn: '💌 Read Apology',
  noBtn: 'No 😤',
  unlockBtn: 'Kholo 🔓',
  openLetterBtn: 'Letter kholo 💌',
  afterLetterBtn: 'Aage 🥺',
  finalQuestion: 'Toh… maaf kiya? 🥺',
  yesBtn: 'Haan, maaf kiya 🤗',
  angryBtn: 'Abhi bhi gussa hu 😤',
  whatsappBtn: 'WhatsApp pe bata do 💬',
  ...(C.ui || {}),
};

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (sel, root = document) => root.querySelector(sel);
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 400) : ms));
const TYPE = { speed: reduced ? 22 : 45 };

/** Put a character SVG into an actor slot, with a tiny pop. */
function setActor(el, svg) {
  el.innerHTML = svg;
  const s = el.querySelector('svg');
  if (!s) return;
  if (reduced) s.pauseAnimations?.();
  else gsap.fromTo(s, { scale: 0.9, y: 6 }, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(3)', transformOrigin: '50% 100%' });
}

/** Speech bubble. */
function say(bubble, text) {
  if (!text) {
    gsap.to(bubble, { autoAlpha: 0, scale: 0.8, duration: 0.2 });
    return;
  }
  bubble.textContent = text;
  // centred above the stage; xPercent/yPercent so GSAP keeps the offset while animating
  gsap.fromTo(
    bubble,
    { autoAlpha: 0, scale: 0.6, x: 0, y: 8, xPercent: -50, yPercent: -100 },
    { autoAlpha: 1, scale: 1, x: 0, y: 0, xPercent: -50, yPercent: -100, duration: 0.45, ease: 'back.out(2.5)' },
  );
}

function reveal(el) {
  el.classList.remove('hidden');
  gsap.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(2)' });
}

/* ------------------------------------------------------------------ markup */

const app = $('#app');
const layer = $('#layer');
const doodleSet = ['heart', 'star', 'chai', 'sorry', 'sparkle', 'heart', 'chai', 'star'];

app.innerHTML = `
<section class="screen s0 active" aria-label="Open">
  <button class="open-btn" type="button">
    <div class="envelope">
      <div class="env-back"></div>
      <div class="env-peek"></div>
      <div class="env-front"></div>
      <div class="env-flap"></div>
      <div class="seal"><span class="half l"></span><span class="half r"></span></div>
    </div>
    <h1 class="title">${esc(UI.openTitle)}</h1>
    <p class="hint">${esc(UI.openHint)}</p>
  </button>
</section>

<section class="screen s1" aria-label="Message">
  <div class="stage"><div class="actor ch"></div><div class="actor di"></div></div>
  <div class="card verse-card" role="button" tabindex="0" aria-label="Skip typing">
    <p class="hand typed verse"></p>
    <span class="skip">${esc(UI.skip)}</span>
  </div>
  <button class="btn primary next hidden" type="button">${esc(UI.next)}</button>
</section>

<section class="screen s2" aria-label="Question">
  <h2 class="q">${esc(UI.question)}</h2>
  <div class="stage"><div class="bubble"></div><div class="actor ch"></div><div class="actor di"></div></div>
  <div class="choices">
    <button class="btn primary pulse read" type="button">${esc(UI.readBtn)}</button>
    <span class="no-slot"><button class="btn ghost no" type="button">${esc(UI.noBtn)}</button></span>
  </div>
</section>

<section class="screen s3" aria-label="Passcode">
  <div class="card lock-card">
    <div class="lock">${padlock()}</div>
    <h2>${esc(C.lock.title)}</h2>
    <p class="lock-hint">${esc(C.lock.hint)}</p>
    <p class="extra hidden">${esc(C.lock.extraHint)}</p>
    <form class="code-form" autocomplete="off" novalidate>
      <label class="boxes">
        <span class="box"></span><span class="box"></span>
        <input class="code" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="Passcode" />
      </label>
      <button class="btn primary" type="submit">${esc(UI.unlockBtn)}</button>
    </form>
  </div>
  <div class="stage small"><div class="bubble"></div><div class="actor ch"></div></div>
</section>

<section class="screen s4" aria-label="Unlocked">
  <div class="flip" aria-hidden="true"><div class="flip-inner"><div class="face front">21</div><div class="face back">12</div></div></div>
  <div class="card text-card" role="button" tabindex="0"><p class="hand typed unlock"></p></div>
  <div class="stage small"><div class="actor ch"></div></div>
  <button class="btn primary next hidden" type="button">${esc(UI.openLetterBtn)}</button>
</section>

<section class="screen s5" aria-label="Letter">
  <div class="letter-layout">
    <div class="stage side"><div class="actor ch"></div></div>
    <div class="letter-wrap">
      <div class="env-open">
        <div class="envelope small">
          <div class="env-back"></div>
          <div class="env-peek"></div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
        </div>
      </div>
      <article class="paper hidden" role="button" tabindex="0">
        ${doodleSet.map((d, i) => `<span class="doodle d${i}" aria-hidden="true">${doodles[d]}</span>`).join('')}
        <p class="hand typed letter"></p>
      </article>
    </div>
  </div>
  <button class="btn primary next hidden" type="button">${esc(UI.afterLetterBtn)}</button>
</section>

<section class="screen s6" aria-label="Final">
  <h2 class="q">${esc(UI.finalQuestion)}</h2>
  <div class="stage"><div class="bubble"></div><div class="actor ch"></div><div class="actor di"></div><div class="actor hug hidden"></div></div>
  <div class="choices final">
    <button class="btn primary yes" type="button">${esc(UI.yesBtn)}</button>
    <button class="btn ghost angry" type="button">${esc(UI.angryBtn)}</button>
  </div>
  <div class="forgiven hidden">
    <div class="card text-card"><p class="hand typed forgiven-text"></p></div>
    <a class="btn whatsapp hidden" target="_blank" rel="noopener">${esc(UI.whatsappBtn)}</a>
  </div>
</section>`;

const screens = [...app.querySelectorAll('.screen')];

/* ------------------------------------------------------------------ chrome */

// floating background hearts / sparkles (subtle)
{
  const bg = $('#bg');
  const glyphs = ['♥', '✦', '♥', '✧', '♥', '·'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.textContent = glyphs[i % glyphs.length];
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;font-size:${10 + Math.random() * 16}px;animation-duration:${14 + Math.random() * 14}s;animation-delay:${-Math.random() * 20}s`;
    bg.appendChild(s);
  }
}

// progress dots
const dots = $('#dots');
dots.innerHTML = screens.map(() => '<i></i>').join('');
function updateDots(i) {
  [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
  dots.classList.toggle('hide', i === 0);
}
updateDots(0);

// music (optional file at public/assets/music.mp3)
/* global __HAS_MUSIC__ */
const music = __HAS_MUSIC__ ? new Audio('/assets/music.mp3') : null;
const muteBtn = $('#mute');
if (music) {
  music.loop = true;
  music.volume = 0.35;
  music.preload = 'auto';
  muteBtn.addEventListener('click', () => {
    music.muted = !music.muted;
    muteBtn.textContent = music.muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', music.muted ? 'Music chalu karo' : 'Music band karo');
    if (!music.muted && music.paused) music.play().catch(() => {});
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) music.pause();
    else if (!music.muted && music.dataset.started) music.play().catch(() => {});
  });
}
function startMusic() {
  if (!music) return;
  music
    .play()
    .then(() => {
      music.dataset.started = '1';
      muteBtn.hidden = false;
    })
    .catch(() => {});
}

/* ------------------------------------------------------------------ navigation */

let current = 0;
const enter = {};
const leave = {};

function go(i) {
  if (i === current) return;
  const from = screens[current];
  const to = screens[i];
  leave[current]?.();
  const prev = current;
  current = i;
  gsap.to(from, {
    autoAlpha: 0,
    x: -30,
    duration: 0.3,
    ease: 'power2.in',
    onComplete() {
      from.classList.remove('active');
      gsap.set(from, { clearProps: 'all' });
      to.classList.add('active');
      window.scrollTo(0, 0);
      updateDots(i);
      gsap.fromTo(to, { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' });
      enter[i]?.(prev);
    },
  });
}

/* ------------------------------------------------------------------ screen 0: envelope */
{
  const s = screens[0];
  const btn = $('.open-btn', s);
  let opened = false;
  btn.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    startMusic();
    s.classList.add('opening');
    const tl = gsap.timeline({ onComplete: () => go(1) });
    tl.to($('.seal .l', s), { x: -26, y: 30, rotation: -40, autoAlpha: 0, duration: 0.5, ease: 'power2.in' })
      .to($('.seal .r', s), { x: 26, y: 30, rotation: 40, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '<')
      .to($('.env-flap', s), { rotationX: 180, duration: 0.5, ease: 'power2.inOut' }, '-=0.15')
      .set($('.env-flap', s), { zIndex: 0 })
      .to($('.env-peek', s), { y: -46, duration: 0.45, ease: 'back.out(2)' })
      .to({}, { duration: 0.35 });
  });
}

/* ------------------------------------------------------------------ screen 1: verse */
{
  const s = screens[1];
  const card = $('.verse-card', s);
  const next = $('.next', s);
  let tw;
  enter[1] = () => {
    setActor($('.ch', s), chhotu('crying'));
    setActor($('.di', s), didi('angry'));
    tw = typewriter($('.verse', s), C.verse, TYPE);
    tw.promise.then(() => {
      $('.skip', s).classList.add('hidden');
      reveal(next);
    });
  };
  const skip = () => tw && !tw.done && tw.skip();
  card.addEventListener('click', skip);
  card.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), skip()));
  next.addEventListener('click', () => go(2));
}

/* ------------------------------------------------------------------ screen 2: runaway No */
{
  const s = screens[2];
  const bubble = $('.bubble', s);
  const ch = $('.ch', s);
  const read = $('.read', s);
  const noBtn = $('.no', s);
  const slot = $('.no-slot', s);
  const heading = $('.q', s);
  // pose for each dodge, matched to the line that appears with it
  const POSES = ['puppy', 'namaste', 'kaan', 'crying', 'chasing', 'uthak', 'puppy'];
  const MAX_DODGES = Math.min(7, Math.max(1, C.noLines.length - 1));
  let dodges = 0;
  let gone = false;
  let last = 0;

  enter[2] = () => {
    setActor(ch, chhotu('namaste'));
    setActor($('.di', s), didi('angry'));
  };
  leave[2] = () => {
    if (noBtn.parentElement === layer) noBtn.remove();
  };

  const rects = () =>
    [heading, read].map((el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - 14, t: r.top - 14, r: r.right + 14, b: r.bottom + 14 };
    });

  function moveNo() {
    const before = noBtn.getBoundingClientRect();
    if (noBtn.parentElement !== layer) {
      slot.style.width = `${before.width}px`;
      slot.style.height = `${before.height}px`;
      layer.appendChild(noBtn);
      noBtn.classList.add('running');
      gsap.set(noBtn, { left: before.left, top: before.top });
    }
    const scale = Math.max(0.42, 1 - dodges * 0.085);
    const ow = noBtn.offsetWidth;
    const oh = noBtn.offsetHeight;
    const w = ow * scale;
    const h = oh * scale;
    const cx0 = before.left + before.width / 2;
    const cy0 = before.top + before.height / 2;
    const block = rects();
    const minX = 10;
    const maxX = innerWidth - w - 10;
    const minY = 64;
    const maxY = innerHeight - h - 48;
    let best = null;
    for (let k = 0; k < 80; k++) {
      const x = minX + Math.random() * Math.max(0, maxX - minX);
      const y = minY + Math.random() * Math.max(0, maxY - minY);
      const hit = block.some((b) => x < b.r && x + w > b.l && y < b.b && y + h > b.t);
      if (hit) continue;
      const d = Math.hypot(x + w / 2 - cx0, y + h / 2 - cy0);
      if (!best || d > best.d) best = { x, y, d };
      if (d > Math.min(170, innerWidth / 2.6)) break;
    }
    if (!best) best = { x: minX, y: maxY, d: 0 };
    // left/top are for the unscaled box; scale is around the centre
    gsap.to(noBtn, {
      left: best.x - (ow - w) / 2,
      top: best.y - (oh - h) / 2,
      scale,
      rotation: (Math.random() - 0.5) * 24,
      duration: 0.7,
      ease: 'elastic.out(1, 0.55)',
    });
    return best.x + w / 2;
  }

  function vanish() {
    gone = true;
    const r = noBtn.getBoundingClientRect();
    poof(r.left + r.width / 2, r.top + r.height / 2);
    gsap.to(noBtn, { scale: 0, autoAlpha: 0, duration: 0.3, ease: 'back.in(2)', onComplete: () => noBtn.remove() });
    say(bubble, C.noLines[C.noLines.length - 1]);
    setActor(ch, chhotu('puppy'));
    read.classList.add('big');
  }

  function onNo(e) {
    e.preventDefault();
    e.stopPropagation();
    if (gone) return;
    const now = performance.now();
    if (now - last < 380) return; // one tap fires pointerenter + pointerdown + touchstart
    last = now;
    if (dodges >= MAX_DODGES) return vanish();
    dodges++;
    const targetX = moveNo();
    const pose = POSES[(dodges - 1) % POSES.length];
    const chBox = ch.getBoundingClientRect();
    setActor(ch, chhotu(pose, { flip: pose === 'chasing' && targetX < chBox.left + chBox.width / 2 }));
    say(bubble, C.noLines[dodges - 1]);
  }
  ['pointerenter', 'pointerdown', 'touchstart', 'click'].forEach((t) => noBtn.addEventListener(t, onNo, { passive: false }));
  noBtn.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && onNo(e));

  addEventListener('resize', () => {
    if (noBtn.parentElement !== layer || gone) return;
    const r = noBtn.getBoundingClientRect();
    if (r.right > innerWidth || r.bottom > innerHeight) moveNo();
  });

  read.addEventListener('click', () => go(3));
}

/* ------------------------------------------------------------------ screen 3: passcode */
{
  const s = screens[3];
  const form = $('.code-form', s);
  const input = $('.code', s);
  const boxes = $('.boxes', s);
  const bubble = $('.bubble', s);
  const ch = $('.ch', s);
  const lock = $('.lock', s);
  const extra = $('.extra', s);
  const answer = String(C.lock.answer);
  const reactions = ['kaan', 'crying', 'puppy', 'namaste'];
  let wrong = 0;
  let generic = 0;
  let solved = false;

  function render() {
    const v = input.value.replace(/\D/g, '').slice(0, 4);
    if (input.value !== v) input.value = v;
    const n = Math.max(2, v.length);
    let spans = [...boxes.querySelectorAll('.box')];
    while (spans.length < n) {
      const b = document.createElement('span');
      b.className = 'box extra-box';
      boxes.insertBefore(b, input);
      spans.push(b);
    }
    while (spans.length > n) spans.pop().remove();
    spans.forEach((b, i) => {
      b.textContent = v[i] || '';
      b.classList.toggle('filled', !!v[i]);
      b.classList.toggle('active', document.activeElement === input && i === Math.min(v.length, n - 1) && !v[i]);
    });
    return v;
  }

  enter[3] = () => {
    setActor(ch, chhotu('namaste'));
    render();
    if (!matchMedia('(pointer: coarse)').matches) setTimeout(() => input.focus(), 500);
  };

  input.addEventListener('input', () => {
    const v = render();
    if (v === answer) submit(); // correct answer unlocks straight away
  });
  input.addEventListener('focus', render);
  input.addEventListener('blur', render);

  function submit() {
    if (solved) return;
    const v = render();
    if (!v) {
      gsap.fromTo(boxes, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' });
      input.focus();
      return;
    }
    if (v === answer) {
      solved = true;
      input.blur();
      lock.classList.add('open');
      boxes.classList.add('ok');
      say(bubble, '🥹🙏');
      setActor(ch, chhotu('puppy'));
      burst(lock);
      setTimeout(() => go(4), reduced ? 900 : 1600);
      return;
    }
    wrong++;
    const msg =
      v === '4008'
        ? C.lock.wrong4008
        : v === '12'
          ? C.lock.wrong12
          : C.lock.wrongGeneric[generic++ % C.lock.wrongGeneric.length];
    boxes.classList.add('bad');
    gsap.fromTo(
      form,
      { x: 0 },
      { keyframes: { x: [-12, 12, -9, 9, -5, 5, 0] }, duration: 0.5, ease: 'none', onComplete: () => boxes.classList.remove('bad') },
    );
    say(bubble, msg);
    setActor(ch, chhotu(reactions[(wrong - 1) % reactions.length]));
    if (wrong >= 3 && extra.classList.contains('hidden')) reveal(extra);
    setTimeout(() => {
      input.value = '';
      render();
    }, 650);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submit();
  });
}

/* ------------------------------------------------------------------ screen 4: 21 -> 12 */
{
  const s = screens[4];
  const next = $('.next', s);
  let tw;
  enter[4] = async () => {
    setActor($('.ch', s), chhotu('namaste'));
    await wait(700);
    $('.flip', s).classList.add('flipped');
    await wait(900);
    tw = typewriter($('.unlock', s), C.unlock, TYPE);
    await tw.promise;
    reveal(next);
  };
  $('.text-card', s).addEventListener('click', () => tw && !tw.done && tw.skip());
  next.addEventListener('click', () => go(5));
}

/* ------------------------------------------------------------------ screen 5: letter */
{
  const s = screens[5];
  const paper = $('.paper', s);
  const envOpen = $('.env-open', s);
  const next = $('.next', s);
  let tw;

  // keep the line being typed in view on small screens
  const follow = (caret) => {
    const r = caret.getBoundingClientRect();
    const limit = innerHeight - 90;
    if (r.bottom > limit && r.bottom < innerHeight + 80) window.scrollBy(0, r.bottom - limit);
  };

  enter[5] = async () => {
    setActor($('.ch', s), chhotu('uthak'));
    await wait(400);
    const tl = gsap.timeline();
    tl.to($('.env-flap', envOpen), { rotationX: 180, duration: 0.5, ease: 'power2.inOut' })
      .set($('.env-flap', envOpen), { zIndex: 0 })
      .to($('.env-peek', envOpen), { y: -60, duration: 0.5, ease: 'back.out(1.6)' })
      .to(envOpen, { y: 40, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '+=0.15');
    await tl.then();
    envOpen.remove();
    paper.classList.remove('hidden');
    gsap.fromTo(paper, { y: 120, autoAlpha: 0, rotation: -2 }, { y: 0, autoAlpha: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.4)' });
    await wait(500);
    tw = typewriter($('.letter', s), C.letter, { ...TYPE, onTick: follow });
    await tw.promise;
    setActor($('.ch', s), chhotu('puppy'));
    reveal(next);
  };
  const skip = () => tw && !tw.done && tw.skip();
  paper.addEventListener('click', skip);
  paper.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), skip()));
  next.addEventListener('click', () => go(6));
}

/* ------------------------------------------------------------------ screen 6: final ask */
{
  const s = screens[6];
  const bubble = $('.bubble', s);
  const ch = $('.ch', s);
  const di = $('.di', s);
  const hug = $('.hug', s);
  const choices = $('.choices', s);
  const q = $('.q', s);
  const forgiven = $('.forgiven', s);
  const wa = $('.whatsapp', s);
  let angry = 0;
  let busy = false;

  const digits = String(C.whatsappNumber || '').replace(/\D/g, '');
  const validNumber = digits.length >= 8 && !/x/i.test(String(C.whatsappNumber));
  wa.href = `https://wa.me/${validNumber ? digits : ''}?text=${encodeURIComponent(C.whatsappPrefill || '')}`;

  enter[6] = () => {
    setActor(ch, chhotu('puppy'));
    setActor(di, didi('softening'));
  };

  $('.angry', s).addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    gsap.to([choices, q], { autoAlpha: 0, duration: 0.25 });
    setActor(ch, chhotu('sulk'));
    say(bubble, C.stillAngryLines[angry++ % C.stillAngryLines.length]);
    await wait(2500);
    say(bubble, '');
    setActor(ch, chhotu('puppy'));
    gsap.to([choices, q], { autoAlpha: 1, duration: 0.35 });
    busy = false;
  });

  $('.yes', s).addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    say(bubble, '');
    gsap.to([choices, q], { autoAlpha: 0, duration: 0.25 });
    // Chhotu runs over to Didi...
    setActor(ch, chhotu('chasing'));
    setActor(di, didi('happy'));
    const dx = di.getBoundingClientRect().left - ch.getBoundingClientRect().left;
    await gsap.to(ch, { x: dx * 0.6, duration: reduced ? 0.2 : 0.9, ease: 'power1.in' }).then();
    // ...and finally stands up to his full height for the hug.
    ch.classList.add('hidden');
    di.classList.add('hidden');
    choices.remove();
    hug.classList.remove('hidden');
    setActor(hug, hugScene());
    gsap.fromTo(hug, { scale: 0.85 }, { scale: 1, duration: 0.6, ease: 'back.out(2.5)' });
    celebrate();
    floatHearts(hug, 12);
    await wait(700);
    forgiven.classList.remove('hidden');
    gsap.fromTo(forgiven, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 });
    const tw = typewriter($('.forgiven-text', s), C.forgiven, TYPE);
    $('.text-card', forgiven).addEventListener('click', () => !tw.done && tw.skip());
    await tw.promise;
    reveal(wa);
  });
}
