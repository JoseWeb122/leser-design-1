import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { RESEARCH, type ResearchItem } from "../data";

const CATS: ("All Research" | ResearchItem["category"])[] = [
  "All Research",
  "Periodontics & Implants",
  "Restorative",
  "Endodontics",
  "Sleep & Other",
  "Surgery & TMJ",
  "Aesthetics",
  "Pediatrics",
];
const PAGE = 6;

export default function Research() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All Research");
  const [limit, setLimit] = useState(PAGE);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH.filter((r) => {
      const matchCat = cat === "All Research" || r.category === cat;
      const matchQ = !q || [r.title, r.summary, r.studyType, r.source, r.category].join(" ").toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, cat]);

  const shown = results.slice(0, limit);
  const filtersActive = query !== "" || cat !== "All Research";
  const clear = () => { setQuery(""); setCat("All Research"); setLimit(PAGE); };

  return (
    <section id="research" className="relative bg-mist py-24 text-black lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow !text-crimson">Research library</p>
            <h2 className="h-section mt-4">Clinical Research. <span className="text-crimson">Evidence. Innovation.</span></h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5" data-reveal>
            Summaries of published studies and references on laser dentistry, drawn from the reference site. Read each original source for full methodology and results. Summaries are not clinical advice.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-crimson/10 bg-white p-5 shadow-[0_1px_2px_rgba(10,10,10,0.04)] sm:p-7" data-reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full lg:max-w-md">
              <span className="sr-only">Search research</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }}
                placeholder="Search titles, topics, journals…"
                className="field !pl-11"
              />
            </label>
            <div className="flex items-center gap-3">
              <p className="text-sm text-slate-500" aria-live="polite">{results.length} of {RESEARCH.length} studies</p>
              {filtersActive && (
                <button type="button" onClick={clear} className="inline-flex items-center gap-1.5 rounded-full border border-crimson/20 px-3 py-1.5 text-xs font-semibold text-crimson hover:border-red min-h-9">
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
                </button>
              )}
            </div>
          </div>
          <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1">
            {CATS.map((c) => {
              const n = c === "All Research" ? RESEARCH.length : RESEARCH.filter((r) => r.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => { setCat(c); setLimit(PAGE); }}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition min-h-9 sm:text-sm ${cat === c ? "border-black bg-black text-white" : "border-crimson/15 text-crimson hover:border-red"}`}
                >
                  {c} <span className="opacity-60">{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-crimson/25 p-12 text-center">
            <p className="font-display text-lg font-semibold">No studies match these filters.</p>
            <button type="button" onClick={clear} className="btn-dark mt-5">Clear filters</button>
          </div>
        ) : (
          <div key={`${cat}-${query}`} className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-stagger>
            {shown.map((r) => (
              <article key={r.id} data-item className="group flex flex-col rounded-3xl border border-crimson/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-red/50 hover:shadow-[0_24px_50px_-30px_rgba(176,18,28,0.5)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-red">{r.category}</span>
                  <span className="rounded-full bg-snow px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-crimson">{r.studyType}</span>
                </div>
                <h3 className="mt-4 font-display text-[17px] font-semibold leading-snug text-black">{r.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{r.summary}</p>
                <div className="mt-5 border-t border-crimson/10 pt-4">
                  <p className="text-xs text-slate-500">{r.source}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson transition hover:gap-2.5 hover:text-red">
                    Read Research <span className="sr-only">: {r.title} (opens in new tab)</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {limit < results.length && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-outline-light !px-8">
              Load more research ({results.length - limit} remaining)
            </button>
          </div>
        )}
        <p className="mt-10 text-center text-xs text-slate-500">Study summaries were prepared from the reference site. Verify details in the original publication before citing.</p>
      </div>
    </section>
  );
}
