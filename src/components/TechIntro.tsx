import { BookOpen, Layers, Microscope, Sparkles, Zap } from "lucide-react";

const FEATURES = [
  { icon: Zap, title: "Dual-wavelength technology", text: "One platform built around two wavelengths: Er:YAG at 2940 nm and Nd:YAG at 1064 nm." },
  { icon: Layers, title: "Multiple dental applications", text: "A single system spanning restorative, endodontic, periodontal, surgical, sleep, pediatric, and aesthetic work." },
  { icon: Sparkles, title: "Advanced treatment protocols", text: "Application-specific protocols presented by category, so you can browse by the procedure in front of you." },
  { icon: BookOpen, title: "Clinical education & demos", text: "Video demonstrations, research summaries, and hands-on courses for dental professionals." },
];

export default function TechIntro() {
  return (
    <section id="tech" className="relative overflow-hidden bg-charcoal py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Product image */}
        <div className="relative lg:col-span-6" data-reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-snow/10 bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 overflow-hidden" data-parallax="60">
              <img
                src="/images/lightwalker-product.jpg"
                alt="LightWalker dental laser product presentation"
                loading="lazy"
                decoding="async"
                width={1200}
                height={1000}
                className="h-[120%] w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/70 to-transparent" />

            {/* Wavelength cards */}
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-3 sm:inset-x-6 sm:bottom-6">
              <div className="glass rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red">Er:YAG</p>
                <p className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                  <span data-count data-to="2940">2,940</span> <span className="text-base text-muted">nm</span>
                </p>
                <p className="mt-1 text-xs text-muted">Wavelength 1</p>
              </div>
              <div className="glass rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red">Nd:YAG</p>
                <p className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                  <span data-count data-to="1064">1,064</span> <span className="text-base text-muted">nm</span>
                </p>
                <p className="mt-1 text-xs text-muted">Wavelength 2</p>
              </div>
            </div>
          </div>
          <div className="glow-pulse absolute -z-10 -bottom-10 -left-10 h-64 w-64 rounded-full bg-red/20 blur-[90px]" aria-hidden="true" />
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <p className="eyebrow" data-reveal>The LightWalker platform</p>
          <h2 className="h-section mt-5 text-white" data-reveal>
            Two Lasers. One System. <span className="text-red">Every Specialty.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted" data-reveal>
            LightWalker combines Er:YAG (2940 nm) and Nd:YAG (1064 nm) wavelengths in a single dental laser platform. The result is one system that is referenced across the full range of specialties on this site.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2" data-stagger>
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                data-item
                className="group relative overflow-hidden rounded-2xl border border-snow/10 bg-black/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-red/40 hover:shadow-[0_20px_40px_-24px_rgba(225,29,46,0.5)]"
              >
                <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-red to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-red/25 bg-red/10 text-red transition-colors group-hover:bg-red group-hover:text-black">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs text-muted" data-reveal>
            <Microscope className="h-4 w-4 text-red" aria-hidden="true" />
            Wavelengths as stated on the reference site. Consult official Fotona product material for full specifications.
          </p>
        </div>
      </div>
    </section>
  );
}
