import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, GraduationCap, MapPin, UserRound } from "lucide-react";
import { EVENTS, type EventItem } from "../data";

const FILTERS = ["All", "Hands-On Workshop", "Seminar", "Study Club", "Conference", "Trade Show"] as const;

export function prefillDemo(detail: { message: string; specialty?: string }) {
  window.dispatchEvent(new CustomEvent("prefill-demo", { detail }));
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function EventCard({ e }: { e: EventItem }) {
  return (
    <article data-item className="group flex flex-col overflow-hidden rounded-3xl border border-crimson/10 bg-white shadow-[0_1px_2px_rgba(10,10,10,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(176,18,28,0.5)]">
      <div className="relative overflow-hidden bg-black p-6 text-white">
        <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="glow-pulse absolute -right-10 -top-10 h-40 w-40 rounded-full bg-red/30 blur-[50px]" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-red/30 bg-black/60 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-red">{e.month}</p>
              <p className="font-display text-2xl font-semibold leading-none">{e.day}</p>
            </div>
          </div>
          <span className="rounded-full border border-snow/20 bg-snow/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-snow">{e.type}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug text-black">{e.title}</h3>
        <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
          <li className="flex items-start gap-2.5"><CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{e.dateLabel}</li>
          <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{e.location}</li>
          <li className="flex items-start gap-2.5"><UserRound className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{e.instructor}</li>
          <li className="flex items-start gap-2.5"><GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{e.credits}</li>
        </ul>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-500">{e.description}</p>
        <button
          type="button"
          onClick={() => prefillDemo({ message: `I'm interested in: ${e.title} (${e.dateLabel}). Please send registration details.` })}
          className="btn-dark mt-6 w-full !bg-black group-hover:!bg-red group-hover:!text-black"
        >
          Register / Request Details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function Events() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = useMemo(() => (filter === "All" ? EVENTS : EVENTS.filter((e) => e.type === filter)), [filter]);

  return (
    <section id="events" className="relative bg-mist py-24 text-black lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow !text-crimson">Upcoming courses</p>
            <h2 className="h-section mt-4">Learn. Experience. <span className="text-crimson">Advance.</span></h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5" data-reveal>
            Workshops, seminars, study clubs, and trade-show demonstrations for dental professionals. Event details are taken from the reference site. Confirm dates and fees with the organizer before registering.
          </p>
        </div>

        <div role="group" aria-label="Filter events" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0" data-reveal>
          {FILTERS.map((f) => {
            const count = f === "All" ? EVENTS.length : EVENTS.filter((e) => e.type === f).length;
            if (f !== "All" && count === 0) return null;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition min-h-11 ${filter === f ? "border-black bg-black text-white" : "border-crimson/15 bg-white text-crimson hover:border-red"}`}
              >
                {f} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        <div key={filter} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-stagger>
          {list.map((e) => <EventCard key={e.id} e={e} />)}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-crimson/10 bg-white p-7 sm:flex-row sm:items-center" data-reveal>
          <div>
            <h3 className="font-display text-xl font-semibold">Hosting a study club or in-office demo?</h3>
            <p className="mt-1 text-sm text-slate-600">Request a demonstration and we can discuss formats for your team.</p>
          </div>
          <button type="button" onClick={() => prefillDemo({ message: "I'd like to host a study club or in-office laser demonstration." })} className="btn-dark">Request a Demonstration</button>
        </div>
      </div>
    </section>
  );
}
