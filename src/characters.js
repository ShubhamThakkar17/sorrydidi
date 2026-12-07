// Original chibi characters, drawn as inline SVG strings.
// Chhotu (younger brother) and Didi (elder sister). Every pose is built from
// shared parts so the two always stay on the same scale: both live in a
// 240 x 300 viewBox with the ground at y = 292. Standing straight, Chhotu's
// head is a little higher than Didi's (he's the tall one) — but in every
// apology pose he kneels / sits / hunches so his eyes stay below hers.
// Idle loops use SMIL (<animate>/<animateTransform>) so pivots are exact;
// call svg.pauseAnimations() for reduced motion.

const INK = '#4A3B3B';
const SKIN = '#C98B5E';
const SKIN_D = '#A86E45';
const BLUSH = '#FF8FA3';
const HAIR = '#33241F';
const HAIR_HI = '#5B4239';
const CH_SHIRT = '#A8E0C8';
const CH_SHORTS = '#9EB8F0';
const DI_HOOD = '#FFB3C6';
const DI_HOOD_D = '#F59AB2';
const DI_JOG = '#C3B1F2';
const SHOE = '#FFFFFF';
const MOUTH = '#8A3B42';
const TONGUE = '#FF8C9A';
const TEAR = '#8FD3FF';
const CLOUD = '#D9D4E8';

const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const S3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

const loop = (dur, extra = '') => `dur="${dur}" repeatCount="indefinite" ${extra}`;
const ease = (n) =>
  `calcMode="spline" keyTimes="${Array.from({ length: n }, (_, i) => (i / (n - 1)).toFixed(3)).join(';')}" keySplines="${Array(n - 1).fill('.45 0 .55 1').join(';')}"`;

/** Outlined limb: a fat ink stroke with a coloured stroke on top. Optional d-morph. */
function limb(d, color, w = 16, morph) {
  const anim = morph
    ? `<animate attributeName="d" values="${morph.values}" ${loop(morph.dur, morph.extra || ease(morph.values.split(';').length))}/>`
    : '';
  return (
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round">${anim}</path>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${anim}</path>`
  );
}

const heartPath = 'M 0 7 C -13 -2 -11 -13 0 -6 C 11 -13 13 -2 0 7 Z';

function eyeOpen(x, y = 12, s = 1) {
  return (
    `<ellipse cx="${x}" cy="${y}" rx="${11 * s}" ry="${13 * s}" fill="${INK}"/>` +
    `<circle cx="${x + 4 * s}" cy="${y - 5 * s}" r="${4.3 * s}" fill="#fff"/>` +
    `<circle cx="${x - 4 * s}" cy="${y + 5 * s}" r="${2 * s}" fill="#fff"/>`
  );
}

function blush(x = 38, y = 28, o = 0.75) {
  return `<ellipse cx="${-x}" cy="${y}" rx="10" ry="6" fill="${BLUSH}" opacity="${o}"/><ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="${BLUSH}" opacity="${o}"/>`;
}

function tearDrop(x, y, delay, dx = 0) {
  return `<g opacity="0"><path d="M 0 -7 Q 6 2 0 6 Q -6 2 0 -7 Z" fill="${TEAR}" stroke="${INK}" stroke-width="2"/>
    <animateTransform attributeName="transform" type="translate" values="${x} ${y}; ${x + dx} ${y + 48}" ${loop('1.1s', `begin="${delay}s"`)}/>
    <animate attributeName="opacity" values="1;1;0" keyTimes="0;.6;1" ${loop('1.1s', `begin="${delay}s"`)}/></g>`;
}

function sweat(x = 52, y = -20) {
  return `<path d="M ${x} ${y - 12} Q ${x + 8} ${y} ${x + 2} ${y + 6} Q ${x - 6} ${y + 2} ${x} ${y - 12} Z" fill="${TEAR}" ${S3}>
    <animateTransform attributeName="transform" type="translate" values="0 0;0 4;0 0" ${loop('1.2s')}/></path>`;
}

/* ----------------------------- CHHOTU ----------------------------------- */

function chMouth(kind) {
  switch (kind) {
    case 'frown':
      return `<path d="M -8 36 Q 0 30 8 36" fill="none" ${S}/>`;
    case 'wavy':
      return `<path d="M -10 36 Q -5 31 0 35 Q 5 31 10 36" fill="none" ${S}/>`;
    case 'wail':
      return `<g transform="translate(0 37)"><g>
        <path d="M -12 -6 Q 0 -12 12 -6 Q 13 10 0 10 Q -13 10 -12 -6 Z" fill="${MOUTH}" ${S}/>
        <path d="M -7 6 Q 0 0 7 6 Q 0 10 -7 6 Z" fill="${TONGUE}"/>
        <animateTransform attributeName="transform" type="scale" values="1 1;1.1 .8;.95 1.05;1 1" ${loop('.55s')}/></g></g>`;
    case 'smile':
      return `<path d="M -15 28 Q 0 48 15 28 Z" fill="${MOUTH}" ${S}/><path d="M -7 38 Q 0 34 7 38 Q 0 42 -7 38 Z" fill="${TONGUE}"/>`;
    case 'teeth':
      return `<rect x="-11" y="29" width="22" height="11" rx="4" fill="#fff" ${S3}/><path d="M -10 34.5 H 10" stroke="${INK}" stroke-width="2"/>`;
    case 'o':
      return `<ellipse cx="0" cy="36" rx="5.5" ry="6.5" fill="${MOUTH}" ${S3}/>`;
    default:
      return '';
  }
}

const worriedBrows = `<path d="M -36 -4 L -14 -11 M 36 -4 L 14 -11" fill="none" ${S}/>`;

function chFace(expr) {
  switch (expr) {
    case 'cry':
      return (
        `<path d="M -33 4 L -17 11 L -33 18 M 33 4 L 17 11 L 33 18" fill="none" ${S}/>` +
        `<path d="M -26 18 Q -30 36 -26 52 M 26 18 Q 30 36 26 52" fill="none" stroke="${TEAR}" stroke-width="7" stroke-linecap="round" opacity=".9"/>` +
        worriedBrows +
        blush(40, 30, 0.9) +
        chMouth('wail') +
        tearDrop(-28, 50, 0, -4) +
        tearDrop(28, 50, 0.55, 4) +
        tearDrop(-28, 50, 0.3, -8)
      );
    case 'puppy':
      return (
        eyeOpen(-23, 12, 1.4) +
        eyeOpen(23, 12, 1.4) +
        `<g fill="#fff"><circle cx="-14" cy="20" r="2.4"/><circle cx="32" cy="20" r="2.4"/>
          <animate attributeName="opacity" values="1;.2;1" ${loop('1.6s')}/></g>` +
        `<path d="M -37 26 Q -23 32 -9 26 M 9 26 Q 23 32 37 26" fill="none" stroke="${TEAR}" stroke-width="3.5" stroke-linecap="round"/>` +
        worriedBrows +
        blush(42, 32) +
        chMouth('wavy')
      );
    case 'happy':
      return (
        `<path d="M -33 14 Q -23 0 -13 14 M 13 14 Q 23 0 33 14" fill="none" ${S}/>` + blush(40, 26, 0.9) + chMouth('smile')
      );
    case 'strain':
      return (
        `<path d="M -33 4 L -17 11 L -33 18 M 33 4 L 17 11 L 33 18" fill="none" ${S}/>` +
        worriedBrows +
        blush(40, 28) +
        chMouth('teeth') +
        sweat(50, -18)
      );
    case 'determined':
      return eyeOpen(-22, 12, 1.1) + eyeOpen(22, 12, 1.1) + worriedBrows + blush() + chMouth('o') + sweat(52, -22);
    case 'beg':
    default:
      return eyeOpen(-22) + eyeOpen(22) + worriedBrows + blush() + chMouth('frown');
  }
}

/** Chhotu's head, centred at (0,0). Round, chubby face, messy short hair. */
function chHead(expr) {
  return `
  <g fill="${SKIN}" ${S}><circle cx="-57" cy="8" r="12"/><circle cx="57" cy="8" r="12"/></g>
  <path d="M -60 3 q 5 5 0 10 M 60 3 q -5 5 0 10" fill="none" stroke="${SKIN_D}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="0" cy="0" rx="58" ry="53" fill="${SKIN}" ${S}/>
  <path d="M -8 -58 Q -8 -78 8 -82 Q 0 -70 6 -60 Z M 8 -60 Q 18 -74 30 -70 Q 20 -66 20 -57 Z" fill="${HAIR}" ${S}/>
  <path d="M -59 8 C -68 -42 -30 -65 0 -62 C 32 -65 68 -42 59 8 L 52 -12 L 43 -3 L 34 -20 L 23 -7 L 12 -24 L 0 -10 L -12 -24 L -23 -7 L -33 -20 L -43 -4 L -51 -14 Z" fill="${HAIR}" ${S}/>
  <path d="M -34 -44 Q -22 -54 -8 -54" fill="none" stroke="${HAIR_HI}" stroke-width="4" stroke-linecap="round"/>
  ${chFace(expr)}`;
}

/** Torso + shorts, in hip-local coords (hip centre = 0,0). */
const chTorso = `
  <path d="M -36 -82 C -52 -64 -57 -24 -44 2 L 44 2 C 57 -24 52 -64 36 -82 Q 0 -90 -36 -82 Z" fill="${CH_SHIRT}" ${S}/>
  <path d="M -14 -84 Q 0 -75 14 -84" fill="none" ${S3}/>
  <path d="M -30 -10 Q 0 -2 30 -10" fill="none" stroke="#8CCBB0" stroke-width="3" stroke-linecap="round"/>
  <path d="M -44 -4 L 44 -4 L 48 24 L 6 24 L 0 12 L -6 24 L -48 24 Z" fill="${CH_SHORTS}" ${S}/>`;

const chSleeves = `<g fill="${CH_SHIRT}" ${S}><circle cx="-42" cy="-70" r="15"/><circle cx="42" cy="-70" r="15"/></g>`;

const kneelLegs = limb('M -22 14 L -24 32', SKIN, 18) + limb('M 22 14 L 24 32', SKIN, 18);

function headAt(expr, rot = 0, rotAnim) {
  const a = rotAnim
    ? `<animateTransform attributeName="transform" type="rotate" values="${rotAnim}" ${loop('1.8s', ease(rotAnim.split(';').length))}/>`
    : '';
  return `<g transform="translate(0 -134)"><g transform="rotate(${rot} 0 45)">${a}${chHead(expr)}</g></g>`;
}

const CH_POSES = {
  crying() {
    return `<g transform="translate(120 262)">
      ${limb('M -22 14 Q -40 22 -52 20', SKIN, 18)}${limb('M 22 14 Q 40 22 52 20', SKIN, 18)}
      <g fill="${SHOE}" ${S}><ellipse cx="-60" cy="17" rx="10" ry="13"/><ellipse cx="60" cy="17" rx="10" ry="13"/></g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0;0 -3;0 0" ${loop('1.1s')}/>
        ${chTorso}
        ${limb('M -44 -66 Q -62 -36 -50 -10', SKIN)}${limb('M 44 -66 Q 62 -36 50 -10', SKIN)}
        ${chSleeves}
        ${headAt('cry', -4)}
      </g></g>`;
  },
  namaste() {
    return `<g transform="translate(120 246)">
      ${kneelLegs}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 6;0 0" ${loop('1.6s', ease(3))}/>
        ${chTorso}
        ${headAt('beg', 0, '0 0 45;-4 0 45;0 0 45')}
        ${limb('M -44 -66 Q -40 -38 -8 -54', SKIN)}${limb('M 44 -66 Q 40 -38 8 -54', SKIN)}
        <path d="M 0 -88 C -13 -78 -13 -58 -9 -48 L 9 -48 C 13 -58 13 -78 0 -88 Z" fill="${SKIN}" ${S}/>
        <path d="M 0 -82 L 0 -51" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        ${chSleeves}
      </g></g>`;
  },
  kaan() {
    return `<g transform="translate(120 246)">
      ${kneelLegs}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-3;3;-3" ${loop('1.8s', ease(3))}/>
        ${chTorso}
        ${headAt('beg', 0)}
        ${limb('M -44 -66 Q -86 -86 -62 -126', SKIN)}${limb('M 44 -66 Q 86 -86 62 -126', SKIN)}
        ${chSleeves}
      </g></g>`;
  },
  uthak() {
    // Ground-fixed legs that bend while the upper body goes up/down.
    const dur = '1.3s';
    const up = (x) => `M ${x} 258 Q ${x + Math.sign(x - 120) * 2} 270 ${x} 280`;
    const dn = (x) => `M ${x} 274 Q ${x + Math.sign(x - 120) * 30} 270 ${x} 280`;
    const legs = [98, 142]
      .map((x) => limb(up(x), SKIN, 18, { values: `${up(x)};${dn(x)};${up(x)}`, dur }))
      .join('');
    return `${legs}
      <g fill="${SHOE}" ${S}><ellipse cx="96" cy="284" rx="16" ry="8"/><ellipse cx="144" cy="284" rx="16" ry="8"/></g>
      <g transform="translate(120 240)"><g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 16;0 0" ${loop(dur, ease(3))}/>
        ${chTorso}
        ${headAt('strain', 0)}
        ${limb('M -44 -66 Q -86 -86 -62 -126', SKIN)}${limb('M 44 -66 Q 86 -86 62 -126', SKIN)}
        ${chSleeves}
      </g></g>`;
  },
  puppy() {
    return `<g transform="translate(120 246)">
      ${kneelLegs}
      <g>
        ${chTorso}
        ${headAt('puppy', 10, '8 0 45;14 0 45;8 0 45')}
        ${limb('M -44 -66 Q -50 -88 -12 -84', SKIN)}${limb('M 44 -66 Q 50 -88 12 -84', SKIN)}
        <g fill="${SKIN}" ${S}><circle cx="-8" cy="-84" r="10"/><circle cx="8" cy="-84" r="10"/></g>
        ${chSleeves}
      </g></g>`;
  },
  chasing() {
    const dur = '.42s';
    const lA = 'M -18 16 Q -2 30 14 40';
    const lB = 'M -18 16 Q -30 34 -42 36';
    const rA = 'M 18 16 Q 4 34 -12 40';
    const rB = 'M 18 16 Q 34 30 44 34';
    const ex = 'calcMode="linear"';
    return `<g opacity=".45" stroke="${INK}" stroke-width="4" stroke-linecap="round">
        <path d="M 6 170 H 34"/><path d="M 0 196 H 26"/><path d="M 10 222 H 32"/>
        <animate attributeName="opacity" values=".2;.6;.2" ${loop('.6s')}/></g>
      <g transform="translate(124 238)"><g>
      <animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" ${loop('.21s')}/>
      ${limb(lA, SKIN, 18, { values: `${lA};${lB};${lA}`, dur, extra: ex })}
      ${limb(rA, SKIN, 18, { values: `${rA};${rB};${rA}`, dur, extra: ex })}
      <g transform="rotate(12)">
        ${chTorso}
        ${limb('M -44 -66 Q -70 -48 -72 -28', SKIN)}
        ${headAt('determined', 6)}
        ${limb('M 44 -66 Q 74 -70 84 -94', SKIN)}
        ${chSleeves}
      </g></g></g>`;
  },
  sulk() {
    const dur = '.9s';
    const k1a = 'M 194 268 Q 214 262 214 234';
    const k1b = 'M 194 268 Q 222 266 226 244';
    const drop = (x, d) => `<path d="M ${x} 150 l -3 10" stroke="${TEAR}" stroke-width="4" stroke-linecap="round" opacity="0">
        <animateTransform attributeName="transform" type="translate" values="0 0;-6 54" ${loop('.9s', `begin="${d}s"`)}/>
        <animate attributeName="opacity" values="1;1;0" keyTimes="0;.7;1" ${loop('.9s', `begin="${d}s"`)}/></path>`;
    return `
      <g>${drop(84, 0)}${drop(104, 0.3)}${drop(124, 0.6)}${drop(142, 0.15)}${drop(160, 0.45)}</g>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;6 0;0 0" ${loop('3s', ease(3))}/>
      <path d="M 70 146 C 52 146 50 122 68 120 C 66 100 92 92 104 106 C 112 86 146 88 148 110 C 168 108 174 140 156 146 Z" fill="${CLOUD}" ${S}/>
      <path d="M 92 128 q 6 -4 12 0 M 120 126 q 6 -4 12 0" fill="none" ${S3}/></g>
      ${limb(k1a, SKIN, 17, { values: `${k1a};${k1b};${k1a}`, dur })}
      ${limb('M 186 276 Q 210 284 222 262', SKIN, 17, { values: 'M 186 276 Q 210 284 222 262;M 186 276 Q 206 270 208 244;M 186 276 Q 210 284 222 262', dur })}
      ${limb('M 104 262 Q 66 250 28 262', SKIN, 16)}
      <path d="M 92 252 C 112 238 172 236 194 252 C 202 264 200 286 188 292 L 96 292 C 84 284 82 262 92 252 Z" fill="${CH_SHIRT}" ${S}/>
      <path d="M 182 248 C 200 244 214 256 212 272 C 210 286 200 292 186 292 C 190 278 188 260 182 248 Z" fill="${CH_SHORTS}" ${S}/>
      <ellipse cx="64" cy="246" rx="54" ry="46" fill="${HAIR}" ${S}/>
      <circle cx="110" cy="262" r="11" fill="${SKIN}" ${S}/>
      <path d="M 50 226 q 12 -10 24 0 q -8 12 4 18" fill="none" stroke="${HAIR_HI}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 30 210 q -4 -16 8 -22 M 46 202 q 2 -14 14 -16" fill="none" ${S}/>
      ${limb('M 100 282 Q 64 290 26 286', SKIN, 16)}`;
  },
};

/** Chhotu in a pose. opts.flip mirrors him horizontally (used for chasing left). */
export function chhotu(pose = 'namaste', opts = {}) {
  const body = (CH_POSES[pose] || CH_POSES.namaste)();
  const inner = opts.flip ? `<g transform="translate(240 0) scale(-1 1)">${body}</g>` : body;
  return `<svg class="char char-chhotu pose-${pose}" viewBox="0 0 240 300" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Chhotu">${inner}</svg>`;
}

/* ------------------------------ DIDI ------------------------------------ */

function diFace(state) {
  const lashes = (x, flip) =>
    `<path d="M ${x + flip * 11} ${10} l ${flip * 6} -4" fill="none" ${S3}/>`;
  if (state === 'happy') {
    return (
      `<path d="M -30 16 Q -20 3 -10 16 M 10 16 Q 20 3 30 16" fill="none" ${S}/>` +
      lashes(-20, -1) +
      lashes(20, 1) +
      blush(34, 28, 0.95) +
      `<path d="M -12 32 Q 0 48 12 32 Z" fill="${MOUTH}" ${S}/><path d="M -6 40 Q 0 36 6 40 Q 0 44 -6 40 Z" fill="${TONGUE}"/>`
    );
  }
  // half-lidded eye: lower half of an oval, lid line on top
  const halfEye = (x, hx) =>
    `<path d="M ${x - 11} 12 L ${x + 11} 12 Q ${x + 10} 27 ${x} 27 Q ${x - 10} 27 ${x - 11} 12 Z" fill="${INK}"/>` +
    `<circle cx="${x + hx}" cy="18" r="3.2" fill="#fff"/>` +
    `<path d="M ${x - 13} 12 L ${x + 13} 12" fill="none" ${S}/>`;
  if (state === 'softening') {
    // side-eye towards Chhotu (left), tiny smile, more blush
    return (
      halfEye(-20, -6) +
      halfEye(20, -6) +
      lashes(-20, -1) +
      lashes(20, 1) +
      `<path d="M -31 -6 Q -21 -11 -11 -7 M 11 -7 Q 21 -11 31 -6" fill="none" ${S3}/>` +
      blush(34, 28, 0.95) +
      `<path d="M -7 37 Q 0 42 9 35" fill="none" ${S}/>`
    );
  }
  // angry
  return (
    halfEye(-20, 4) +
    halfEye(20, 4) +
    lashes(-20, -1) +
    lashes(20, 1) +
    `<path d="M -32 -4 L -11 4 M 32 -4 L 11 4" fill="none" ${S}/>` +
    blush(34, 30, 0.6) +
    `<path d="M -8 39 Q 0 33 8 39" fill="none" ${S}/>`
  );
}

/** Didi's head, centred at (0,0): slimmer oval face, long hair up in a messy bun. */
function diHead(state) {
  return `
  <circle cx="30" cy="-46" r="20" fill="${HAIR}" ${S}/>
  <path d="M 20 -52 q 10 -12 22 -2 q -4 10 -12 6" fill="none" stroke="${HAIR_HI}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 42 -62 q 10 -6 12 -16 M 46 -50 q 12 2 16 -6" fill="none" ${S3}/>
  <ellipse cx="0" cy="-6" rx="55" ry="50" fill="${HAIR}" ${S}/>
  <ellipse cx="0" cy="0" rx="49" ry="51" fill="${SKIN}" ${S}/>
  <path d="M -53 8 C -60 -40 -26 -60 4 -58 C 36 -58 60 -36 53 10 C 48 -12 32 -28 14 -30 C 0 -12 -30 -14 -53 8 Z" fill="${HAIR}" ${S}/>
  <path d="M -20 -42 Q -6 -50 8 -48" fill="none" stroke="${HAIR_HI}" stroke-width="4" stroke-linecap="round"/>
  <path d="M -49 -2 C -58 16 -46 30 -54 46 M 49 -2 C 58 14 48 26 55 40" fill="none" stroke="${HAIR}" stroke-width="6" stroke-linecap="round"/>
  ${diFace(state)}`;
}

function diBody(state, { lifted = false } = {}) {
  const legs = lifted
    ? `<g><animateTransform attributeName="transform" type="rotate" values="-6 -18 10;8 -18 10;-6 -18 10" ${loop('.8s', ease(3))}/>
        <path d="M -36 10 L -2 10 L -8 52 L -30 52 Z" fill="${DI_JOG}" ${S}/><ellipse cx="-20" cy="59" rx="14" ry="8" fill="${SHOE}" ${S}/></g>
       <g><animateTransform attributeName="transform" type="rotate" values="8 18 10;-6 18 10;8 18 10" ${loop('.8s', ease(3))}/>
        <path d="M 36 10 L 2 10 L 8 52 L 30 52 Z" fill="${DI_JOG}" ${S}/><ellipse cx="20" cy="59" rx="14" ry="8" fill="${SHOE}" ${S}/></g>`
    : `<path d="M -36 10 L -2 10 L -6 52 L -28 52 Z M 36 10 L 2 10 L 6 52 L 28 52 Z" fill="${DI_JOG}" ${S}/>
       <path d="M -28 46 L -5 46 M 5 46 L 28 46" fill="none" ${S3}/>
       <g fill="${SHOE}" ${S}><ellipse cx="-18" cy="60" rx="15" ry="8"/><ellipse cx="18" cy="60" rx="15" ry="8"/></g>`;
  const hoodie = `
    <ellipse cx="0" cy="-76" rx="38" ry="13" fill="${DI_HOOD_D}" ${S}/>
    <path d="M -32 -78 C -46 -56 -48 -14 -43 12 Q 0 19 43 12 C 48 -14 46 -56 32 -78 Q 0 -86 -32 -78 Z" fill="${DI_HOOD}" ${S}/>
    <path d="M -42 3 Q 0 10 42 3" fill="none" ${S3}/>
    <path d="M -24 -20 L 24 -20 L 30 2 L -30 2 Z" fill="none" ${S3}/>`;
  return { legs, hoodie };
}

const DI_HEAD_Y = -120;

function diArmsCrossed() {
  return (
    limb('M 36 -66 Q 50 -36 -16 -48', DI_HOOD, 18) +
    `<circle cx="-18" cy="-47" r="8" fill="${SKIN}" ${S}/>` +
    limb('M -36 -66 Q -50 -38 16 -42', DI_HOOD, 18) +
    `<circle cx="20" cy="-42" r="8" fill="${SKIN}" ${S}/>`
  );
}

function steam(x, y, delay, flip = 1) {
  return `<g opacity="0"><path d="M 0 0 c -8 -2 -8 -14 2 -14 c 2 -8 14 -8 14 0 c 8 0 8 12 0 14 Z" fill="#fff" ${S3} transform="scale(${flip} 1)"/>
    <animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + flip * 10} ${y - 26}" ${loop('1.4s', `begin="${delay}s"`)}/>
    <animate attributeName="opacity" values="0;1;0" ${loop('1.4s', `begin="${delay}s"`)}/></g>`;
}

/** Didi: 'angry' | 'softening' | 'happy' */
export function didi(state = 'angry') {
  const { legs, hoodie } = diBody(state);
  const headRot = state === 'angry' ? -6 : state === 'softening' ? -3 : 0;
  const headAnim =
    state === 'angry'
      ? `<animateTransform attributeName="transform" type="rotate" values="-6 0 45;-9 0 45;-6 0 45" ${loop('2.4s', ease(3))}/>`
      : `<animateTransform attributeName="transform" type="rotate" values="-3 0 45;0 0 45;-3 0 45" ${loop('2.6s', ease(3))}/>`;
  const arms =
    state === 'happy'
      ? limb('M -36 -66 Q -60 -90 -66 -112', DI_HOOD, 18) +
        `<circle cx="-67" cy="-115" r="8" fill="${SKIN}" ${S}/>` +
        limb('M 36 -66 Q 60 -90 66 -112', DI_HOOD, 18) +
        `<circle cx="67" cy="-115" r="8" fill="${SKIN}" ${S}/>`
      : diArmsCrossed();
  const extras =
    state === 'angry' ? steam(-62, -170, 0, -1) + steam(58, -176, 0.7, 1) + steam(-50, -186, 0.35, -1) : '';
  return `<svg class="char char-didi didi-${state}" viewBox="0 0 240 300" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Didi">
    <g transform="translate(120 222)">
      ${legs}${hoodie}
      <path d="M -9 -70 L -11 -54 M 9 -70 L 11 -54" fill="none" ${S3}/>
      <g transform="translate(0 ${DI_HEAD_Y})"><g transform="rotate(${headRot} 0 45)">${headAnim}${diHead(state)}</g></g>
      ${arms}
      ${extras}
    </g></svg>`;
}

/* ------------------------------ HUG ------------------------------------- */

function floatHeart(x, y, s, delay, color = '#FF6B8B') {
  return `<g opacity="0"><path d="${heartPath}" fill="${color}" ${S3} transform="scale(${s})"/>
    <animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 6} ${y - 50};${x - 4} ${y - 90}" ${loop('2.2s', `begin="${delay}s"`)}/>
    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.7;1" ${loop('2.2s', `begin="${delay}s"`)}/></g>`;
}

/** Final scene: Chhotu at full height, hugging Didi and lifting her a little off the ground. */
export function hugScene() {
  const { legs: diLegs, hoodie } = diBody('happy', { lifted: true });
  return `<svg class="char char-hug" viewBox="0 -40 360 340" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Chhotu hugging Didi">
    <ellipse cx="200" cy="292" rx="120" ry="7" fill="${INK}" opacity=".12"/>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" ${loop('.8s', ease(3))}/>
      <g transform="translate(150 225)">
        ${limb('M -22 20 L -22 52', SKIN, 18)}${limb('M 22 20 L 22 52', SKIN, 18)}
        <g fill="${SHOE}" ${S}><ellipse cx="-24" cy="60" rx="16" ry="8"/><ellipse cx="24" cy="60" rx="16" ry="8"/></g>
        ${chTorso}
      </g>
      <g transform="translate(256 200) rotate(-5)"><g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" ${loop('.8s', ease(3))}/>
        ${diLegs}${hoodie}
        ${limb('M -36 -66 Q -80 -100 -134 -64', DI_HOOD, 18)}
        <circle cx="-136" cy="-62" r="8" fill="${SKIN}" ${S}/>
      </g></g>
      <g transform="translate(150 225)"><g transform="translate(0 -134) rotate(10 0 45)">${chHead('happy')}</g></g>
      <g transform="translate(256 200) rotate(-5)"><g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" ${loop('.8s', ease(3))}/>
        <g transform="translate(0 ${DI_HEAD_Y}) rotate(-6 0 45)">${diHead('happy')}</g>
      </g></g>
      <g transform="translate(150 225)">
        ${limb('M 44 -66 Q 100 -40 146 -54', SKIN)}
        ${limb('M -44 -66 Q -40 -20 40 -28 Q 104 -32 140 -36', SKIN)}
        ${chSleeves}
      </g>
    </g>
    ${floatHeart(180, 40, 1.1, 0)}${floatHeart(140, 60, 0.8, 0.6, '#FF9AB8')}${floatHeart(225, 54, 0.9, 1.1)}${floatHeart(200, 30, 0.7, 1.6, '#FFB3C6')}
  </svg>`;
}

/* ----------------------------- PROPS ------------------------------------ */

export function padlock() {
  return `<svg class="padlock" viewBox="0 0 120 130" aria-hidden="true">
    <g class="shackle"><path d="M 32 62 V 40 a 28 28 0 0 1 56 0 V 62" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
      <path d="M 32 62 V 40 a 28 28 0 0 1 56 0 V 62" fill="none" stroke="#E9DDF7" stroke-width="8" stroke-linecap="round"/></g>
    <rect x="14" y="58" width="92" height="66" rx="18" fill="#FFC9A8" ${S}/>
    <path d="M 60 104 C 44 94 46 80 60 86 C 74 80 76 94 60 104 Z" fill="#FF6B8B" ${S3}/>
    <path d="M 24 70 q 8 -6 18 -4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  </svg>`;
}

export const doodles = {
  heart: `<svg viewBox="0 0 40 40"><path d="M 20 33 C 2 21 6 5 20 13 C 34 5 38 21 20 33 Z" fill="#FFB3C6" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  star: `<svg viewBox="0 0 40 40"><path d="M 20 4 L 24.5 15 L 36 15.8 L 27 23 L 30 35 L 20 28.5 L 10 35 L 13 23 L 4 15.8 L 15.5 15 Z" fill="#FFE59A" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  chai: `<svg viewBox="0 0 44 44"><path d="M 14 8 q -3 -4 0 -6 M 22 8 q -3 -4 0 -6" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <path d="M 7 14 H 31 L 28 36 Q 19 40 10 36 Z" fill="#F3E3D0" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 8.5 19 H 29.5" stroke="#C98B5E" stroke-width="5"/>
    <path d="M 31 18 q 9 1 6 9 q -3 5 -8 3" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  sorry: `<svg viewBox="0 0 90 40"><rect x="3" y="5" width="84" height="30" rx="15" fill="#E4D9FF" stroke="${INK}" stroke-width="2.5" transform="rotate(-6 45 20)"/>
    <text x="45" y="27" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="18" fill="${INK}" transform="rotate(-6 45 20)">sorry!!</text></svg>`,
  sparkle: `<svg viewBox="0 0 40 40"><path d="M 20 3 Q 22 18 37 20 Q 22 22 20 37 Q 18 22 3 20 Q 18 18 20 3 Z" fill="#E4D9FF" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
};

export const smallHeart = (fill = '#FF6B8B') =>
  `<svg viewBox="-14 -14 28 24"><path d="${heartPath}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;
