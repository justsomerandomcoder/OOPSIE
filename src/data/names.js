import { chance, pick, randInt } from '../utils/random';

const adjectives = [
  'fluffy', 'sleepy', 'sparkly', 'grumpy', 'tiny', 'mighty', 'cosmic', 'velvet', 'sneaky', 'bouncy', 'crispy', 'moody',
  'fuzzy', 'lucky', 'silly', 'sassy', 'quiet', 'cheeky', 'gentle', 'wobbly', 'zesty', 'lunar', 'misty', 'pixel',
  'snuggly', 'electric', 'feral', 'polite', 'chaotic', 'dreamy', 'salty', 'spicy', 'frosty', 'golden', 'humble', 'jazzy',
  'neon', 'peachy', 'rusty', 'shy', 'starry', 'turbo', 'vintage', 'wild', 'witty', 'cozy', 'brave', 'clumsy', 'dizzy',
  'honey', 'mellow', 'noble', 'plush', 'retro', 'swift', 'tidy', 'wonky', 'sunny', 'stormy', 'curious',
];

const nouns = [
  'otter', 'muffin', 'cactus', 'noodle', 'pebble', 'waffle', 'comet', 'pigeon', 'dumpling', 'raccoon', 'teapot', 'gremlin',
  'pickle', 'toast', 'goblin', 'panda', 'biscuit', 'moth', 'frog', 'sprout', 'cloud', 'donut', 'llama', 'penguin', 'quokka',
  'radish', 'sock', 'turnip', 'walrus', 'yeti', 'bagel', 'blob', 'bean', 'crouton', 'duckling', 'ferret', 'gecko', 'hamster',
  'jellybean', 'kettle', 'lemon', 'mango', 'narwhal', 'owl', 'potato', 'robin', 'snail', 'tofu', 'unicorn', 'violet',
  'wombat', 'axolotl', 'badger', 'capybara', 'dragon', 'egg', 'fox', 'koala', 'meatball', 'nugget', 'pancake',
];

const cuteFirst = [
  'Mochi', 'Bubbles', 'Peaches', 'Pudding', 'Sprinkles', 'Button', 'Bean', 'Cupcake', 'Dimple', 'Honey', 'Jellybean',
  'Kiwi', 'Lulu', 'Marshmallow', 'Nugget', 'Pebble', 'Pumpkin', 'Sugar', 'Tofu', 'Waffles', 'Boba', 'Cookie', 'Daisy',
  'Gumdrop', 'Biscuit', 'Muffin', 'Pip', 'Snickerdoodle', 'Taffy', 'Clover', 'Toffee', 'Noodle', 'Puffin', 'Bun',
];
const cuteSuffix = ['bun', 'kins', 'boo', 'pie', 'bug', 'cakes', 'puff', 'loaf', 'paws', 'beans', 'drop', 'muffin', 'nose', 'toes'];

const funnyFirst = [
  'Gary', 'Barbara', 'Kevin', 'Doris', 'Nigel', 'Brenda', 'Clive', 'Gertrude', 'Dennis', 'Mildred', 'Gordon', 'Pamela',
  'Reginald', 'Linda', 'Trevor', 'Agnes', 'Steve', 'Bernice', 'Duncan', 'Ethel', 'Wendell', 'Phyllis', 'Chad', 'Marjorie',
];
const funnyLastA = ['Spoon', 'Waffle', 'Crumb', 'Pickle', 'Noodle', 'Biscuit', 'Butter', 'Wobble', 'Fizz', 'Thunder', 'Puddle', 'Mumble', 'Sock', 'Toast', 'Bean', 'Goose'];
const funnyLastB = ['wick', 'bottom', 'worth', 'snout', 'nose', 'fumble', 'whistle', 'wiggle', 'face', 'bucket', 'pants', 'muffin', 'stack', 'flap', 'thorpe', 'shire'];

const gamePrefix = ['Shadow', 'Neon', 'Turbo', 'Pixel', 'Void', 'Frost', 'Crimson', 'Hyper', 'Quantum', 'Toxic', 'Cyber', 'Lunar', 'Savage', 'Ghost', 'Blaze', 'Omega', 'Rogue', 'Static', 'Thunder', 'Glitch', 'Iron', 'Silent', 'Nova', 'Venom'];
const gameCore = ['Wolf', 'Viper', 'Reaper', 'Phoenix', 'Ninja', 'Titan', 'Raven', 'Hunter', 'Sniper', 'Knight', 'Dragon', 'Specter', 'Falcon', 'Fang', 'Blade', 'Storm', 'Panda', 'Muffin', 'Noodle', 'Potato', 'Goose', 'Hamster', 'Toaster', 'Grandma'];
const gameSuffix = ['X', 'Prime', 'TTV', 'Pro', 'YT', 'GG', 'Zero', 'Main', 'OP', '420', '69', '007', 'Jr', 'Ultra', 'Lord', '_'];

const titlesA = ['Grand', 'Supreme', 'Honorary', 'Reluctant', 'Accidental', 'Self-Proclaimed', 'Part-Time', 'Retired', 'Certified', 'Interim', 'Unofficial', 'Eternal', 'Former', 'Mildly Famous', 'Undisputed'];
const titlesB = ['Duke', 'Duchess', 'Wizard', 'Overlord', 'Champion', 'Archmage', 'Baron', 'Empress', 'Admiral', 'Chancellor', 'Keeper', 'Guardian', 'Minister', 'Ambassador', 'Knight', 'Sorceress', 'Professor'];
const titlesC = [
  'of Mild Inconvenience', 'of the Snack Drawer', 'of Unread Emails', 'of Tiny Victories', 'of the Last Slice', 'of Lost Socks',
  'of Spontaneous Naps', 'of Questionable Decisions', 'of the Couch Kingdom', 'of Midnight Snacks', 'of Overthinking',
  'of Abandoned Hobbies', 'of the Group Chat', 'of Excessive Bookmarks', 'of the Third Coffee', 'of Unnecessary Purchases',
  'of the Thermostat', 'of Gentle Chaos', 'of Forgotten Passwords', 'of the Snooze Button', 'of the Mystery Tupperware',
];

const fantasyStart = ['Ael', 'Bel', 'Cor', 'Dra', 'El', 'Fen', 'Gal', 'Hal', 'Ith', 'Jor', 'Kae', 'Lys', 'Mor', 'Nym', 'Or', 'Pyr', 'Quel', 'Ryn', 'Syl', 'Thal', 'Ul', 'Vey', 'Wyn', 'Xan', 'Yse', 'Zor', 'Ari', 'Bram', 'Cael', 'Eira'];
const fantasyMid = ['a', 'e', 'i', 'o', 'ae', 'ia', 'or', 'en', 'il', 'ar', 'yn', ''];
const fantasyEnd = ['dor', 'wyn', 'riel', 'thas', 'mir', 'lith', 'ra', 'nor', 'vyn', 'dris', 'ka', 'lon', 'sha', 'ion', 'eth', 'ara', 'is', 'us', 'elle', 'ix'];
const surnameA = ['Storm', 'Moon', 'Thorn', 'Ash', 'Silver', 'Raven', 'Frost', 'Oak', 'Ember', 'Star', 'Willow', 'Iron', 'Dusk', 'Bright', 'Hollow', 'Mist', 'Gold', 'Briar'];
const surnameB = ['whisper', 'vale', 'heart', 'brook', 'shade', 'wood', 'fall', 'song', 'crest', 'field', 'bane', 'weaver', 'blade', 'wind', 'hollow', 'glen', 'mere', 'ridge'];

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const num = () => (chance(0.5) ? randInt(1, 99) : randInt(100, 9999));
const fantasyFirst = () => cap(pick(fantasyStart) + pick(fantasyMid) + pick(fantasyEnd)).replace(/(.)\1\1/g, '$1$1');

// Ultra-rare results. Finding one unlocks "Questionable Taste".
const LEGENDARY = {
  usernames: ['xX_PipIsWatching_Xx', 'TheChosenOneOfOopsie', 'definitely_not_pip'],
  nicknames: ['Sir Clicks-a-Lot the Magnificent', 'Captain Oopsie'],
  funny: ['Pip McPipface', 'Sir Reginald Oopsington III'],
  gaming: ['xX_LegendaryOopsie_Xx', 'PipSlayer9000'],
  cute: ['Princess Mochi Marshmallow Pip'],
  titles: ['Supreme Overlord of Every Single Button'],
  characters: ['Pipriel Oopsiewhisper, the Unexpected'],
};

const generators = {
  usernames: () =>
    pick([
      () => `${pick(adjectives)}_${pick(nouns)}${chance(0.6) ? num() : ''}`,
      () => `${cap(pick(adjectives))}${cap(pick(nouns))}${chance(0.5) ? num() : ''}`,
      () => `the.${pick(adjectives)}.${pick(nouns)}`,
      () => `${pick(nouns)}${pick(['lover', 'fan', 'enjoyer', 'whisperer', 'collector'])}${chance(0.5) ? num() : ''}`,
      () => {
        const n = pick(nouns);
        return `not_${/^[aeiou]/.test(n) ? 'an' : 'a'}_${n}${chance(0.4) ? num() : ''}`;
      },
      () => `${pick(adjectives)}${pick(nouns)}.exe`,
    ])(),
  nicknames: () =>
    pick([
      () => `${cap(pick(adjectives))} ${cap(pick(nouns))}`,
      () => `Little ${cap(pick(nouns))}`,
      () => `${pick(['Captain', 'Professor', 'Doctor', 'Lord', 'Lady', 'Sir', 'Chief', 'Coach'])} ${cap(pick(nouns))}`,
      () => `The ${cap(pick(nouns))}`,
      () => `${cap(pick(nouns))} ${pick(['Supreme', 'Deluxe', 'Jr.', 'the Great', 'Extraordinaire', 'Prime'])}`,
    ])(),
  funny: () =>
    pick([
      () => `${pick(funnyFirst)} ${pick(funnyLastA)}${pick(funnyLastB)}`,
      () => `${pick(funnyFirst)} “${cap(pick(adjectives))}” ${pick(funnyLastA)}${pick(funnyLastB)}`,
      () => `${pick(['Sir', 'Dame', 'Lord', 'Aunt', 'Uncle', 'Dr.'])} ${pick(funnyLastA)}${pick(funnyLastB)}`,
    ])(),
  gaming: () =>
    pick([
      () => `${pick(gamePrefix)}${pick(gameCore)}${chance(0.5) ? pick(gameSuffix) : ''}`,
      () => `xX_${pick(gamePrefix)}${pick(gameCore)}_Xx`,
      () => `${pick(gameCore)}${pick(['Slayer', 'Destroyer', 'Main', 'Hunter', 'God'])}${randInt(1, 999)}`,
      () => `${pick(gamePrefix)}_${pick(gameCore)}`.toLowerCase(),
      () => `${cap(pick(adjectives))}${pick(gameCore)}${pick(gameSuffix)}`,
    ])(),
  cute: () =>
    pick([
      () => `${pick(cuteFirst)}${pick(cuteSuffix)}`,
      () => `${pick(cuteFirst)} ${pick(cuteFirst)}`,
      () => `Little ${pick(cuteFirst)}`,
      () => `${pick(cuteFirst)} the ${cap(pick(['fluffy', 'tiny', 'sleepy', 'brave', 'sparkly', 'cozy']))}`,
    ])(),
  titles: () => `${pick(titlesA)} ${pick(titlesB)} ${pick(titlesC)}`,
  characters: () =>
    pick([
      () => `${fantasyFirst()} ${pick(surnameA)}${pick(surnameB)}`,
      () => `${fantasyFirst()} of ${pick(['the North', 'Elderwood', 'the Hollow Isles', 'Mistvale', 'the Ember Coast', 'Starfall', 'the Old Library'])}`,
      () => `${fantasyFirst()} ${pick(surnameA)}${pick(surnameB)}, the ${pick(['Wanderer', 'Bold', 'Forgotten', 'Clever', 'Unlucky', 'Kind', 'Last'])}`,
    ])(),
};

export const NAME_CATEGORIES = [
  { id: 'usernames', label: 'Usernames', emoji: '💻' },
  { id: 'nicknames', label: 'Nicknames', emoji: '🏷️' },
  { id: 'funny', label: 'Funny names', emoji: '🤪' },
  { id: 'gaming', label: 'Gaming names', emoji: '🎮' },
  { id: 'cute', label: 'Cute names', emoji: '🧸' },
  { id: 'titles', label: 'Random titles', emoji: '👑' },
  { id: 'characters', label: 'Characters', emoji: '🧙' },
];

// Returns { names: string[], legendary: string|null }
export const generateNames = (category, count = 6) => {
  const gen = generators[category] || generators.usernames;
  const set = new Set();
  let guard = 0;
  while (set.size < count && guard++ < 60) set.add(gen());
  const names = [...set];
  let legendary = null;
  if (chance(0.025)) {
    legendary = pick(LEGENDARY[category] || LEGENDARY.usernames);
    names[randInt(0, names.length - 1)] = legendary;
  }
  return { names, legendary };
};
