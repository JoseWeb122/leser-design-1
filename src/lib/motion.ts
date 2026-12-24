import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global scroll-triggered motion system.
 * - [data-reveal]        : fade + rise on enter
 * - [data-stagger]       : children ([data-item] or direct children) stagger in
 * - [data-parallax]      : subtle scrubbed vertical drift (image wrappers)
 * - [data-count]         : number count-up (data-to, data-decimals, data-suffix)
 * Respects prefers-reduced-motion by rendering final states immediately.
 */
export function initMotion(root: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = gsap.context(() => {
    if (reduce) return;

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
      const items = Array.from(group.querySelectorAll<HTMLElement>(":scope > [data-item], :scope > *"));
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax) || 80;
      gsap.fromTo(
        el,
        { yPercent: -8, y: -amount / 2 },
        {
          y: amount / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const to = Number(el.dataset.to ?? 0);
      const decimals = Number(el.dataset.decimals ?? 0);
      const suffix = el.dataset.suffix ?? "";
      const obj = { v: 0 };
      const render = () => {
        el.textContent = obj.v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
      };
      render();
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => gsap.to(obj, { v: to, duration: 1.8, ease: "power2.out", onUpdate: render }),
      });
    });
  }, root);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
