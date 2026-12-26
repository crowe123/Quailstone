import { useState } from 'preact/hooks';
import cfg from '../data/calculator.json';

const money = (n: number) => cfg.locale.currencySymbol + Math.round(n).toLocaleString('en-US');

export default function CostCalculator() {
  const [job, setJob] = useState(cfg.jobs[0].id);
  const [area, setArea] = useState<number>(cfg.inputs[1].default as number);
  const [site, setSite] = useState(cfg.sites[0].id);
  const j = cfg.jobs.find((x) => x.id === job)!;
  const s = cfg.sites.find((x) => x.id === site)!;
  const a = Math.min(Math.max(Number(area) || 0, 0), 10000);
  const demoLow = a * s.demoLow, demoHigh = a * s.demoHigh;
  const rebate = j.rebateEligible && s.lawn ? Math.min(a, cfg.rebate.capSqFt) * cfg.rebate.perSqFt : 0;
  const low = a * j.low + demoLow - rebate, high = a * j.high + demoHigh - rebate;
  const others = cfg.jobs.filter((x) => x.id !== job && x.id !== 'drip');
  const summary = `${j.name}, ${a} ${cfg.locale.areaUnitShort}, ${s.name}: ${money(low)} to ${money(high)}`;
  if (typeof document !== 'undefined') document.querySelectorAll<HTMLInputElement>('[data-field=calculator_result]').forEach((el) => (el.value = summary));
  return (
    <div class="tool">
      <label for="calc-job">{cfg.inputs[0].label}</label>
      <select id="calc-job" value={job} onChange={(e) => setJob((e.target as HTMLSelectElement).value)}>
        {cfg.jobs.map((x) => <option value={x.id}>{x.name}</option>)}
      </select>
      <label for="calc-area">{cfg.inputs[1].label} ({cfg.locale.areaUnit})</label>
      <input id="calc-area" type="number" min={50} max={10000} step={10} value={area} onInput={(e) => setArea(Number((e.target as HTMLInputElement).value))} />
      <div class="presets">{(cfg.inputs[1].presets as number[]).map((p) => <button type="button" aria-pressed={a === p} onClick={() => setArea(p)}>{p.toLocaleString('en-US')}</button>)}</div>
      <label for="calc-site">{cfg.inputs[2].label}</label>
      <select id="calc-site" value={site} onChange={(e) => setSite((e.target as HTMLSelectElement).value)}>
        {cfg.sites.map((x) => <option value={x.id}>{x.name}</option>)}
      </select>
      <div class="result" aria-live="polite">
        <p>Estimated range</p>
        <p class="big">{money(low)} to {money(high)}</p>
        <p>{j.name}: {money(j.low)} to {money(j.high)} per {cfg.locale.areaUnitShort} installed, covering {j.includes}. Source: <a href={j.sourceUrl}>{j.source}</a>.</p>
        <dl>
          <div><dt>Installation</dt><dd>{money(a * j.low)} to {money(a * j.high)}</dd></div>
          {s.demoHigh > 0 && <div><dt>Removal of what is there</dt><dd>{money(demoLow)} to {money(demoHigh)}</dd></div>}
          {rebate > 0 && <div><dt>Turf replacement rebate</dt><dd>− {money(rebate)}</dd></div>}
          {others.map((o) => <div><dt>Same area in {o.name.toLowerCase()}</dt><dd>{money(a * o.low)} to {money(a * o.high)}</dd></div>)}
        </dl>
        {j.rebateEligible && !s.lawn && <p style="margin-top:.75rem">The rebate applies only when living lawn is replaced.</p>}
        {!j.rebateEligible && s.lawn && <p style="margin-top:.75rem">Only low-water planting earns the turf rebate; {j.name.toLowerCase()} does not.</p>}
        <p style="margin-top:.75rem;font-size:.95rem;opacity:.85">{cfg.disclaimer}</p>
      </div>
    </div>
  );
}
