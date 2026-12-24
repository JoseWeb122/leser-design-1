import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Info, RotateCcw } from "lucide-react";

type Inputs = {
  treatments: number;
  avgRevenue: number;
  workingDays: number;
  extraProcedures: number;
  extraRevenue: number;
  investment: number;
};

const DEFAULTS: Inputs = {
  treatments: 40,
  avgRevenue: 450,
  workingDays: 20,
  extraProcedures: 8,
  extraRevenue: 350,
  investment: 75000,
};

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Smoothly tweens a displayed number toward its target value. */
function useAnimatedNumber(target: number, duration = 700) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setValue(target); from.current = target; return; }
    const start = performance.now();
    const startVal = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = startVal + (target - startVal) * eased;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

function Field({
  id, label, hint, value, min, max, step, onChange, prefix, suffix,
}: {
  id: string; label: string; hint: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; prefix?: string; suffix?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-black">{label}</label>
        <div className="flex items-center gap-1 rounded-xl border border-crimson/15 bg-white px-3 py-1.5 focus-within:border-red focus-within:ring-4 focus-within:ring-red/20">
          {prefix && <span className="text-sm text-slate-500">{prefix}</span>}
          <input
            id={`${id}-num`}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value}
            aria-label={`${label} numeric value`}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
            }}
            className="w-24 bg-transparent text-right font-display text-base font-semibold tabular-nums text-black outline-none"
          />
          {suffix && <span className="text-sm text-slate-500">{suffix}</span>}
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-describedby={`${id}-hint`}
        className="roi-range w-full cursor-pointer"
        style={{ background: `linear-gradient(to right, #E11D2E ${pct}%, rgba(176,18,28,0.12) ${pct}%)` }}
      />
      <p id={`${id}-hint`} className="text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function Result({ label, value, sub, large }: { label: string; value: string; sub?: string; large?: boolean }) {
  return (
    <div className={`rounded-2xl border border-snow/10 bg-white/[0.04] p-5 ${large ? "sm:col-span-2" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
      <p className={`mt-2 font-display font-semibold tabular-nums text-white ${large ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`} aria-live="polite">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );
}

export default function ROICalculator({ onDiscuss }: { onDiscuss: () => void }) {
  const [inp, setInp] = useState<Inputs>(DEFAULTS);
  const set = (k: keyof Inputs) => (v: number) => setInp((s) => ({ ...s, [k]: v }));

  const calc = useMemo(() => {
    const baseMonthly = inp.treatments * inp.avgRevenue;
    const extraMonthly = inp.extraProcedures * inp.extraRevenue;
    const monthly = baseMonthly + extraMonthly;
    const annual = monthly * 12;
    const extraAnnual = extraMonthly * 12;
    const perDay = inp.workingDays > 0 ? inp.treatments / inp.workingDays : 0;
    const payback = extraMonthly > 0 ? inp.investment / extraMonthly : null;
    return { monthly, annual, extraAnnual, extraMonthly, perDay, payback };
  }, [inp]);

  const aMonthly = useAnimatedNumber(calc.monthly);
  const aAnnual = useAnimatedNumber(calc.annual);
  const aExtra = useAnimatedNumber(calc.extraAnnual);
  const aPerDay = useAnimatedNumber(calc.perDay, 500);
  const aPayback = useAnimatedNumber(calc.payback ?? 0, 600);

  return (
    <section id="roi" className="relative overflow-hidden bg-white py-24 text-black lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow !text-crimson">ROI calculator</p>
            <h2 className="h-section mt-4">Model the <span className="text-crimson">practice potential.</span></h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5" data-reveal>
            Adjust the assumptions below. Every result updates instantly. These are illustrative estimates, not guaranteed financial returns.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Inputs */}
          <div className="glass-light rounded-3xl p-6 sm:p-8 lg:col-span-7" data-reveal>
            <div className="grid gap-9">
              <Field id="roi-treatments" label="Estimated treatments per month" hint="Laser-enabled treatments you perform in a typical month." value={inp.treatments} min={0} max={300} step={1} onChange={set("treatments")} />
              <Field id="roi-avg" label="Average revenue per treatment" hint="Your typical fee for a laser-enabled treatment." value={inp.avgRevenue} min={0} max={3000} step={10} onChange={set("avgRevenue")} prefix="$" />
              <Field id="roi-days" label="Working days per month" hint="Days per month the laser is used in clinic." value={inp.workingDays} min={1} max={31} step={1} onChange={set("workingDays")} suffix="days" />
              <Field id="roi-extra" label="Estimated additional procedures per month" hint="Procedures you expect to add because of the laser." value={inp.extraProcedures} min={0} max={200} step={1} onChange={set("extraProcedures")} />
              <Field id="roi-extra-rev" label="Average revenue per additional procedure" hint="Typical fee for each additional procedure." value={inp.extraRevenue} min={0} max={3000} step={10} onChange={set("extraRevenue")} prefix="$" />
              <Field id="roi-invest" label="Estimated equipment investment" hint="Placeholder. Enter your actual quoted investment." value={inp.investment} min={0} max={250000} step={500} onChange={set("investment")} prefix="$" />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-crimson/10 pt-6">
              <button type="button" onClick={() => setInp(DEFAULTS)} className="btn-outline-light">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset to defaults
              </button>
              <p className="text-xs text-slate-500">Default inputs are sample assumptions.</p>
            </div>
          </div>

          {/* Results */}
          <div className="relative overflow-hidden rounded-3xl bg-black p-6 text-white sm:p-8 lg:col-span-5 lg:sticky lg:top-28 lg:self-start" data-reveal>
            <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="glow-pulse absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red/25 blur-[90px]" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red">Illustrative estimates</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Result large label="Estimated monthly revenue" value={money(aMonthly)} sub="Treatments × fee, plus additional procedures" />
                <Result label="Estimated annual revenue" value={money(aAnnual)} sub="Monthly × 12" />
                <Result label="Estimated additional revenue" value={money(aExtra)} sub="Additional procedures, per year" />
                <Result label="Avg. treatments per working day" value={aPerDay.toFixed(1)} sub="Treatments ÷ working days" />
                <Result
                  label="Estimated recovery period"
                  value={calc.payback === null ? "—" : `${aPayback.toFixed(1)} mo`}
                  sub={calc.payback === null ? "Add additional procedures to estimate" : "Investment ÷ monthly additional revenue"}
                />
              </div>

              <details className="group mt-6 rounded-2xl border border-snow/10 bg-black/50 p-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white">
                  <span className="flex items-center gap-2"><Info className="h-4 w-4 text-red" aria-hidden="true" /> How this is calculated</span>
                  <span className="text-red transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted">
                  <li>Monthly revenue = treatments per month × average revenue per treatment + additional procedures × revenue per additional procedure.</li>
                  <li>Annual revenue = monthly revenue × 12. Additional revenue = additional procedures × their revenue × 12.</li>
                  <li>Recovery period = equipment investment ÷ monthly additional revenue. It is revenue-based, before operating costs, taxes, staffing, supplies, and financing.</li>
                  <li>These figures are illustrative estimates for discussion, not guaranteed financial returns. Your results will depend on your practice.</li>
                </ul>
              </details>

              <button type="button" onClick={onDiscuss} className="btn-primary mt-7 w-full">
                Discuss Your Practice Potential <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .roi-range { -webkit-appearance: none; appearance: none; height: 6px; border-radius: 999px; outline: none; }
        .roi-range::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: #fff; border: 3px solid #E11D2E; box-shadow: 0 0 0 6px rgba(225,29,46,0.15); cursor: grab; }
        .roi-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 3px solid #E11D2E; cursor: grab; }
        .roi-range:focus-visible { box-shadow: 0 0 0 4px rgba(225,29,46,0.35); }
      `}</style>
    </section>
  );
}
