// Every achievement is derived from real tracked stats. Nothing unlocks by chance.

const distinctTools = (s) => Object.keys(s.toolUses || {}).filter((k) => s.toolUses[k] > 0).length;
const totalToolUses = (s) => Object.values(s.toolUses || {}).reduce((a, b) => a + b, 0);

export const ACHIEVEMENTS = [
  {
    id: 'first-oopsie',
    title: 'First Oopsie',
    description: 'Use your first tool.',
    emoji: '🐣',
    target: 1,
    progress: (s) => totalToolUses(s),
  },
  {
    id: 'certified-creator',
    title: 'Certified Creator',
    description: 'Download your first card.',
    emoji: '💌',
    target: 1,
    progress: (s) => s.cardsCreated,
  },
  {
    id: 'name-machine',
    title: 'Name Machine',
    description: 'Generate 20 names.',
    emoji: '🏷️',
    target: 20,
    progress: (s) => s.namesGenerated,
  },
  {
    id: 'indecisive-legend',
    title: 'Indecisive Legend',
    description: 'Spin the decision wheel 10 times.',
    emoji: '🎡',
    target: 10,
    progress: (s) => s.decisions,
  },
  {
    id: 'button-clicker',
    title: 'Professional Button Clicker',
    description: 'Use 4 different tools.',
    emoji: '🖱️',
    target: 4,
    progress: (s) => distinctTools(s),
  },
  {
    id: 'sticker-addict',
    title: 'Sticker Addict',
    description: 'Download 5 stickers.',
    emoji: '✨',
    target: 5,
    progress: (s) => s.stickersCreated,
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Complete 5 quizzes.',
    emoji: '🧠',
    target: 5,
    progress: (s) => s.quizzesCompleted,
  },
  {
    id: 'the-regular',
    title: 'The Regular',
    description: 'Visit Oopsie on 3 different days.',
    emoji: '📅',
    target: 3,
    progress: (s) => (s.visitDays || []).length,
  },
  {
    id: 'curious-individual',
    title: 'Curious Individual',
    description: 'Witness a random Oopsie event.',
    emoji: '👀',
    target: 1,
    progress: (s) => s.eventsSeen,
  },
  {
    id: 'questionable-taste',
    title: 'Questionable Taste',
    description: 'Stumble onto a rare, special result somewhere.',
    emoji: '🦄',
    target: 1,
    progress: (s) => (s.specialResults || 0),
    secret: true,
  },
  {
    id: 'mood-swing',
    title: 'Mood Swing',
    description: 'Try 5 different moods.',
    emoji: '🌈',
    target: 5,
    progress: (s) => (s.moodsTried || []).length,
  },
  {
    id: 'quiz-architect',
    title: 'Quiz Architect',
    description: 'Save a quiz you built yourself.',
    emoji: '📝',
    target: 1,
    progress: (s) => s.quizzesCreated,
  },
  {
    id: 'name-hoarder',
    title: 'Name Hoarder',
    description: 'Save 5 favorite names.',
    emoji: '💾',
    target: 5,
    progress: (s) => (s.favoriteNames || []).length,
  },
  {
    id: 'completionist',
    title: 'Tool Tourist',
    description: 'Use every single tool at least once.',
    emoji: '🗺️',
    target: 6,
    progress: (s) => distinctTools(s),
  },
  {
    id: 'betrayed',
    title: 'Et Tu, Button?',
    description: 'Get betrayed by a button.',
    emoji: '🙃',
    target: 1,
    progress: (s) => s.betrayals,
    secret: true,
  },
  {
    id: 'pip-pal',
    title: 'Pip’s Pal',
    description: 'Poke Pip 10 times. Pip will remember.',
    emoji: '🫧',
    target: 10,
    progress: (s) => s.pipPokes,
  },
];

export const achievementProgress = (a, stats) => {
  const current = Math.min(a.target, a.progress(stats) || 0);
  return { current, target: a.target, done: current >= a.target };
};
