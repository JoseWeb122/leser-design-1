import { useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize, Minimize, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { CATEGORIES, VIDEOS, type VideoItem } from "../data";
import { gsap } from "../lib/motion";

function toSeconds(d: string) {
  const [m, s] = d.split(":").map(Number);
  return m * 60 + s;
}
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

export default function VideoModal({ videoId, onClose, onSwitch }: { videoId: string | null; onClose: () => void; onSwitch: (id: string) => void }) {
  const video: VideoItem | undefined = VIDEOS.find((v) => v.id === videoId);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [fs, setFs] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const duration = video ? toSeconds(video.duration) : 0;

  // Reset when a new video opens
  useEffect(() => {
    setPlaying(false);
    setTime(0);
  }, [videoId]);

  // Simulated playback clock (placeholder player)
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTime((t) => {
        if (t + 0.25 >= duration) {
          setPlaying(false);
          return duration;
        }
        return t + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, duration]);

  // Focus management, scroll lock, escape, focus trap
  useEffect(() => {
    if (!video) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) gsap.fromTo(dialog.current, { autoAlpha: 0, y: 24, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " " && e.target === document.body) {
        e.preventDefault();
        setPlaying((p) => !p);
      }
      if (e.key === "Tab" && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>("button, input, a[href]");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const onFs = () => setFs(document.fullscreenElement === stage.current);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      document.body.style.overflow = "";
      prevFocus?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  if (!video) return null;
  const cat = CATEGORIES.find((c) => c.id === video.category)!;
  const related = VIDEOS.filter((v) => v.category === video.category && v.id !== video.id).slice(0, 3);
  const extra = related.length < 3 ? VIDEOS.filter((v) => v.id !== video.id && !related.includes(v)).slice(0, 3 - related.length) : [];
  const suggestions = [...related, ...extra];
  const pct = duration ? (time / duration) * 100 : 0;

  const toggleFs = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await stage.current?.requestFullscreen?.();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-0 sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-title"
        className="relative flex h-full w-full max-w-5xl flex-col overflow-y-auto overscroll-contain rounded-none border border-snow/10 bg-charcoal shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:h-auto sm:max-h-[92vh] sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-snow/10 p-5 sm:p-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red">{cat.name}</p>
            <h2 id="video-title" className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">{video.title}</h2>
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close video player" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-snow/15 text-white transition hover:border-red hover:text-red">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Player */}
        <div ref={stage} className={`relative bg-black ${fs ? "flex h-screen w-screen items-center justify-center" : "aspect-video w-full"}`}>
          <div className="thumb-art absolute inset-0 overflow-hidden">
            <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M-20 ${90 + i * 55} C 200 ${20 + i * 50}, 500 ${200 + i * 30}, 820 ${80 + i * 55}`} fill="none" stroke="#E11D2E" strokeOpacity={0.12 + i * 0.07} strokeWidth="1.2" className="dash-flow" style={{ animationDelay: `${i * 0.4}s`, animationPlayState: playing ? "running" : "paused" }} />
              ))}
              <circle cx="400" cy="225" r="60" fill="none" stroke="#E11D2E" strokeOpacity="0.4" />
              <circle cx="400" cy="225" r="6" fill="#E11D2E" className={playing ? "" : ""} />
            </svg>
            <div className="beam-line absolute left-0 top-[40%] h-px w-1/2 bg-gradient-to-r from-transparent via-red to-transparent" style={{ animationPlayState: playing ? "running" : "paused" }} />
          </div>

          <div className="absolute left-4 top-4 z-10 max-w-[80%] rounded-lg border border-red/30 bg-black/80 px-3 py-2 text-[11px] leading-snug text-snow backdrop-blur">
            <strong className="block text-red">Demonstration placeholder</strong>
            The original clinical video is not embedded. Link it in src/data.ts to enable playback.
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause" : "Play"}
            className="absolute left-1/2 top-1/2 z-10 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:scale-105 hover:bg-red hover:text-black"
          >
            {playing ? <Pause className="h-8 w-8" aria-hidden="true" /> : <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />}
          </button>

          {/* Controls */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black to-transparent px-4 pb-4 pt-12 sm:px-5">
            <div className="group relative h-1.5 w-full rounded-full bg-snow/20">
              <div className="absolute inset-y-0 left-0 rounded-full bg-red" style={{ width: `${pct}%` }} />
              <input
                type="range"
                min={0}
                max={duration}
                step={0.25}
                value={time}
                onChange={(e) => setTime(Number(e.target.value))}
                aria-label="Seek"
                aria-valuetext={`${fmt(time)} of ${video.duration}`}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <div className="mt-3 flex items-center gap-3 text-white">
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10">
                {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5 fill-current" aria-hidden="true" />}
              </button>
              <span className="font-mono text-xs tabular-nums text-snow">{fmt(time)} / {video.duration}</span>
              <div className="ml-auto flex items-center gap-2">
                <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10">
                  {muted || volume === 0 ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }}
                  aria-label="Volume"
                  className="hidden w-24 accent-red sm:block"
                />
                <button type="button" onClick={toggleFs} aria-label={fs ? "Exit fullscreen" : "Enter fullscreen"} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10">
                  {fs ? <Minimize className="h-5 w-5" aria-hidden="true" /> : <Maximize className="h-5 w-5" aria-hidden="true" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_280px]">
          <div>
            <p className="leading-relaxed text-muted">{video.summary}</p>
            <p className="mt-4 text-xs leading-relaxed text-muted/80">
              Educational content by Lasers with Scotty. Not medical advice. Results vary by patient and case.
            </p>
            <a href="https://www.laserswithdan.com/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red hover:text-white">
              View on the reference site <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Related videos</h3>
            <ul className="space-y-2">
              {suggestions.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => onSwitch(s.id)} className="group flex w-full items-center gap-3 rounded-xl border border-snow/10 bg-black/50 p-2.5 text-left transition hover:border-red/50">
                    <span className="thumb-art grid h-11 w-16 shrink-0 place-items-center rounded-md"><Play className="h-3.5 w-3.5 fill-current text-red" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-white">{s.title}</span>
                      <span className="text-xs text-muted">{s.duration}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
