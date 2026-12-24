import { ArrowRight, Play, ShieldCheck, UserCheck } from "lucide-react";
import { VIDEOS, RESEARCH, EVENTS, CATEGORIES } from "../data";
import { openVideo } from "./Applications";
import { prefillDemo } from "./Events";

const STATS = [
  { to: 2, label: "Wavelengths on one platform", suffix: "", note: "Er:YAG and Nd:YAG" },
  { to: 2940, label: "Er:YAG wavelength (nm)", suffix: "", note: "Reference wavelength" },
  { to: CATEGORIES.length, label: "Specialty categories", suffix: "", note: "Applications library" },
  { to: RESEARCH.length, label: "Research summaries", suffix: "", note: "Linked to sources" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-black py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">About the technology</p>
            <h2 className="h-section mt-4 text-white">Engineering Innovation in <span className="text-red">Laser Technology.</span></h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5" data-reveal>
            Fotona develops the LightWalker dental laser platform. Lasers with Scotty is an independent educational resource that presents its clinical applications, research, and demonstrations for dental professionals.
          </p>
        </div>

        {/* Cinematic feature */}
        <div className="relative mt-14 overflow-hidden rounded-[32px] border border-snow/10 bg-charcoal" data-reveal>
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-video overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <img src="/images/endo-closeup.jpg" alt="Abstract visualization of laser light moving through a root canal" loading="lazy" decoding="async" width={1200} height={800} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/10 via-transparent to-charcoal lg:to-charcoal/90" />
              <button type="button" onClick={() => openVideo("e6")} aria-label="Play root canal applications overview video" className="group absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:scale-105 hover:bg-red hover:text-black">
                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-black/80 px-3 py-1 text-[11px] text-snow backdrop-blur">Cinematic feature · Demonstration placeholder</span>
            </div>
            <div className="p-8 sm:p-10 lg:col-span-5 lg:p-12">
              <h3 className="font-display text-2xl font-semibold text-white">A company history rooted in laser engineering</h3>
              <p className="mt-4 leading-relaxed text-muted">
                Fotona is a laser manufacturer headquartered in Slovenia. Its LightWalker platform brings Er:YAG (2940 nm) and Nd:YAG (1064 nm) wavelengths together for dental work. Company history and corporate facts should be confirmed against Fotona's official materials before publication.
              </p>
              <a href="#applications" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-red hover:text-white">
                See the application library <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4" data-stagger>
          {STATS.map((s) => (
            <div key={s.label} data-item className="glass rounded-3xl p-6 transition hover:border-red/40">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{s.label}</dt>
              <dd className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
                <span data-count data-to={s.to} data-suffix={s.suffix}>{s.to}</span>
              </dd>
              <p className="mt-2 text-xs text-muted/80">{s.note}</p>
            </div>
          ))}
        </dl>

        {/* Educational thumbnails + official vs independent */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Educational video thumbnails</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-stagger>
              {["a1", "a3", "s1", "k2"].map((id) => {
                const v = VIDEOS.find((x) => x.id === id)!;
                return (
                  <button key={id} data-item type="button" onClick={() => openVideo(id)} aria-label={`Play ${v.title}`} className="group relative aspect-video overflow-hidden rounded-2xl border border-snow/10 text-left">
                    <span className="thumb-art absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 grid place-items-center"><Play className="h-6 w-6 fill-white text-white opacity-80 transition group-hover:scale-110 group-hover:text-red" aria-hidden="true" /></span>
                    <span className="absolute inset-x-2 bottom-2 truncate text-[11px] font-semibold text-white">{v.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" data-stagger>
            <div data-item className="rounded-3xl border border-red/30 bg-red/5 p-6">
              <ShieldCheck className="h-6 w-6 text-red" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">Official Fotona product information</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Device specifications, indications, and regulatory details come from Fotona. Refer to Fotona's own materials for official product information.</p>
            </div>
            <div data-item className="rounded-3xl border border-snow/10 bg-black/60 p-6">
              <UserCheck className="h-6 w-6 text-red" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">Independent educational content by Scotty</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Lasers with Scotty is an independent educational resource. It is not officially affiliated with Fotona unless that is explicitly confirmed. Views are Scotty's own.</p>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-muted/70">Upcoming events on this site: {EVENTS.length} listed. <button type="button" onClick={() => prefillDemo({ message: "I'd like information about upcoming LightWalker courses." })} className="text-red underline-offset-4 hover:underline">Ask about upcoming courses</button></p>
      </div>
    </section>
  );
}
