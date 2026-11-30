export const rand = (min, max) => Math.random() * (max - min) + min;
export const randInt = (min, max) => Math.floor(rand(min, max + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const chance = (p) => Math.random() < p;

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Simple string hash -> deterministic number. Used for "daily" picks.
export const hash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const dailyPick = (arr, salt = '') => arr[hash(todayKey() + salt) % arr.length];

// A "deck" picker: cycles through a pool in shuffled order so the same line
// doesn't show up twice in a row and every line gets its turn.
const decks = new Map();
export const deckPick = (key, pool) => {
  let deck = decks.get(key);
  if (!deck || deck.items.length === 0 || deck.source !== pool) {
    const last = deck?.last;
    let items = shuffle(pool);
    if (items.length > 1 && items[items.length - 1] === last) items.unshift(items.pop());
    deck = { items, source: pool, last };
    decks.set(key, deck);
  }
  const item = deck.items.pop();
  deck.last = item;
  return item;
};

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
