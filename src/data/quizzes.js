// Built-in quizzes. "personality" quizzes tally result keys; "scored" quizzes have correct answers.

export const BUILT_IN_QUIZZES = [
  {
    id: 'houseplant',
    type: 'personality',
    title: 'Which houseplant are you?',
    emoji: '🪴',
    description: 'A deeply botanical investigation of your soul.',
    results: {
      cactus: { title: 'A Cactus', emoji: '🌵', description: 'Low maintenance, slightly prickly, secretly soft inside. You thrive on neglect and sunshine.' },
      fern: { title: 'A Fern', emoji: '🌿', description: 'Dramatic, lush and a little high-maintenance. You need humidity and constant reassurance.' },
      monstera: { title: 'A Monstera', emoji: '🍃', description: 'Main character energy. You take up space and everyone posts photos of you.' },
      pothos: { title: 'A Pothos', emoji: '🌱', description: 'Easygoing, adaptable, impossible to kill. You get along with everyone, everywhere.' },
    },
    questions: [
      { q: 'It’s Saturday morning. You…', answers: [
        { text: 'Sleep until noon. Don’t talk to me.', result: 'cactus' },
        { text: 'Make an elaborate brunch and photograph it.', result: 'monstera' },
        { text: 'Whatever my friends are doing!', result: 'pothos' },
        { text: 'Take a long bath and journal about my feelings.', result: 'fern' },
      ] },
      { q: 'Pick a drink.', answers: [
        { text: 'Black coffee. No questions.', result: 'cactus' },
        { text: 'Iced oat latte with a seasonal syrup.', result: 'monstera' },
        { text: 'Herbal tea in a cute mug.', result: 'fern' },
        { text: 'Water is fine, honestly.', result: 'pothos' },
      ] },
      { q: 'Your friends describe you as…', answers: [
        { text: 'Reliable', result: 'pothos' },
        { text: 'Iconic', result: 'monstera' },
        { text: 'Sensitive', result: 'fern' },
        { text: 'Independent', result: 'cactus' },
      ] },
      { q: 'How do you handle stress?', answers: [
        { text: 'I don’t. I just quietly endure.', result: 'cactus' },
        { text: 'I wilt dramatically, then recover with care.', result: 'fern' },
        { text: 'I go with the flow and adapt.', result: 'pothos' },
        { text: 'I redecorate my entire room.', result: 'monstera' },
      ] },
      { q: 'Choose a vacation.', answers: [
        { text: 'A desert road trip', result: 'cactus' },
        { text: 'A rainforest retreat', result: 'fern' },
        { text: 'A trendy city break', result: 'monstera' },
        { text: 'Anywhere, as long as I’m invited', result: 'pothos' },
      ] },
    ],
  },
  {
    id: 'appliance',
    type: 'personality',
    title: 'Which kitchen appliance is your spirit?',
    emoji: '🍳',
    description: 'Discover your true inner gadget.',
    results: {
      toaster: { title: 'The Toaster', emoji: '🍞', description: 'Simple, warm, and occasionally explosive. You do one thing and you do it with passion.' },
      blender: { title: 'The Blender', emoji: '🥤', description: 'Loud, energetic, and great at mixing things up. Parties start when you arrive.' },
      kettle: { title: 'The Kettle', emoji: '🫖', description: 'Calm until you’re not. You comfort everyone and occasionally scream.' },
      microwave: { title: 'The Microwave', emoji: '📦', description: 'Efficient, modern, and slightly impatient. Why wait when you could be done already?' },
    },
    questions: [
      { q: 'Your morning routine is…', answers: [
        { text: 'The same every day. Comfort is key.', result: 'toaster' },
        { text: 'Loud music and chaos.', result: 'blender' },
        { text: 'Slow and cozy.', result: 'kettle' },
        { text: 'As fast as humanly possible.', result: 'microwave' },
      ] },
      { q: 'At a party you are…', answers: [
        { text: 'Starting the dance floor', result: 'blender' },
        { text: 'In the kitchen making everyone tea', result: 'kettle' },
        { text: 'Leaving early. Efficiently.', result: 'microwave' },
        { text: 'Near the snacks, warm and reliable', result: 'toaster' },
      ] },
      { q: 'Pick a superpower.', answers: [
        { text: 'Super speed', result: 'microwave' },
        { text: 'Mind reading', result: 'kettle' },
        { text: 'Turning anything into a smoothie', result: 'blender' },
        { text: 'Perfect timing', result: 'toaster' },
      ] },
      { q: 'When someone is upset, you…', answers: [
        { text: 'Make them a warm drink', result: 'kettle' },
        { text: 'Distract them with jokes', result: 'blender' },
        { text: 'Offer a quick solution', result: 'microwave' },
        { text: 'Just stay close and be there', result: 'toaster' },
      ] },
      { q: 'Your biggest flaw?', answers: [
        { text: 'I get heated quickly', result: 'kettle' },
        { text: 'I’m too loud', result: 'blender' },
        { text: 'I occasionally burn things', result: 'toaster' },
        { text: 'I have no patience at all', result: 'microwave' },
      ] },
    ],
  },
  {
    id: 'chaos',
    type: 'personality',
    title: 'What’s your chaos alignment?',
    emoji: '🌀',
    description: 'Are you a gentle breeze or a full tornado?',
    results: {
      gentle: { title: 'Gentle Breeze', emoji: '🍃', description: 'You bring soft, polite chaos. Like rearranging the cushions without telling anyone.' },
      sparkle: { title: 'Glitter Bomb', emoji: '✨', description: 'Fun, sparkly chaos that’s impossible to clean up. Everyone loves you anyway.' },
      gremlin: { title: 'Midnight Gremlin', emoji: '👹', description: 'You thrive on snacks at 3am and questionable life choices. Iconic, honestly.' },
      tornado: { title: 'Full Tornado', emoji: '🌪️', description: 'You are chaos incarnate. Plans fear you. Calendars weep. Pip salutes you.' },
    },
    questions: [
      { q: 'You find a big red button labeled “Do not press”. You…', answers: [
        { text: 'Walk away politely.', result: 'gentle' },
        { text: 'Take a selfie with it.', result: 'sparkle' },
        { text: 'Press it when nobody is looking.', result: 'gremlin' },
        { text: 'Press it immediately. Twice.', result: 'tornado' },
      ] },
      { q: 'Your browser right now has…', answers: [
        { text: '2 tabs, neatly organized', result: 'gentle' },
        { text: 'A few tabs, all of them cute', result: 'sparkle' },
        { text: '30 tabs, one is playing audio somewhere', result: 'gremlin' },
        { text: 'I don’t count. I can’t count. It’s too many.', result: 'tornado' },
      ] },
      { q: 'Dinner tonight is…', answers: [
        { text: 'A balanced, home-cooked meal', result: 'gentle' },
        { text: 'Something pink, for the aesthetic', result: 'sparkle' },
        { text: 'Cereal. At midnight.', result: 'gremlin' },
        { text: 'Whatever the decision wheel says', result: 'tornado' },
      ] },
      { q: 'Pick a weekend plan.', answers: [
        { text: 'Reading in a cozy corner', result: 'gentle' },
        { text: 'A craft project with a lot of glitter', result: 'sparkle' },
        { text: 'Staying up very late doing nothing', result: 'gremlin' },
        { text: 'A spontaneous trip with no plan', result: 'tornado' },
      ] },
    ],
  },
  {
    id: 'trivia',
    type: 'scored',
    title: 'Oopsie Trivia Warm-up',
    emoji: '🎓',
    description: 'A short, real trivia quiz. Yes, with correct answers.',
    questions: [
      { q: 'How many legs does a spider have?', choices: ['6', '8', '10', '12'], correct: 1 },
      { q: 'Which planet is known as the Red Planet?', choices: ['Venus', 'Jupiter', 'Mars', 'Saturn'], correct: 2 },
      { q: 'What do bees make?', choices: ['Milk', 'Silk', 'Honey', 'Wax crayons'], correct: 2 },
      { q: 'Which ocean is the largest?', choices: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correct: 3 },
      { q: 'What is the name of Oopsie’s mascot?', choices: ['Pip', 'Pop', 'Pup', 'Steve'], correct: 0 },
    ],
  },
];

export const BONUS_TRAITS = [
  'Bonus trait: you probably hum when you cook.',
  'Bonus trait: you have at least one mysterious drawer.',
  'Bonus trait: plants trust you. Mostly.',
  'Bonus trait: your snack game is elite.',
  'Bonus trait: you once waved at someone who wasn’t waving at you.',
  'Bonus trait: you’d survive a zombie apocalypse for about 3 days.',
  'Bonus trait: you name your devices.',
  'Bonus trait: you are excellent at finding the TV remote.',
];

export const SCORE_LINES = [
  [0, 'Well. That was a quiz. You were there.'],
  [0.4, 'Not bad! The questions were probably rigged anyway.'],
  [0.7, 'Impressive. Somebody’s been paying attention.'],
  [1, 'Perfect score! Pip is applauding with tiny hands.'],
];
