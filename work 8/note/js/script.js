'use strict';

const LIFETIME_SEC = 60;

const MAX_STAGGER_SEC = 3;

const FONTS = [
  'Georgia, serif',
  'Impact, "Arial Narrow Bold", sans-serif',
  '"Courier New", monospace',
  '"Times New Roman", serif',
  '"Arial Black", Arial, sans-serif',
  '"Trebuchet MS", sans-serif',
  '"Palatino Linotype", Palatino, serif',
  '"Comic Sans MS", "Comic Neue", cursive',
  'Verdana, sans-serif',
];

const SWATCHES = [
  ['#f6f1e0', '#1b1b1b'], ['#ffffff', '#c62828'], ['#1b1b1b', '#f6f1e0'],
  ['#ffd84d', '#1b1b1b'], ['#e9e4d0', '#2b2b2b'], ['#c62828', '#fff6e0'],
  ['#2f5d8a', '#ffffff'], ['#f3c6d0', '#3a1b22'], ['#d7e8d0', '#1c3a1c'],
];

const source = document.getElementById('source');
const note = document.getElementById('note');
const statusEl = document.getElementById('status');
const convertBtn = document.getElementById('convert');
const clearBtn = document.getElementById('clear');

let deadline = 0;
let ticker = null;

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function randomClip() {
  const j = () => rand(0, 7).toFixed(1);
  return `polygon(${j()}% ${j()}%, 50% ${rand(0, 3).toFixed(1)}%, ${100 - j()}% ${j()}%,
    ${100 - rand(0, 3).toFixed(1)}% 50%, ${100 - j()}% ${100 - j()}%,
    50% ${100 - rand(0, 3).toFixed(1)}%, ${j()}% ${100 - j()}%, ${rand(0, 3).toFixed(1)}% 50%)`;
}

function makeTile(ch, delaySec) {
  const [bg, fg] = pick(SWATCHES);

  const tile = document.createElement('span');
  tile.className = 'tile';
  tile.setAttribute('aria-hidden', 'true');
  tile.style.setProperty('--rot', `${rand(-7, 7).toFixed(1)}deg`);
  tile.style.setProperty('--shift', `${rand(-0.12, 0.12).toFixed(2)}em`);
  tile.style.setProperty('--delay', `${delaySec.toFixed(2)}s`);
  tile.style.fontSize = `${rand(2.1, 3.5).toFixed(2)}rem`;

  const cut = document.createElement('span');
  cut.className = 'cut';
  cut.textContent = ch;
  cut.style.setProperty('--clip', randomClip());
  cut.style.background = bg;
  cut.style.color = fg;
  cut.style.fontFamily = pick(FONTS);
  cut.style.fontWeight = pick([400, 700, 900]);
  if (Math.random() < 0.2) cut.style.fontStyle = 'italic';

  tile.appendChild(cut);
  return tile;
}

function buildNote(text) {
  note.replaceChildren();
  note.setAttribute('aria-label', text || 'Записка з вирізаних літер');

  const chars = [...text.replace(/\r\n?/g, '\n')];
  const visible = chars.filter((c) => !/\s/.test(c)).length;
  const step = Math.min(0.04, MAX_STAGGER_SEC / Math.max(visible, 1));

  let word = null;
  let shown = 0;

  for (const ch of chars) {
    if (ch === '\n') {
      word = null;
      note.appendChild(document.createElement('br'));
    } else if (/\s/.test(ch)) {
      word = null;
      const gap = document.createElement('span');
      gap.className = 'gap';
      note.appendChild(gap);
    } else {
      if (!word) {
        word = document.createElement('span');
        word.className = 'word';
        note.appendChild(word);
      }
      word.appendChild(makeTile(ch, shown * step));
      shown++;
    }
  }
}

function stopTimer() {
  clearInterval(ticker);
  ticker = null;
}

function wipe() {
  stopTimer();
  source.value = '';
  note.replaceChildren();
  statusEl.textContent = 'Записку знищено. Ctrl + Enter — швидке перетворення';
  source.focus();
}

function startTimer() {
  stopTimer();
  deadline = Date.now() + LIFETIME_SEC * 1000;

  const update = () => {
    const left = Math.ceil((deadline - Date.now()) / 1000);
    if (left <= 0) return wipe();
    statusEl.textContent = `Записка самознищиться через ${left} с`;
  };

  update();
  ticker = setInterval(update, 250);
}

function convert() {
  const text = source.value;
  if (!text.trim()) {
    statusEl.textContent = 'Спочатку введіть текст.';
    source.focus();
    return;
  }
  buildNote(text);
  startTimer();
}

convertBtn.addEventListener('click', convert);
clearBtn.addEventListener('click', wipe);
source.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') convert();
});