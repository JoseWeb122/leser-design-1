import { ArrowRight, GraduationCap, MapPin, Stethoscope } from "lucide-react";
import { SITE } from "../data";
import { prefillDemo } from "./Events";

// PLACEHOLDER: Replace bio, background, and portrait with Scotty's approved content.
const BIO = [
  "[Placeholder biography] Scotty is a dental laser educator who works with dental professionals to explain how LightWalker laser technology fits into everyday clinical practice.",
  "[Placeholder] Scotty's educational focus is on practical demonstrations, clear explanations of the research, and honest discussion of what lasers can and cannot do.",
];

export default function Scotty() {
  return (
    <section id="scotty" aria-labelledby="scotty-title" className="relative overflow-hidden bg-white py-24 text-black lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="relative lg:col-span-5" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-black shadow-[0_40px_80px_-40px_rgba(10,10,10,0.7)]">
            <div className="thumb-art absolute inset-0" />
            <div className="grid-bg absolute inset-0 opacity-40" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <span className="font-display text-[8rem] font-semibold leading-none text-white/15">S</span>
              </div>
            </div>
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl">
              <p className="text-sm font-semibold text-white">Scotty</p>
              <p className="text-xs text-muted">Professional portrait placeholder · replace with approved photo</p>
            </div>
          </div>
          <div className="glow-pulse absolute -z-10 -right-8 -top-8 h-48 w-48 rounded-full bg-red/25 blur-[70px]" aria-hidden="true" />
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow !text-crimson" data-reveal>About Scotty</p>
          <h2 id="scotty-title" className="h-section mt-4" data-reveal>Meet <span className="text-crimson">Scotty.</span></h2>
          <div className="mt-7 space-y-4 text-lg leading-relaxed text-slate-600" data-reveal>
            {BIO.map((p) => <p key={p}>{p}</p>)}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3" data-stagger>
            {[
              { icon: GraduationCap, title: "Professional background", text: "[Placeholder: credentials, training, and education]" },
              { icon: Stethoscope, title: "Laser expertise", text: "LightWalker dental laser technology and clinical application education" },
              { icon: MapPin, title: "Service area", text: SITE.region },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} data-item className="rounded-2xl border border-crimson/10 bg-mist p-5">
                <Icon className="h-5 w-5 text-crimson" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-semibold">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal>
            <button type="button" onClick={() => prefillDemo({ message: "I'd like to book a demonstration with Scotty." })} className="btn-dark">
              Book a Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-sm text-slate-500">Educational focus: demonstrations, applications, and research.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
