import { ArrowRight, Moon, Smile, Sparkles, Play } from "lucide-react";
import { VIDEOS } from "../data";
import { openVideo } from "./Applications";

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-red/25 bg-red/10 px-3 py-1 text-xs font-medium text-snow">{children}</span>;
}

function MiniGallery({ ids }: { ids: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-3" data-stagger>
      {ids.map((id) => {
        const v = VIDEOS.find((x) => x.id === id)!;
        return (
          <button key={id} data-item type="button" onClick={() => openVideo(id)} aria-label={`Play ${v.title}, ${v.duration}`} className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-snow/10 text-left">
            <span className="thumb-art absolute inset-0" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-red group-hover:text-black">
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-1">
              <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-white">{v.title}</span>
              <span className="shrink-0 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-snow">{v.duration}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SweepsVisual() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-snow/10 bg-black">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="glow-pulse absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/15 blur-[70px]" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* tooth outline */}
        <path d="M150 40 C 120 40, 110 80, 120 120 C 128 160, 150 170, 165 210 C 172 232, 176 262, 186 278 C 194 288, 206 288, 214 278 C 224 262, 228 232, 235 210 C 250 170, 272 160, 280 120 C 290 80, 280 40, 250 40 C 230 40, 220 60, 200 60 C 180 60, 170 40, 150 40 Z" fill="none" stroke="#F5F2F2" strokeOpacity="0.25" strokeWidth="1.2" />
        {/* canal */}
        <path d="M200 60 C 200 110, 196 150, 200 200 C 203 232, 200 255, 200 280" fill="none" stroke="#E11D2E" strokeOpacity="0.35" strokeWidth="10" strokeLinecap="round" />
        <path d="M200 60 C 200 110, 196 150, 200 200 C 203 232, 200 255, 200 280" fill="none" stroke="#E11D2E" strokeWidth="2" strokeLinecap="round" className="dash-flow" />
        {/* laser pulses */}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="200" cy="90" r="4" fill="#E11D2E">
            <animate attributeName="cy" values="70;270" dur="2.6s" begin={`${i * 0.85}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin={`${i * 0.85}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {/* cavitation bubbles */}
        {[[186, 130], [212, 165], [190, 205], [208, 240]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="none" stroke="#F5F2F2" strokeOpacity="0.7">
            <animate attributeName="r" values="2;9;2" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.1;0.8;0.1" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
        <span className="glass rounded-lg px-3 py-1.5 text-[11px] text-snow">1 · Irrigant delivered</span>
        <span className="glass rounded-lg px-3 py-1.5 text-[11px] text-snow">2 · Laser energy activates fluid</span>
        <span className="glass rounded-lg px-3 py-1.5 text-[11px] text-snow">3 · Canal cleaned</span>
      </div>
      <span className="absolute right-4 top-4 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-red">Concept animation</span>
    </div>
  );
}

export default function Features() {
  return (
    <>
      {/* TWINLIGHT */}
      <section id="twinlight" className="relative overflow-hidden bg-white py-24 text-black lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:gap-20 lg:px-8">
          <div className="relative lg:order-2 lg:col-span-6" data-reveal>
            <div className="relative overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(10,10,10,0.6)]">
              <div className="absolute inset-0 overflow-hidden" data-parallax="50">
                <img src="/images/clinic-ambient.jpg" alt="Dental treatment operatory with soft red ambient lighting" loading="lazy" decoding="async" width={1200} height={900} className="h-[118%] w-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red">Periodontal research</p>
                <p className="mt-1 text-sm text-snow">Combined Nd:YAG/Er:YAG therapy added to non-surgical treatment improved probing depth and attachment level at 2 months in a randomized trial.</p>
              </div>
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-6">
            <p className="eyebrow !text-crimson" data-reveal>TwinLight</p>
            <h2 className="h-section mt-4 text-black" data-reveal>Precision Across <span className="text-crimson">Periodontal Applications.</span></h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600" data-reveal>
              TwinLight is the periodontal application set within the LightWalker library. It draws on the combined Nd:YAG and Er:YAG approach described in the periodontal research on this site, used alongside conventional care.
            </p>
            <ul className="mt-8 space-y-3" data-stagger>
              {["Periodontal disease treatment, as an adjunct to non-surgical care", "Biofilm reduction supported by laboratory research", "Before-and-after clinical examples (outcomes vary)"].map((t) => (
                <li key={t} data-item className="flex items-start gap-3 text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10" data-reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Video demonstrations</p>
              <MiniGallery ids={["p1", "p2", "p3"]} />
            </div>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <a href="#applications" onClick={() => window.dispatchEvent(new CustomEvent("select-category", { detail: "periodontics" }))} className="btn-dark">
                Explore Applications <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SWEEPS */}
      <section id="sweeps" className="relative overflow-hidden bg-charcoal py-24 lg:py-32">
        <div className="grid-bg absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:gap-20 lg:px-8">
          <div className="lg:col-span-6" data-reveal>
            <SweepsVisual />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow" data-reveal>SWEEPS</p>
            <h2 className="h-section mt-4 text-white" data-reveal>Advanced Laser-Activated <span className="text-red">Irrigation.</span></h2>
            <p className="mt-6 text-lg leading-relaxed text-muted" data-reveal>
              SWEEPS is Fotona's laser-activated irrigation mode for endodontic procedures. In the endodontic research summarized on this site, laser-activated irrigation showed improved smear layer removal and biofilm disruption compared with conventional irrigation.
            </p>
            <div className="mt-8 flex flex-wrap gap-2" data-reveal>
              <Pill>Root canal disinfection</Pill><Pill>Curved canals</Pill><Pill>Lateral canals</Pill><Pill>Photoacoustic irrigation</Pill>
            </div>
            <div className="mt-10" data-reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Clinical video gallery</p>
              <MiniGallery ids={["e2", "e3", "e5"]} />
            </div>
            <div className="mt-10" data-reveal>
              <button type="button" onClick={() => { window.dispatchEvent(new CustomEvent("select-category", { detail: "endodontics" })); document.getElementById("applications")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-primary">
                Explore Endodontics <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Supporting technologies */}
      <section aria-labelledby="support-title" className="relative bg-black py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">Supporting technologies</p>
            <h2 id="support-title" className="h-section mt-4 text-white">NightLase, SmoothLase &amp; LipLase</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3" data-stagger>
            {[
              { icon: Moon, name: "NightLase", cat: "Sleep", text: "Non-invasive laser treatment for snoring. The sleep research summarized on this site reports reduced snoring scores in a sham-controlled trial.", id: "sl1" },
              { icon: Sparkles, name: "SmoothLase", cat: "Aesthetics", text: "Intraoral Er:YAG in smooth mode, described in a clinical study of nasolabial fold wrinkles. The study had no control group.", id: "a1" },
              { icon: Smile, name: "LipLase", cat: "Aesthetics", text: "Lip aesthetic application listed in the Aesthetics library. Explore the demonstration for technique overview.", id: "a2" },
            ].map(({ icon: Icon, name, cat, text, id }) => (
              <article key={name} data-item className="group glass relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-red/40">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-red/0 blur-3xl transition-all duration-700 group-hover:bg-red/20" aria-hidden="true" />
                <div className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-red/10 text-red"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-red">{cat}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">{name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                  <button type="button" onClick={() => openVideo(id)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3 hover:text-red">
                    Watch {name} demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
