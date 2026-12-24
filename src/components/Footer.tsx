import { useEffect, useState } from "react";
import { AtSign, Globe, PlayCircle, Mail, Phone, MapPin, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../data";
import { LogoMark } from "./Header";

type Legal = "privacy" | "terms" | null;

function LegalModal({ kind, onClose }: { kind: Exclude<Legal, null>; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Use";
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/85 backdrop-blur" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="legal-title" className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-snow/10 bg-charcoal p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="legal-title" className="font-display text-xl font-semibold text-white">{title}</h2>
          <button type="button" autoFocus onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-snow/15 text-white hover:border-red"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">[Placeholder] The final {title.toLowerCase()} for {SITE.name} has not been provided. Replace this text with counsel-reviewed content before launch.</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{SITE.disclaimer}</p>
      </div>
    </div>
  );
}

export default function Footer({ onBookDemo }: { onBookDemo: () => void }) {
  const [legal, setLegal] = useState<Legal>(null);
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const socials = [
    { label: "Instagram", icon: AtSign },
    { label: "LinkedIn", icon: Globe },
    { label: "YouTube", icon: PlayCircle },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-snow/10 bg-black pt-20 pb-10">
      <div className="grid-bg absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
              <LogoMark className="h-10 w-10" />
              <span className="font-display text-base font-semibold text-white">Lasers with <span className="text-red">Scotty</span></span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Independent educational resource on LightWalker dental laser technology, clinical applications, research, and hands-on demonstrations for dental professionals.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, icon: Icon }) => (
                <button key={label} type="button" aria-label={`${label} (placeholder link)`} onClick={() => setToast(`${label} link is a placeholder. Add the URL in src/data.ts.`)} className="grid h-11 w-11 place-items-center rounded-full border border-snow/15 text-muted transition hover:border-red hover:text-red">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-red">Quick navigation</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} className="text-muted transition hover:text-white">{l.label}</a></li>
              ))}
              <li><button type="button" onClick={onBookDemo} className="text-muted transition hover:text-white">Book a Demo</button></li>
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-red">Contact (placeholder)</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-red" aria-hidden="true" /> {SITE.email}</li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-red" aria-hidden="true" /> {SITE.phone}</li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-red" aria-hidden="true" /> Service area: {SITE.region}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <button type="button" onClick={() => setLegal("privacy")} className="text-muted hover:text-white">Privacy Policy</button>
              <button type="button" onClick={() => setLegal("terms")} className="text-muted hover:text-white">Terms of Use</button>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-snow/10 bg-charcoal/60 p-6 text-xs leading-relaxed text-muted">
          <strong className="mb-1 block text-snow">Educational disclaimer</strong>
          {SITE.disclaimer}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-snow/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Independent educational content. {SITE.domain}</p>
          <p>Fotona product information is official only on Fotona materials. Not officially affiliated unless confirmed.</p>
        </div>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full border border-red/30 bg-charcoal px-5 py-3 text-sm text-snow shadow-xl">{toast}</div>
      )}
      {legal && <LegalModal kind={legal} onClose={() => setLegal(null)} />}
    </footer>
  );
}
