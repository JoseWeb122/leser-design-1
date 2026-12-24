import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TechIntro from "./components/TechIntro";
import Applications from "./components/Applications";
import Features from "./components/Features";
import ROICalculator from "./components/ROICalculator";
import Events from "./components/Events";
import Testimonials from "./components/Testimonials";
import Brochures from "./components/Brochures";
import Research from "./components/Research";
import About from "./components/About";
import Scotty from "./components/Scotty";
import BookDemo from "./components/BookDemo";
import Footer from "./components/Footer";
import VideoModal from "./components/VideoModal";
import { LogoMark } from "./components/Header";
import { initMotion, gsap } from "./lib/motion";

function IntroLoader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = gsap.timeline({ onComplete: onDone });
    if (reduce) {
      tl.set(ref.current, { display: "none" });
      return;
    }
    tl.fromTo(".intro-beam", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" })
      .fromTo(".intro-logo", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .to(ref.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut", delay: 0.2 });
    const safety = window.setTimeout(onDone, 2600);
    return () => { tl.kill(); window.clearTimeout(safety); };
  }, [onDone]);
  return (
    <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black">
      <div className="intro-logo flex flex-col items-center gap-5 opacity-0">
        <LogoMark className="h-14 w-14" />
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-white">LASERS WITH <span className="text-red">SCOTTY</span></p>
      </div>
      <div className="mt-10 h-px w-56 overflow-hidden bg-snow/10">
        <div className="intro-beam h-px w-full origin-left bg-gradient-to-r from-transparent via-red to-transparent" />
      </div>
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);
  const [videoId, setVideoId] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const scrollToDemo = useCallback(() => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => setVideoId((e as CustomEvent<string>).detail);
    window.addEventListener("open-video", onOpen);
    return () => window.removeEventListener("open-video", onOpen);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    return initMotion(root.current);
  }, []);

  return (
    <div ref={root} className="min-h-screen overflow-x-hidden bg-black text-snow">
      <a href="#applications" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-red focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      {intro && <IntroLoader onDone={() => setIntro(false)} />}
      <Header onBookDemo={scrollToDemo} />
      <main>
        <Hero onBookDemo={scrollToDemo} />
        <TechIntro />
        <Applications />
        <Features />
        <ROICalculator onDiscuss={scrollToDemo} />
        <Events />
        <Testimonials />
        <Brochures />
        <Research />
        <About />
        <Scotty />
        <BookDemo />
      </main>
      <Footer onBookDemo={scrollToDemo} />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-red/40 bg-charcoal/90 text-red shadow-xl backdrop-blur transition-all duration-500 hover:bg-red hover:text-black ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <VideoModal videoId={videoId} onClose={() => setVideoId(null)} onSwitch={(id) => setVideoId(id)} />
    </div>
  );
}
