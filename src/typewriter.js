// Types text into an element one grapheme at a time (emoji-safe), keeping line breaks.
const seg =
  typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
const graphemes = (t) => (seg ? Array.from(seg.segment(t), (s) => s.segment) : Array.from(t));

/**
 * @returns {{ promise: Promise<void>, skip: () => void, readonly done: boolean }}
 */
export function typewriter(el, text, { speed = 45, linePause = 420, startDelay = 250, onTick } = {}) {
  const chars = graphemes(text);
  el.textContent = '';
  const out = document.createElement('span');
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');
  el.append(out, caret);
  el.setAttribute('aria-label', text);

  let i = 0;
  let timer;
  let done = false;
  let resolve;
  const promise = new Promise((r) => (resolve = r));

  function finish() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    out.textContent = text;
    caret.remove();
    resolve();
  }

  function step() {
    if (i >= chars.length) return finish();
    const ch = chars[i++];
    out.append(ch);
    onTick?.(caret);
    const delay = ch === '\n' ? linePause : /[.,!?…]/.test(ch) ? speed * 4 : speed;
    timer = setTimeout(step, delay);
  }

  timer = setTimeout(step, startDelay);
  return {
    promise,
    skip: finish,
    get done() {
      return done;
    },
  };
}
