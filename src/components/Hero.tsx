import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Calculator, CalendarDays, MapPin } from "lucide-react";
import { gsap } from "../lib/motion";
import { EVENTS } from "../data";

const HEADLINE = "Advanced Laser Technology. Limitless Possibilities.".split(" ");

export default function Hero({ onBookDemo }: { onBookDemo: () => void }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-media", { scale: 1.12, opacity: 0, duration: 2.2, ease: "power2.out" })
        .from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.8 }, 0.3)
        .from(".hero-word", { yPercent: 110, rotateX: -40, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.45)
        .from(".hero-sub", { y: 24, opacity: 0, duration: 1 }, 1.0)
        .from(".hero-copy", { y: 20, opacity: 0, duration: 1 }, 1.15)
        .from(".hero-cta", { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 }, 1.3)
        .from(".hero-strip", { y: 40, opacity: 0, duration: 1.1 }, 1.5)
        .from(".hero-scroll", { opacity: 0, duration: 1 }, 1.8);
      gsap.to(".hero-media-inner", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const next = EVENTS[0];

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden bg-black">
      <div className="hero-media absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-media-inner absolute -inset-y-[10%] inset-x-0">
          <img
            src="/images/hero-lightwalker.jpg"
            alt="LightWalker dental laser system in a dark, red-lit clinical treatment room"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[65%_center] opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="glow-pulse absolute -right-32 top-1/4 h-[38rem] w-[38rem] rounded-full bg-red/20 blur-[120px]" />
        <div className="absolute left-0 right-0 top-[28%] h-px overflow-hidden">
          <div className="beam-line h-px w-1/3 bg-gradient-to-r from-transparent via-red to-transparent" />
        </div>
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-7xl content-center px-5 pb-40 pt-32 lg:px-8 lg:pb-44">
        <div className="max-w-3xl">
          <p className="hero-eyebrow eyebrow mb-6">Independent LightWalker education · Scotty</p>
          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ perspective: 800 }}>
            {HEADLINE.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-top">
                <span className="hero-word inline-block origin-bottom">{w}{i < HEADLINE.length - 1 ? "\u00A0" : ""}</span>
              </span>
            ))}
          </h1>
          <h2 className="hero-sub mt-6 max-w-2xl font-display text-lg font-medium leading-relaxed text-snow sm:text-xl">
            Built for Restorative, Endo, Perio, Implants, Oral Surgery, TMJ, Snoring, Pediatrics &amp; Aesthetics.
          </h2>
          <p className="hero-copy mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Explore advanced LightWalker dental laser technology, clinical applications, educational resources, and hands-on demonstrations designed for modern dental professionals.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="#applications" className="hero-cta btn-primary">
              Explore Applications <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onBookDemo} className="hero-cta btn-ghost">Book a Demo</button>
            <a href="#roi" className="hero-cta group inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-red transition hover:text-white">
              <Calculator className="h-4 w-4" aria-hidden="true" /> Calculate Your ROI
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Announcement strip */}
      <div className="hero-strip absolute inset-x-0 bottom-0 border-t border-snow/10 bg-charcoal/70 backdrop-blur-xl">
        <a href="#events" className="marquee-wrap group flex items-center overflow-hidden py-3.5">
          <span className="z-10 mx-5 hidden shrink-0 items-center gap-2 rounded-full bg-red px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-black sm:inline-flex">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Upcoming
          </span>
          <div className="flex w-max items-center">
            <div className="marquee-track flex w-max shrink-0 items-center gap-10 pr-10 text-sm text-snow">
              {[0, 1].map((k) => (
                <div key={k} className="flex items-center gap-10" aria-hidden={k === 1}>
                  {EVENTS.slice(0, 4).map((e) => (
                    <span key={e.id + k} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                      <span className="font-semibold text-white">{e.dateLabel.split("·")[0].trim()}</span>
                      <span className="text-muted">{e.title.length > 60 ? e.title.slice(0, 58) + "…" : e.title}</span>
                      <MapPin className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                      <span className="text-muted">{e.location.split(",")[0]}</span>
                      <span className="text-red/40">◆</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <span className="sr-only">Upcoming courses and events: view the events section</span>
          <span className="mr-5 hidden shrink-0 text-red transition group-hover:translate-x-1 md:block" aria-hidden="true">{next ? "View events →" : ""}</span>
        </a>
      </div>

      <a href="#tech" aria-label="Scroll to technology introduction" className="hero-scroll absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted lg:flex">
        Scroll
        <span className="bounce-y grid h-9 w-6 place-items-start justify-center rounded-full border border-snow/25 pt-1.5">
          <ArrowDown className="h-3 w-3 text-red" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
