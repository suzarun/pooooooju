import { $, $$, el, get, set, calm, buzz, burst, fx, play, sheet, toast, wait, start } from './kit.js';
import { options, words } from './words.js';
start(options);

const cloth = $('.cloth'), bits = $$('.bit'), whole = $('.whole'), line = $('.line'), string = $('.string'), thread = $('.thread'), needle = $('.needle'), on = b => b.getAttribute('aria-pressed') === 'true';
const heart = '<svg viewBox="0 0 100 100"><path d="M50 92L12 54A26 26 0 0 1 50 19A26 26 0 0 1 88 54Z" fill="#d3243a"/><path d="M50 82L19 51A18 18 0 0 1 50 29A18 18 0 0 1 81 51Z" fill="none" stroke="#ffe3e6" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/></svg>', felt = ['#d3243a', '#ff9fb0', '#ffffff'];
let at = get('at', 0) % words.length, hung = Math.min(get('hung', 0), words.length), busy = false;

function lay() {
  const w = words[at]; cloth.className = 'cloth'; whole.hidden = true; whole.classList.remove('happy'); whole.style.setProperty('--sew', 1);
  bits.forEach((b, i) => { const s = $('span', b), t = w.say[i], long = Math.max(...t.split('\n').map(x => [...x].length)); b.setAttribute('aria-pressed', false); b.lang = w.code; s.textContent = t; s.style.setProperty('--z', Math.min(.25, 1 / long)); });
  $('.lang').textContent = `in ${w.lang}`; line.textContent = hung ? 'Again, please. Press each word.' : 'Press each word.';
}
async function sew() {
  busy = true; await wait(900); whole.hidden = false; needle.style.opacity = 1;
  const long = thread.getTotalLength(), t0 = performance.now(), ms = calm() ? 1 : 1900; let last = 0;
  await new Promise(ok => (function f(t) {
    const k = Math.min(1, Math.max(0, (t - t0) / ms)), p = thread.getPointAtLength(long * k), q = thread.getPointAtLength(Math.min(long, long * k + 2));
    whole.style.setProperty('--sew', 1 - k); needle.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y - p.y, q.x - p.x) * 57.3 + 12 * Math.sin(k * 90)})`);
    if (Math.floor(k * 12) > last) { last = Math.floor(k * 12); play(last, .12); buzz(5); } if (k < 1) requestAnimationFrame(f); else ok();
  })(t0));
  needle.style.opacity = 0; whole.classList.add('happy'); cloth.classList.add('beating'); line.textContent = words[at].then; fx('win'); buzz([18, 60, 26]); setTimeout(() => fx('lub'), 700); setTimeout(() => fx('dub'), 1000);
  const r = cloth.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, felt, { heart: true }); busy = false; whole.focus({ preventScroll: true });
}
bits.forEach((b, i) => (b.onclick = () => {
  if (busy) return; b.setAttribute('aria-pressed', !on(b)); const n = bits.filter(on).length; cloth.classList.toggle('any', n > 0); play([4, 6, 7][i]); buzz(10);
  if (n < 3) line.textContent = ['Press each word.', 'Two more.', 'One more.'][n]; else sew();
}));
whole.onclick = async () => {
  if (busy) return; busy = true; fx('paper'); buzz(12); cloth.classList.remove('beating'); cloth.classList.add('away'); await wait(820);
  hung = Math.min(words.length, hung + 1); at = (at + 1) % words.length; set('hung', hung); set('at', at); hang(); lay(); busy = false; bits[0].focus({ preventScroll: true });
  if (hung === words.length && !get('done')) { set('done', true); fx('win'); if (options.photo) setTimeout(() => sheet('Five languages, one you', `<img class="snap" src="${options.photo}" alt="Pooju" width="720" height="720"><p>All of them were about this.</p>`), 1300); else toast('Five languages. One you.'); burst(innerWidth / 2, innerHeight * .8, felt, { heart: true, n: 60, spread: 1.6 }); }
};
function hang() {
  $$('.peg', string).forEach(p => p.remove()); string.setAttribute('aria-label', `${hung} of ${words.length} hearts on the string`);
  for (let i = 0; i < hung; i++) { const x = (i + 1) / (words.length + 1), p = el(`<div class="peg">${heart}</div>`); p.style.left = x * 100 + '%'; p.style.top = 136 * x * (1 - x) + 'px'; p.style.animationDelay = `-${i * .7}s, 0s`; string.append(p); }
}
hang(); lay();
