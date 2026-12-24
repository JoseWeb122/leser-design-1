import { useEffect, useState } from "react";
import { Download, Expand, Eye, X, Maximize, FileText } from "lucide-react";
import { BROCHURES, type Brochure } from "../data";
import { buildPdf, downloadBlob } from "../lib/pdf";

function PreviewModal({ brochure, url, onClose }: { brochure: Brochure; url: string; onClose: () => void }) {
  const [full, setFull] = useState(false);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div className={`fixed inset-0 z-[85] flex items-center justify-center ${full ? "" : "p-4 sm:p-8"}`}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label={`${brochure.title} brochure preview`} className={`relative flex flex-col overflow-hidden border border-snow/10 bg-charcoal shadow-2xl ${full ? "h-full w-full" : "h-[88vh] w-full max-w-4xl rounded-3xl"}`}>
        <div className="flex items-center justify-between gap-3 border-b border-snow/10 px-5 py-4">
          <p className="font-display font-semibold text-white">{brochure.title} <span className="text-xs font-normal text-muted">· Demonstration brochure</span></p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setFull((f) => !f)} aria-label={full ? "Exit fullscreen preview" : "Fullscreen preview"} className="grid h-10 w-10 place-items-center rounded-full border border-snow/15 text-white hover:border-red hover:text-red"><Maximize className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" autoFocus onClick={onClose} aria-label="Close preview" className="grid h-10 w-10 place-items-center rounded-full border border-snow/15 text-white hover:border-red hover:text-red"><X className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </div>
        <iframe src={url} title={`${brochure.title} PDF preview`} className="min-h-0 w-full flex-1 bg-white" />
        <p className="border-t border-snow/10 px-5 py-2 text-[11px] text-muted">If the preview does not display in your browser, use Download PDF instead.</p>
      </div>
    </div>
  );
}

function BrochureCard({ b, index }: { b: Brochure; index: number }) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const download = () => {
    downloadBlob(buildPdf(b.pages), `LaserWithScotty-${b.id}-demo.pdf`);
  };
  const preview = () => setPreviewUrl(URL.createObjectURL(buildPdf(b.pages)));
  const close = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  return (
    <article data-item className="group grid overflow-hidden rounded-3xl border border-crimson/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(176,18,28,0.45)] sm:grid-cols-5">
      <div className="relative sm:col-span-2 min-h-64 overflow-hidden bg-black">
        <img
          src="/images/lightwalker-product.jpg"
          alt={`${b.title} product visual`}
          loading="lazy"
          decoding="async"
          width={800}
          height={800}
          className={`h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105 ${index === 1 ? "grayscale" : ""}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-snow backdrop-blur">{b.pages.length} pages · demo</span>
      </div>
      <div className="flex flex-col p-7 sm:col-span-3 lg:p-8">
        <h3 className="font-display text-2xl font-semibold text-black">{b.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{b.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={preview} className="btn-outline-light"><Eye className="h-4 w-4" aria-hidden="true" /> Preview</button>
          <button type="button" onClick={download} className="btn-dark"><Download className="h-4 w-4" aria-hidden="true" /> Download PDF</button>
          <button type="button" onClick={preview} aria-label={`Open ${b.title} in fullscreen preview`} className="btn-outline-light !px-4"><Expand className="h-4 w-4" aria-hidden="true" /><span className="sr-only sm:not-sr-only">Fullscreen</span></button>
        </div>
        <p className="mt-5 flex items-center gap-2 text-xs text-slate-500"><FileText className="h-3.5 w-3.5" aria-hidden="true" /> Sample PDF generated in your browser. Replace with official Fotona brochure.</p>
      </div>
      {previewUrl && <PreviewModal brochure={b} url={previewUrl} onClose={close} />}
    </article>
  );
}

export default function Brochures() {
  return (
    <section id="brochures" className="relative bg-white py-24 text-black lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow !text-crimson">Product brochures</p>
            <h2 className="h-section mt-4">Explore the <span className="text-crimson">Technology.</span></h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5" data-reveal>
            Preview or download the LightWalker product brochures. The files on this page are demonstration PDFs; swap in the official Fotona documents when available.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2" data-stagger>
          {BROCHURES.map((b, i) => <BrochureCard key={b.id} b={b} index={i} />)}
        </div>
      </div>
    </section>
  );
}
