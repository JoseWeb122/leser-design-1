import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { openVideo } from "./Applications";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[index];
  const go = (n: number) => setIndex((n + total) % total);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden bg-charcoal py-24 lg:py-32">
      <div className="glow-pulse absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-red/10 blur-[120px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow justify-center">Testimonials</p>
          <h2 id="testimonials-title" className="h-section mt-4 text-white">Trusted by <span className="text-red">Dental Professionals.</span></h2>
          <p className="mt-5 text-sm text-muted">Quote slots are placeholders. Only verified, permitted testimonials should be published here.</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl items-center gap-10 lg:grid-cols-12" onKeyDown={onKey} role="region" aria-roledescription="carousel" aria-label="Testimonials" tabIndex={0}>
          <div className="lg:col-span-4" data-reveal>
            <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-[28px] border border-snow/15 bg-black shadow-[0_30px_60px_-30px_rgba(225,29,46,0.4)] sm:w-56 lg:w-full lg:max-w-[260px]">
              <div className="thumb-art absolute inset-0" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-6xl font-semibold text-white/80" aria-hidden="true">{t.initials}</span>
              </div>
              <span className="absolute bottom-3 left-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-snow">Portrait placeholder</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div key={t.id} className="glass relative rounded-3xl p-7 sm:p-10" aria-live="polite" style={{ animation: "fadeUp .7s ease both" }}>
              <Quote className="h-10 w-10 text-red/60" aria-hidden="true" />
              <p className="mt-5 font-display text-xl leading-relaxed text-white sm:text-2xl">{t.quote}</p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-snow/10 pt-6">
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-muted">{t.title}</p>
                </div>
                {t.videoId && (
                  <button type="button" onClick={() => openVideo(t.videoId!)} className="btn-ghost !py-2.5 text-xs">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Video testimonial demo
                  </button>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((x, i) => (
                  <button
                    key={x.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1} of ${total}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-red" : "w-2 bg-snow/30 hover:bg-snow/60"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-snow/20 text-white transition hover:border-red hover:text-red"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-snow/20 text-white transition hover:border-red hover:text-red"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
