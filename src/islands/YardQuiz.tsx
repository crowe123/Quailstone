import { useState } from 'preact/hooks';
import quiz from '../data/quiz.json';

type Scores = Record<string, number>;

export default function YardQuiz() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const qs = quiz.questions as any[];
  const done = step >= qs.length;
  const choose = (i: number) => { const next = [...picks]; next[step] = i; setPicks(next); setStep(step + 1); };
  if (!done) {
    const q = qs[step];
    return (
      <div class="tool">
        <progress max={qs.length} value={step} aria-label={`Question ${step + 1} of ${qs.length}`}></progress>
        <p style="margin:.75rem 0 0;font-size:.95rem;color:var(--muted)">Question {step + 1} of {qs.length}</p>
        <p style="font-family:'Bricolage Grotesque Variable',serif;font-weight:700;font-size:1.4rem;color:var(--primary);margin:.25rem 0 .75rem;line-height:1.2">{q.q}</p>
        {q.a.map((opt: [string, Scores], i: number) => <button type="button" class="opt" aria-pressed={picks[step] === i} onClick={() => choose(i)}>{opt[0]}</button>)}
        {step > 0 && <button type="button" class="opt" style="margin-top:1.25rem;border-style:dashed" onClick={() => setStep(step - 1)}>Back</button>}
      </div>
    );
  }
  const scores: Scores = {};
  picks.forEach((p, i) => Object.entries(qs[i].a[p][1] as Scores).forEach(([k, v]) => (scores[k] = (scores[k] || 0) + v)));
  const kinds = ['full', 'build', 'convert', 'fix'];
  const top = kinds.reduce((best, k) => ((scores[k] || 0) > (scores[best] || 0) ? k : best), 'fix');
  const r = (quiz.results as any)[top];
  const flags = Object.keys(quiz.flags).filter((k) => (scores[k] || 0) > 0);
  const summary = `${r.title}; notes: ${flags.join(', ') || 'none'}`;
  if (typeof document !== 'undefined') document.querySelectorAll<HTMLInputElement>('[data-field=quiz_result]').forEach((el) => (el.value = summary));
  return (
    <div class="tool">
      <div class="result" style="margin-top:0" aria-live="polite">
        <p>Your yard looks like</p>
        <p class="big">{r.title}</p>
        <p>{r.what}</p>
        <p style="margin-top:.75rem">Next step: <a href={r.next.href}>{r.next.label}</a></p>
      </div>
      {flags.length > 0 && <div style="margin-top:1.25rem"><p style="font-weight:700;color:var(--primary);margin:0 0 .5rem">Things that apply to your answers</p><ul style="padding-left:1.25rem;margin:0">{flags.map((k) => <li style="margin:.4rem 0">{(quiz.flags as any)[k]}</li>)}</ul></div>}
      <button type="button" class="opt" style="margin-top:1.25rem;border-style:dashed" onClick={() => { setStep(0); setPicks([]); }}>Start again</button>
    </div>
  );
}
