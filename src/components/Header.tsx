import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="#E11D2E" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="#F5F2F2" strokeOpacity="0.25" strokeWidth="1" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="20" r="3" fill="#E11D2E" />
      <circle cx="20" cy="20" r="6.5" fill="#E11D2E" fillOpacity="0.15" />
    </svg>
  );
}

export default function Header({ onBookDemo }: { onBookDemo: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-black/92 backdrop-blur-xl border-b border-snow/10 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8 py-4">
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="group flex items-center gap-3" aria-label="Lasers with Scotty home">
          <LogoMark className="h-9 w-9 transition-transform duration-700 group-hover:rotate-90" />
          <span className="font-display leading-none">
            <span className="block text-[15px] font-semibold tracking-tight text-white">Lasers with <span className="text-red">Scotty</span></span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.28em] text-muted">LightWalker Education</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); go(l.id); }}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative block rounded-full px-3 py-2 text-[13px] font-medium transition-colors hover:text-white ${active === l.id ? "text-white" : "text-muted"}`}
              >
                {l.label}
                <span className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-red transition-transform duration-500 ${active === l.id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={onBookDemo} className="btn-primary hidden !py-2.5 sm:inline-flex">Book a Demo</button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass relative grid h-11 w-11 place-items-center rounded-full lg:hidden"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 rounded bg-white transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
              <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 top-0 -z-10 bg-black/97 backdrop-blur-2xl transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="grid-bg absolute inset-0 opacity-60" />
        <ul className="relative flex h-full flex-col justify-center gap-2 px-8 pt-20 pb-28">
          {NAV_LINKS.map((l, i) => (
            <li
              key={l.id}
              className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <a
                href={`#${l.id}`}
                tabIndex={open ? 0 : -1}
                onClick={(e) => { e.preventDefault(); go(l.id); }}
                className="flex items-center justify-between border-b border-snow/10 py-4 font-display text-2xl font-medium text-white"
              >
                {l.label}
                <span className="text-red" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
          <li className="pt-6">
            <button tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); onBookDemo(); }} className="btn-primary w-full">Book a Demo</button>
          </li>
        </ul>
      </div>
    </header>
  );
}
