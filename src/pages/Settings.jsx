import { useState } from 'react';
import { Bell, Monitor, Moon, Sun, Trash2, Volume2, VolumeX, Zap } from 'lucide-react';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { playSound } from '../utils/sound';

const FREQS = [
  { id: 'off', label: 'Off', hint: 'Peace and quiet. Achievements still show.' },
  { id: 'rare', label: 'Rare', hint: 'A surprise every now and then.' },
  { id: 'normal', label: 'Normal', hint: 'The intended Oopsie experience.' },
  { id: 'chaotic', label: 'Chaotic', hint: 'You asked for this.' },
];

const THEMES = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

function Toggle({ checked, onChange, label }) {
  return (
    <label className="toggle">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
      <span />
    </label>
  );
}

export default function Settings() {
  useDocumentTitle('Settings');
  const { settings, updateSettings, resetAchievements, clearEverything, toast } = useApp();
  const [confirming, setConfirming] = useState(null);

  const doConfirm = () => {
    if (confirming === 'achievements') {
      resetAchievements();
      toast('Achievements reset. A fresh start. How poetic.', { emoji: '🧹' });
    } else {
      clearEverything();
      toast('All local data cleared. We’ve never met. Hello!', { emoji: '👋' });
    }
    setConfirming(null);
  };

  return (
    <div className="container settings">
      <header className="page-head">
        <span className="eyebrow">Settings</span>
        <h1>Make Oopsie yours</h1>
        <p className="muted">Everything here is saved on this device only.</p>
      </header>

      <div className="settings-grid">
        <section className="card">
          <h2 className="card-title">{settings.sound ? <Volume2 size={20} /> : <VolumeX size={20} />} Sound</h2>
          <div className="setting-row">
            <div>
              <strong>Sound effects</strong>
              <p className="muted">Little blips and boops. Off by default, because we’re polite.</p>
            </div>
            <Toggle checked={settings.sound} onChange={(v) => updateSettings({ sound: v })} label="Sound effects" />
          </div>
          <div className={`setting-row column ${settings.sound ? '' : 'is-disabled'}`}>
            <label htmlFor="volume"><strong>Volume</strong> <span className="muted">{Math.round(settings.volume * 100)}%</span></label>
            <div className="input-row">
              <input
                id="volume"
                className="range"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.volume}
                disabled={!settings.sound}
                onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
              />
              <button className="btn btn-ghost btn-sm" disabled={!settings.sound} onClick={() => playSound('success', settings.volume)}>
                Test
              </button>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="card-title"><Zap size={20} /> Motion</h2>
          <div className="setting-row">
            <div>
              <strong>Animations</strong>
              <p className="muted">Bouncy buttons, wiggles and a floating Pip.</p>
            </div>
            <Toggle checked={settings.animations} onChange={(v) => updateSettings({ animations: v })} label="Animations" />
          </div>
          <div className="setting-row">
            <div>
              <strong>Reduced motion</strong>
              <p className="muted">Keeps things calm and still. Your system preference is respected too.</p>
            </div>
            <Toggle checked={settings.reducedMotion} onChange={(v) => updateSettings({ reducedMotion: v })} label="Reduced motion" />
          </div>
        </section>

        <section className="card">
          <h2 className="card-title"><Bell size={20} /> Surprises</h2>
          <p className="muted">How often Oopsie (and Pip) should interrupt with random nonsense.</p>
          <div className="segmented" role="radiogroup" aria-label="Notification frequency">
            {FREQS.map((f) => (
              <button
                key={f.id}
                role="radio"
                aria-checked={settings.notifications === f.id}
                className={`segment ${settings.notifications === f.id ? 'active' : ''}`}
                onClick={() => updateSettings({ notifications: f.id })}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="setting-hint">{FREQS.find((f) => f.id === settings.notifications)?.hint}</p>
        </section>

        <section className="card">
          <h2 className="card-title"><Sun size={20} /> Theme</h2>
          <p className="muted">Pastel by day, cozy by night.</p>
          <div className="segmented" role="radiogroup" aria-label="Theme">
            {THEMES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="radio"
                aria-checked={settings.theme === id}
                className={`segment ${settings.theme === id ? 'active' : ''}`}
                onClick={() => updateSettings({ theme: id })}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        </section>

        <section className="card danger-zone">
          <h2 className="card-title"><Trash2 size={20} /> Danger zone</h2>
          <div className="setting-row">
            <div>
              <strong>Reset achievements</strong>
              <p className="muted">Clears your trophies and progress stats. Keeps your settings.</p>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => setConfirming('achievements')}>Reset</button>
          </div>
          <div className="setting-row">
            <div>
              <strong>Clear all saved data</strong>
              <p className="muted">Settings, favorites, saved names, quizzes, achievements — everything.</p>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => setConfirming('all')}>Clear all</button>
          </div>
        </section>
      </div>

      <Modal
        open={Boolean(confirming)}
        onClose={() => setConfirming(null)}
        title={confirming === 'all' ? 'Clear everything?' : 'Reset achievements?'}
        size="sm"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setConfirming(null)}>Keep it</button>
            <button className="btn btn-danger" onClick={doConfirm}>Yes, {confirming === 'all' ? 'clear it all' : 'reset'}</button>
          </>
        }
      >
        <p>
          {confirming === 'all'
            ? 'This removes all Oopsie data saved in this browser. It can’t be undone. (This is one of the few dialogs here that actually means it.)'
            : 'Your achievements and progress counters will be wiped. It can’t be undone.'}
        </p>
      </Modal>
    </div>
  );
}
