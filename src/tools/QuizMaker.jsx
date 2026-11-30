import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, Pencil, Play, Plus, Save, Trash2, X } from 'lucide-react';
import Pip from '../components/Pip';
import Modal from '../components/Modal';
import FakeLoader from '../components/FakeLoader';
import { useApp } from '../context/AppContext';
import { BONUS_TRAITS, BUILT_IN_QUIZZES, SCORE_LINES } from '../data/quizzes';
import { toolQuips } from '../data/messages';
import { load, save } from '../utils/storage';
import { deckPick, pick, shuffle, uid } from '../utils/random';

const newQuestion = () => ({ id: uid(), q: '', choices: ['', ''], correct: 0 });
const newQuiz = () => ({ id: uid(), type: 'scored', title: '', description: '', emoji: '📝', questions: [newQuestion()] });
const QUIZ_EMOJIS = ['📝', '🧠', '🎓', '🍕', '🐱', '🎬', '🌍', '🎵', '⚽', '🧪', '💖', '🦄'];

const validate = (quiz) => {
  const errors = [];
  if (!quiz.title.trim()) errors.push('Give your quiz a title.');
  if (!quiz.questions.length) errors.push('Add at least one question.');
  quiz.questions.forEach((q, i) => {
    if (!q.q.trim()) errors.push(`Question ${i + 1} needs some text.`);
    const filled = q.choices.filter((c) => c.trim()).length;
    if (filled < 2) errors.push(`Question ${i + 1} needs at least two answers.`);
    if (!q.choices[q.correct]?.trim()) errors.push(`Question ${i + 1}: pick a correct answer that isn’t empty.`);
  });
  return errors;
};

// Strip empty choices and re-map the correct index for play.
const cleanQuiz = (quiz) => ({
  ...quiz,
  questions: quiz.questions.map((q) => {
    const kept = q.choices.map((c, i) => ({ c: c.trim(), i })).filter((x) => x.c);
    return { ...q, choices: kept.map((x) => x.c), correct: Math.max(0, kept.findIndex((x) => x.i === q.correct)) };
  }),
});

/* ---------------- Player ---------------- */
function QuizPlayer({ quiz, preview, onExit, onComplete }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [phase, setPhase] = useState('play'); // play | loading | result
  const [result, setResult] = useState(null);
  const q = quiz.questions[index];
  const isLast = index === quiz.questions.length - 1;
  const options = quiz.type === 'personality' ? q.answers.map((a) => a.text) : q.choices;

  const next = () => {
    const all = [...answers, selected];
    setAnswers(all);
    setSelected(null);
    if (!isLast) return setIndex((i) => i + 1);
    setPhase('loading');
    if (quiz.type === 'personality') {
      const tally = {};
      all.forEach((a, i) => {
        const key = quiz.questions[i].answers[a].result;
        tally[key] = (tally[key] || 0) + 1;
      });
      const max = Math.max(...Object.values(tally));
      // Ties are broken randomly — so retakes can surprise you.
      const key = pick(shuffle(Object.keys(tally).filter((k) => tally[k] === max)));
      setResult({ kind: 'personality', ...quiz.results[key], bonus: pick(BONUS_TRAITS) });
    } else {
      const score = all.filter((a, i) => a === quiz.questions[i].correct).length;
      const ratio = score / quiz.questions.length;
      const line = [...SCORE_LINES].reverse().find(([min]) => ratio >= min)[1];
      setResult({ kind: 'scored', score, total: quiz.questions.length, line, answers: all });
    }
  };

  const restart = () => {
    setIndex(0);
    setAnswers([]);
    setSelected(null);
    setResult(null);
    setPhase('play');
  };

  if (phase === 'loading')
    return (
      <div className="card quiz-player">
        <FakeLoader
          duration={1300}
          messages={['Grading with extremely serious math…', 'Consulting the council…', 'Forwarding your answers to absolutely nobody…', 'Almost done. Probably.']}
          onDone={() => {
            setPhase('result');
            if (!preview) onComplete();
          }}
        />
      </div>
    );

  if (phase === 'result')
    return (
      <div className="card quiz-player quiz-result">
        {preview && <span className="preview-tag">Preview mode — doesn’t count toward achievements</span>}
        {result.kind === 'personality' ? (
          <>
            <div className="quiz-result-emoji" aria-hidden="true">{result.emoji}</div>
            <span className="eyebrow">You are…</span>
            <h2>{result.title}</h2>
            <p>{result.description}</p>
            <p className="muted">{result.bonus}</p>
          </>
        ) : (
          <>
            <Pip expression={result.score === result.total ? 'excited' : result.score / result.total >= 0.5 ? 'happy' : 'disappointed'} size={90} />
            <span className="eyebrow">Your score</span>
            <h2 className="quiz-score">{result.score} / {result.total}</h2>
            <p>{result.line}</p>
            <ol className="quiz-review">
              {quiz.questions.map((qq, i) => {
                const ok = result.answers[i] === qq.correct;
                return (
                  <li key={i} className={ok ? 'ok' : 'bad'}>
                    {ok ? <Check size={16} /> : <X size={16} />}
                    <div>
                      <strong>{qq.q}</strong>
                      <span className="muted">
                        {ok ? `You said ${qq.choices[result.answers[i]]}` : `You said ${qq.choices[result.answers[i]]} · Answer: ${qq.choices[qq.correct]}`}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        <p className="quiz-quip">{deckPick('quiz-quip', toolQuips['quiz-maker'])}</p>
        <div className="tool-actions center">
          <button className="btn btn-primary" onClick={restart}>Play again</button>
          <button className="btn btn-ghost" onClick={onExit}>{preview ? 'Back to editing' : 'All quizzes'}</button>
        </div>
      </div>
    );

  return (
    <div className="card quiz-player">
      <div className="quiz-player-top">
        <button className="btn btn-ghost btn-sm" onClick={onExit}><ArrowLeft size={14} /> Exit</button>
        <span className="muted small">Question {index + 1} of {quiz.questions.length}</span>
      </div>
      {preview && <span className="preview-tag">Preview mode</span>}
      <div className="progress quiz-progress"><span style={{ width: `${(index / quiz.questions.length) * 100}%` }} /></div>
      <h2 className="quiz-question">{q.q}</h2>
      <div className="quiz-options" role="radiogroup" aria-label="Answers">
        {options.map((opt, i) => (
          <button key={i} role="radio" aria-checked={selected === i} className={`quiz-option ${selected === i ? 'selected' : ''}`} onClick={() => setSelected(i)}>
            <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
            {opt}
          </button>
        ))}
      </div>
      <div className="tool-actions end">
        <button className="btn btn-primary" disabled={selected === null} onClick={next}>
          {isLast ? 'See results' : 'Next'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------------- Builder ---------------- */
function QuizBuilder({ initial, onSave, onCancel, onPreview }) {
  const [quiz, setQuiz] = useState(initial);
  const [errors, setErrors] = useState([]);
  const set = (patch) => setQuiz((q) => ({ ...q, ...patch }));
  const setQ = (id, patch) => set({ questions: quiz.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) });

  const trySave = () => {
    const e = validate(quiz);
    setErrors(e);
    if (!e.length) onSave(quiz);
  };
  const tryPreview = () => {
    const e = validate(quiz);
    setErrors(e);
    if (!e.length) onPreview(quiz);
  };

  return (
    <div className="card quiz-builder">
      <div className="quiz-player-top">
        <button className="btn btn-ghost btn-sm" onClick={onCancel}><ArrowLeft size={14} /> Back</button>
        <span className="muted small">{quiz.questions.length} question{quiz.questions.length === 1 ? '' : 's'}</span>
      </div>
      <div className="builder-meta">
        <div className="field">
          <label htmlFor="qz-title">Quiz title</label>
          <input id="qz-title" className="input" value={quiz.title} maxLength={80} placeholder="e.g. How well do you know me?" onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="qz-desc">Description <span className="faint">(optional)</span></label>
          <input id="qz-desc" className="input" value={quiz.description} maxLength={140} placeholder="A short intro for your players" onChange={(e) => set({ description: e.target.value })} />
        </div>
        <div className="field">
          <span className="field-label">Icon</span>
          <div className="emoji-grid small">
            {QUIZ_EMOJIS.map((em) => (
              <button key={em} type="button" className={`emoji-btn ${quiz.emoji === em ? 'selected' : ''}`} onClick={() => set({ emoji: em })} aria-label={`Icon ${em}`} aria-pressed={quiz.emoji === em}>
                {em}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ol className="builder-questions">
        {quiz.questions.map((q, qi) => (
          <li key={q.id} className="builder-q">
            <div className="builder-q-head">
              <strong>Question {qi + 1}</strong>
              <button className="icon-btn danger" disabled={quiz.questions.length === 1} onClick={() => set({ questions: quiz.questions.filter((x) => x.id !== q.id) })} aria-label={`Delete question ${qi + 1}`}>
                <Trash2 size={14} />
              </button>
            </div>
            <input className="input" value={q.q} maxLength={160} placeholder="Type your question…" onChange={(e) => setQ(q.id, { q: e.target.value })} aria-label={`Question ${qi + 1} text`} />
            <div className="builder-choices">
              {q.choices.map((c, ci) => (
                <div key={ci} className={`builder-choice ${q.correct === ci ? 'is-correct' : ''}`}>
                  <label className="correct-radio" title="Mark as correct">
                    <input type="radio" name={`correct-${q.id}`} checked={q.correct === ci} onChange={() => setQ(q.id, { correct: ci })} aria-label={`Answer ${ci + 1} is correct`} />
                    <Check size={14} />
                  </label>
                  <input
                    className="input"
                    value={c}
                    maxLength={100}
                    placeholder={`Answer ${ci + 1}`}
                    onChange={(e) => setQ(q.id, { choices: q.choices.map((x, j) => (j === ci ? e.target.value : x)) })}
                    aria-label={`Question ${qi + 1} answer ${ci + 1}`}
                  />
                  <button
                    className="icon-btn danger"
                    disabled={q.choices.length <= 2}
                    onClick={() =>
                      setQ(q.id, {
                        choices: q.choices.filter((_, j) => j !== ci),
                        correct: q.correct === ci ? 0 : q.correct > ci ? q.correct - 1 : q.correct,
                      })
                    }
                    aria-label={`Remove answer ${ci + 1}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button className="btn btn-ghost btn-sm" disabled={q.choices.length >= 6} onClick={() => setQ(q.id, { choices: [...q.choices, ''] })}>
              <Plus size={14} /> Add answer
            </button>
          </li>
        ))}
      </ol>
      <button className="btn btn-lav" disabled={quiz.questions.length >= 30} onClick={() => set({ questions: [...quiz.questions, newQuestion()] })}>
        <Plus size={16} /> Add question
      </button>

      {errors.length > 0 && (
        <ul className="form-errors" role="alert">
          {errors.slice(0, 5).map((e) => <li key={e}>{e}</li>)}
          {errors.length > 5 && <li>…and {errors.length - 5} more.</li>}
        </ul>
      )}
      <div className="tool-actions end builder-actions">
        <button className="btn btn-ghost" onClick={tryPreview}><Eye size={16} /> Preview</button>
        <button className="btn btn-primary" onClick={trySave}><Save size={16} /> Save quiz</button>
      </div>
    </div>
  );
}

/* ---------------- Main ---------------- */
export default function QuizMaker({ tool }) {
  const { recordAction, toast } = useApp();
  const [mine, setMine] = useState(() => load('quizzes', []));
  const [view, setView] = useState({ name: 'list' });
  const [deleting, setDeleting] = useState(null);

  useEffect(() => save('quizzes', mine), [mine]);

  const saveQuiz = (quiz) => {
    const exists = mine.some((q) => q.id === quiz.id);
    setMine((m) => (exists ? m.map((q) => (q.id === quiz.id ? quiz : q)) : [quiz, ...m]));
    if (!exists) recordAction(tool.id, (s) => ({ quizzesCreated: s.quizzesCreated + 1 }));
    toast(exists ? 'Quiz updated.' : 'Quiz saved! It lives in this browser now.', { emoji: '📝' });
    setView({ name: 'list' });
  };

  const complete = () => recordAction(tool.id, (s) => ({ quizzesCompleted: s.quizzesCompleted + 1 }));

  if (view.name === 'play')
    return <QuizPlayer key={view.quiz.id + (view.preview ? 'p' : '')} quiz={view.quiz} preview={view.preview} onComplete={complete} onExit={() => setView(view.back || { name: 'list' })} />;
  if (view.name === 'edit')
    return (
      <QuizBuilder
        initial={view.quiz}
        onCancel={() => setView({ name: 'list' })}
        onSave={saveQuiz}
        onPreview={(q) => setView({ name: 'play', quiz: cleanQuiz(q), preview: true, back: { name: 'edit', quiz: q } })}
      />
    );

  return (
    <div className="quiz-home">
      <section className="section-head">
        <div>
          <h2>Personality & trivia quizzes</h2>
          <p className="muted">Scientifically questionable. Emotionally accurate.</p>
        </div>
      </section>
      <div className="quiz-grid">
        {BUILT_IN_QUIZZES.map((q) => (
          <article key={q.id} className="quiz-card">
            <span className="quiz-card-emoji" aria-hidden="true">{q.emoji}</span>
            <h3>{q.title}</h3>
            <p className="muted">{q.description}</p>
            <div className="quiz-card-foot">
              <span className="faint small">{q.questions.length} questions · {q.type === 'personality' ? 'Personality' : 'Trivia'}</span>
              <button className="btn btn-primary btn-sm" onClick={() => setView({ name: 'play', quiz: q })}><Play size={14} /> Play</button>
            </div>
          </article>
        ))}
      </div>

      <section className="section-head quiz-mine-head">
        <div>
          <h2>Your quizzes</h2>
          <p className="muted">Build a multiple-choice quiz, then play it or hand your device to a friend.</p>
        </div>
        <button className="btn btn-lav" onClick={() => setView({ name: 'edit', quiz: newQuiz() })}><Plus size={16} /> Create a quiz</button>
      </section>
      {mine.length === 0 ? (
        <div className="empty">
          <Pip expression="excited" size={72} />
          <h3>No quizzes yet</h3>
          <p>Make one about your friends, your favorite show, or how well people know your cat.</p>
          <button className="btn btn-primary btn-sm" onClick={() => setView({ name: 'edit', quiz: newQuiz() })}><Plus size={14} /> Create your first quiz</button>
        </div>
      ) : (
        <div className="quiz-grid">
          {mine.map((q) => (
            <article key={q.id} className="quiz-card mine">
              <span className="quiz-card-emoji" aria-hidden="true">{q.emoji}</span>
              <h3>{q.title}</h3>
              {q.description && <p className="muted">{q.description}</p>}
              <div className="quiz-card-foot">
                <span className="faint small">{q.questions.length} questions</span>
                <div className="quiz-card-actions">
                  <button className="icon-btn" onClick={() => setView({ name: 'edit', quiz: q })} aria-label={`Edit ${q.title}`}><Pencil size={14} /></button>
                  <button className="icon-btn danger" onClick={() => setDeleting(q)} aria-label={`Delete ${q.title}`}><Trash2 size={14} /></button>
                  <button className="btn btn-primary btn-sm" onClick={() => setView({ name: 'play', quiz: cleanQuiz(q) })}><Play size={14} /> Play</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete this quiz?"
        size="sm"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setDeleting(null)}>Keep it</button>
            <button
              className="btn btn-danger"
              onClick={() => {
                setMine((m) => m.filter((x) => x.id !== deleting.id));
                setDeleting(null);
                toast('Quiz deleted. It had a good run.', { emoji: '🗑️' });
              }}
            >
              Delete
            </button>
          </>
        }
      >
        <p>“{deleting?.title}” will be removed from this browser. This can’t be undone.</p>
      </Modal>
    </div>
  );
}
