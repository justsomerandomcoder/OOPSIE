import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { load, save, clearAll as clearStorage, remove } from '../utils/storage';
import { chance, deckPick, pick, todayKey, uid } from '../utils/random';
import { playSound } from '../utils/sound';
import { ACHIEVEMENTS, achievementProgress } from '../data/achievements';
import { betrayalLabels, confirmDialogs, notifications, pipLines, toolQuips } from '../data/messages';

const AppContext = createContext(null);

export const DEFAULT_SETTINGS = {
  sound: false, // muted by default, always
  volume: 0.5,
  animations: true,
  reducedMotion: false,
  notifications: 'normal', // off | rare | normal | chaotic
  theme: 'system', // light | dark | system
};

export const DEFAULT_STATS = {
  toolUses: {},
  interactions: 0,
  cardsCreated: 0,
  namesGenerated: 0,
  decisions: 0,
  stickersCreated: 0,
  quizzesCompleted: 0,
  quizzesCreated: 0,
  eventsSeen: 0,
  specialResults: 0,
  betrayals: 0,
  pipPokes: 0,
  moodsTried: [],
  favoriteNames: [],
  visitDays: [],
  firstVisit: null,
  lastVisit: null,
};

// How often random things happen, per notification setting.
const FREQ = {
  off: { p: 0, cooldown: Infinity, betray: 0 },
  rare: { p: 0.08, cooldown: 120000, betray: 0.04 },
  normal: { p: 0.16, cooldown: 50000, betray: 0.08 },
  chaotic: { p: 0.35, cooldown: 15000, betray: 0.18 },
};

// Oopsie gets progressively more mischievous the more you use it.
export const chaosLevelFor = (interactions) => {
  if (interactions < 4) return 0;
  if (interactions < 15) return 1;
  if (interactions < 40) return 2;
  return 3;
};
const LEVEL_MULT = [0, 0.7, 1, 1.35];

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(() => load('settings', DEFAULT_SETTINGS));
  const [stats, setStats] = useState(() => load('stats', DEFAULT_STATS));
  const [unlocked, setUnlocked] = useState(() => load('achievements', {}));
  const [recent, setRecent] = useState(() => load('recent', []));
  const [favorites, setFavorites] = useState(() => load('favorites', []));
  const [toasts, setToasts] = useState([]);
  const [pip, setPip] = useState({ visible: false, text: '', expression: 'happy', key: 0 });
  const [dialog, setDialog] = useState(null);
  const [isReturning] = useState(() => Boolean(load('stats', DEFAULT_STATS).lastVisit));

  const settingsRef = useRef(settings);
  const statsRef = useRef(stats);
  const lastEventRef = useRef(Date.now());
  const lastBetrayRef = useRef(0);
  const lastActiveRef = useRef(Date.now());
  const pipTimer = useRef(null);
  settingsRef.current = settings;
  statsRef.current = stats;

  // ---------- persistence ----------
  useEffect(() => save('settings', settings), [settings]);
  useEffect(() => save('stats', stats), [stats]);
  useEffect(() => save('achievements', unlocked), [unlocked]);
  useEffect(() => save('recent', recent), [recent]);
  useEffect(() => save('favorites', favorites), [favorites]);

  // ---------- theme & motion ----------
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = settings.theme === 'dark' || (settings.theme === 'system' && mq.matches);
      root.dataset.theme = dark ? 'dark' : 'light';
    };
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [settings.theme]);

  const osReducedMotion = useMemo(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
    [],
  );
  const reduceMotion = settings.reducedMotion || !settings.animations || osReducedMotion;
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
    document.documentElement.classList.toggle('no-animations', !settings.animations);
  }, [reduceMotion, settings.animations]);

  // ---------- visits ----------
  useEffect(() => {
    const today = todayKey();
    setStats((s) => ({
      ...s,
      visitDays: s.visitDays.includes(today) ? s.visitDays : [...s.visitDays, today].slice(-60),
      firstVisit: s.firstVisit || today,
      lastVisit: Date.now(),
    }));
  }, []);

  // ---------- sound ----------
  const sound = useCallback((name) => {
    const s = settingsRef.current;
    if (s.sound) playSound(name, s.volume);
  }, []);

  // ---------- toasts ----------
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback(
    (message, opts = {}) => {
      const id = uid();
      const item = { id, message, type: opts.type || 'info', emoji: opts.emoji, title: opts.title };
      setToasts((t) => [...t.slice(-3), item]);
      setTimeout(() => dismissToast(id), opts.duration || 3800);
      return id;
    },
    [dismissToast],
  );

  // ---------- Pip ----------
  const pipSay = useCallback((text, expression = 'happy', duration = 4500) => {
    clearTimeout(pipTimer.current);
    setPip((p) => ({ visible: true, text, expression, key: p.key + 1 }));
    pipTimer.current = setTimeout(() => setPip((p) => ({ ...p, visible: false })), duration);
  }, []);
  const pipHide = useCallback(() => {
    clearTimeout(pipTimer.current);
    setPip((p) => ({ ...p, visible: false }));
  }, []);

  const pokePip = useCallback(() => {
    setStats((s) => ({ ...s, pipPokes: s.pipPokes + 1 }));
    const pokes = statsRef.current.pipPokes + 1;
    const expr = pokes > 8 ? pick(['disappointed', 'mischievous', 'shocked']) : pick(['shocked', 'excited', 'confused', 'happy']);
    const line = pokes === 10 ? 'Ten pokes. We’re basically best friends now.' : deckPick('pip-poke', pipLines.poke);
    pipSay(line, expr, 3500);
    sound('pop');
  }, [pipSay, sound]);

  // Greet once per session, a moment after arriving.
  useEffect(() => {
    const t = setTimeout(() => {
      if (settingsRef.current.notifications === 'off') return;
      if (sessionStorage.getItem('oopsie:greeted')) return;
      sessionStorage.setItem('oopsie:greeted', '1');
      if (isReturning) pipSay(pick(pipLines.greeting.slice(0, 1).concat(['Welcome back. I missed you. A normal amount.'])), 'happy');
      else pipSay('Hi! I’m Pip. Click around, I’ll be over here.', 'excited', 5000);
    }, 2500);
    return () => clearTimeout(t);
  }, [isReturning, pipSay]);

  // ---------- confirm dialogs ----------
  const confirm = useCallback(
    (d) =>
      new Promise((resolve) => {
        setDialog({ ...d, resolve });
      }),
    [],
  );
  const closeDialog = useCallback(
    (result) => {
      setDialog((d) => {
        d?.resolve?.(result);
        return null;
      });
    },
    [],
  );

  // ---------- random events ----------
  const markEventSeen = useCallback(() => setStats((s) => ({ ...s, eventsSeen: s.eventsSeen + 1 })), []);

  const maybeEvent = useCallback(
    (context = {}) => {
      const s = settingsRef.current;
      const f = FREQ[s.notifications] || FREQ.normal;
      const level = chaosLevelFor(statsRef.current.interactions);
      const now = Date.now();
      if (!f.p || level === 0) return;
      if (now - lastEventRef.current < f.cooldown) return;
      const p = f.p * LEVEL_MULT[level] * (context.idle ? 0.5 : 1);
      if (!chance(p)) return;
      lastEventRef.current = now;

      const options = ['notification'];
      if (level >= 1) options.push('pip');
      if (context.tool && toolQuips[context.tool]) options.push('quip', 'quip');
      if (level >= 2) options.push('pip', 'notification');
      const kind = pick(options);

      if (kind === 'notification') {
        toast(deckPick('notif', notifications), { type: 'oopsie', emoji: pick(['🔔', '📣', '🫧', '💌', '🧐']) });
      } else if (kind === 'quip') {
        pipSay(deckPick(`quip-${context.tool}`, toolQuips[context.tool]), pick(['mischievous', 'happy', 'excited']));
      } else {
        pipSay(deckPick('pip-idle', pipLines.idle), pick(['mischievous', 'confused', 'sleepy', 'happy', 'disappointed']));
      }
      sound('pop');
      markEventSeen();
    },
    [toast, pipSay, sound, markEventSeen],
  );

  // Occasional idle events — only while the visitor is actually around.
  useEffect(() => {
    const onActive = () => (lastActiveRef.current = Date.now());
    window.addEventListener('pointerdown', onActive);
    window.addEventListener('keydown', onActive);
    const id = setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastActiveRef.current > 120000) return;
      maybeEvent({ idle: true });
    }, 45000);
    return () => {
      clearInterval(id);
      window.removeEventListener('pointerdown', onActive);
      window.removeEventListener('keydown', onActive);
    };
  }, [maybeEvent]);

  // ---------- tracking ----------
  // Call whenever a tool's main action actually happens.
  const recordAction = useCallback(
    (toolId, patch) => {
      setStats((s) => {
        const extra = typeof patch === 'function' ? patch(s) : patch || {};
        return {
          ...s,
          ...extra,
          interactions: s.interactions + 1,
          toolUses: toolId ? { ...s.toolUses, [toolId]: (s.toolUses[toolId] || 0) + 1 } : s.toolUses,
        };
      });
      if (toolId) setRecent((r) => [toolId, ...r.filter((x) => x !== toolId)].slice(0, 6));
      setTimeout(() => maybeEvent({ tool: toolId }), 900);
    },
    [maybeEvent],
  );

  const updateStats = useCallback((patch) => {
    setStats((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const recordSpecial = useCallback(() => {
    setStats((s) => ({ ...s, specialResults: (s.specialResults || 0) + 1 }));
  }, []);

  const visitTool = useCallback((toolId) => {
    setRecent((r) => [toolId, ...r.filter((x) => x !== toolId)].slice(0, 6));
  }, []);

  const toggleFavorite = useCallback(
    (toolId) => {
      setFavorites((f) => {
        const has = f.includes(toolId);
        toast(has ? 'Removed from favorites.' : 'Added to favorites. Good taste.', { emoji: has ? '💔' : '💖' });
        return has ? f.filter((x) => x !== toolId) : [...f, toolId];
      });
    },
    [toast],
  );

  // ---------- button betrayal ----------
  // Returns null most of the time. Otherwise a harmless, still-functional twist.
  const betray = useCallback(
    ({ allowConfirm = true } = {}) => {
      const f = FREQ[settingsRef.current.notifications] || FREQ.normal;
      const level = chaosLevelFor(statsRef.current.interactions);
      if (!f.betray || level < 1) return null;
      if (Date.now() - lastBetrayRef.current < 20000) return null;
      if (!chance(f.betray * LEVEL_MULT[level])) return null;
      lastBetrayRef.current = Date.now();
      const kinds = ['label', 'wiggle', 'label'];
      if (level >= 2) kinds.push('toast');
      if (level >= 2 && allowConfirm) kinds.push('confirm');
      const kind = pick(kinds);
      setStats((s) => ({ ...s, betrayals: s.betrayals + 1, eventsSeen: s.eventsSeen + 1 }));
      return {
        kind,
        label: deckPick('betray-label', betrayalLabels),
        dialog: deckPick('confirm', confirmDialogs),
      };
    },
    [],
  );

  // ---------- achievements ----------
  useEffect(() => {
    const fresh = ACHIEVEMENTS.filter((a) => !unlocked[a.id] && achievementProgress(a, stats).done);
    if (!fresh.length) return;
    setUnlocked((u) => {
      const next = { ...u };
      fresh.forEach((a) => (next[a.id] = Date.now()));
      return next;
    });
    fresh.forEach((a, i) => {
      setTimeout(() => {
        toast(a.description, { type: 'achievement', title: `Achievement: ${a.title}`, emoji: a.emoji, duration: 5000 });
        sound('achievement');
      }, i * 700);
    });
    setTimeout(() => pipSay(deckPick('pip-ach', pipLines.achievement), 'excited', 3500), 400);
  }, [stats, unlocked, toast, sound, pipSay]);

  const resetAchievements = useCallback(() => {
    setUnlocked({});
    setStats((s) => ({
      ...DEFAULT_STATS,
      visitDays: [todayKey()],
      firstVisit: s.firstVisit,
      lastVisit: Date.now(),
    }));
    remove('achievements');
  }, []);

  const clearEverything = useCallback(() => {
    clearStorage();
    setSettings(DEFAULT_SETTINGS);
    setRecent([]);
    setFavorites([]);
    setUnlocked({});
    setStats({ ...DEFAULT_STATS, visitDays: [todayKey()], firstVisit: todayKey(), lastVisit: Date.now() });
  }, []);

  const updateSettings = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);

  const value = {
    settings,
    updateSettings,
    reduceMotion,
    stats,
    updateStats,
    recordAction,
    recordSpecial,
    visitTool,
    unlocked,
    recent,
    favorites,
    toggleFavorite,
    toasts,
    toast,
    dismissToast,
    pip,
    pipSay,
    pipHide,
    pokePip,
    dialog,
    confirm,
    closeDialog,
    betray,
    sound,
    isReturning,
    chaosLevel: chaosLevelFor(stats.interactions),
    resetAchievements,
    clearEverything,
    maybeEvent,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
