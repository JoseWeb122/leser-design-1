import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Play, Film, Layers } from "lucide-react";
import { CATEGORIES, VIDEOS, type CategoryId, type VideoItem } from "../data";

const INITIAL_COUNT = 3;

export function openVideo(id: string) {
  window.dispatchEvent(new CustomEvent("open-video", { detail: id }));
}

function VideoThumb({ video, index }: { video: VideoItem; index: number }) {
  return (
    <article data-item className="group flex flex-col overflow-hidden rounded-2xl border border-crimson/10 bg-white shadow-[0_1px_2px_rgba(10,10,10,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(176,18,28,0.45)]">
      <button
        type="button"
        onClick={() => openVideo(video.id)}
        aria-label={`Play ${video.title}, ${video.duration}`}
        className="thumb-art relative aspect-video w-full overflow-hidden text-left"
      >
        <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 320 180" preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${40 + i * 25} C 80 ${10 + i * 25}, 160 ${80 + i * 20}, 320 ${30 + i * 25}`}
              fill="none"
              stroke="#E11D2E"
              strokeOpacity={0.15 + i * 0.08}
              strokeWidth="1"
              className="dash-flow"
              style={{ animationDelay: `${index * 0.2 + i * 0.3}s` }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-all duration-500 group-hover:scale-110 group-hover:bg-red group-hover:text-black">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-snow backdrop-blur">Demo placeholder</span>
        <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 font-mono text-xs text-white">{video.duration}</span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-[15px] font-semibold leading-snug text-black">{video.title}</h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{video.summary}</p>
        <button type="button" onClick={() => openVideo(video.id)} className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-crimson transition hover:gap-3 hover:text-red">
          Watch video <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

export default function Applications() {
  const [active, setActive] = useState<CategoryId>("restorative");
  const [expanded, setExpanded] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const category = CATEGORIES.find((c) => c.id === active)!;
  const videos = useMemo(() => VIDEOS.filter((v) => v.category === active), [active]);
  const visible = expanded ? videos : videos.slice(0, INITIAL_COUNT);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<CategoryId>).detail;
      setActive(id);
      setExpanded(false);
    };
    window.addEventListener("select-category", handler);
    return () => window.removeEventListener("select-category", handler);
  }, []);

  const pick = (id: CategoryId) => {
    setActive(id);
    setExpanded(false);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % CATEGORIES.length;
    if (e.key === "ArrowLeft") next = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = CATEGORIES.length - 1;
    const cat = CATEGORIES[next];
    pick(cat.id);
    tabRefs.current[cat.id]?.focus();
  };

  return (
    <section id="applications" className="relative bg-mist py-24 text-black lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-crimson" data-reveal>Application library</p>
            <h2 className="h-section mt-4 text-black" data-reveal>
              Explore clinical applications <span className="text-crimson">by specialty.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5" data-reveal>
            Nine specialty categories, each with clinical video demonstrations. Choose a specialty, preview the procedures, then open any video in the player.
          </p>
        </div>

        {/* Category navigation */}
        <div role="tablist" aria-label="Specialty categories" className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0" data-reveal>
          {CATEGORIES.map((c, i) => {
            const count = VIDEOS.filter((v) => v.category === c.id).length;
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                ref={(el) => { tabRefs.current[c.id] = el; }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={selected}
                aria-controls="app-panel"
                tabIndex={selected ? 0 : -1}
                onKeyDown={(e) => onKey(e, i)}
                onClick={() => pick(c.id)}
                className={`group relative shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 min-h-11 ${
                  selected
                    ? "border-black bg-black text-white shadow-[0_12px_30px_-12px_rgba(10,10,10,0.6)]"
                    : "border-crimson/15 bg-white text-crimson hover:border-red hover:text-black"
                }`}
              >
                {c.name}
                <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${selected ? "bg-red text-black" : "bg-crimson/8 text-crimson/70"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div id="app-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10 grid gap-10 lg:grid-cols-12" key={active}>
          <aside className="relative overflow-hidden rounded-3xl bg-black p-7 text-white lg:col-span-4 lg:sticky lg:top-28 lg:self-start lg:p-8" data-reveal>
            <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="glow-pulse absolute -right-20 -top-20 h-60 w-60 rounded-full bg-red/25 blur-[80px]" aria-hidden="true" />
            <div className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/10 px-3 py-1 text-xs font-semibold text-red">
                <Film className="h-3.5 w-3.5" aria-hidden="true" /> {videos.length} videos available
              </div>
              <h3 className="font-display text-3xl font-semibold tracking-tight">{category.name}</h3>
              <p className="mt-4 leading-relaxed text-muted">{category.description}</p>

              <div className="mt-6 flex items-center gap-2 text-sm text-snow/80">
                <Layers className="h-4 w-4 text-red" aria-hidden="true" />
                Topics: {videos.map((v) => v.title).slice(0, 4).join(", ")}{videos.length > 4 ? "…" : ""}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="btn-primary w-full"
                >
                  {expanded ? "Show fewer videos" : `View all ${videos.length} videos`}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-500 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <a href="#events" className="btn-ghost w-full">Hands-on courses for {category.short}</a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" data-stagger>
              {visible.map((v, i) => (
                <VideoThumb key={v.id} video={v} index={i} />
              ))}
            </div>
            {videos.length > INITIAL_COUNT && (
              <div className="mt-8 flex justify-center">
                <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} className="btn-outline-light">
                  {expanded ? "Collapse gallery" : `Expand gallery (${videos.length - INITIAL_COUNT} more)`}
                </button>
              </div>
            )}
            <p className="mt-8 text-xs leading-relaxed text-slate-500">
              Video titles and thumbnails follow the reference library. Durations and playback are demonstration placeholders until the original clinical videos are linked. Nothing shown is a clinical outcome claim.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
