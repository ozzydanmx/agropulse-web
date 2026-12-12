import { useEffect, useRef } from "react";

/**
 * Scroll-reveal progresivo 100% compatible con prerenderizado estático (SSG/SEO):
 * - En el HTML prerenderizado (y para bots como Googlebot) el contenido es siempre visible.
 * - Al hidratarse en navegador, oculta solo las secciones que están debajo del viewport
 *   y las revela suavemente al hacer scroll sin generar discrepancias de hidratación.
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) return;

    const targets = [];
    if (el.classList.contains("reveal")) targets.push(el);
    targets.push(...el.querySelectorAll(".reveal"));
    if (targets.length === 0) return;

    for (const node of targets) {
      node.classList.add("reveal-hidden");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            for (const node of targets) {
              node.classList.remove("reveal-hidden");
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      for (const node of targets) {
        node.classList.remove("reveal-hidden");
      }
    };
  }, [threshold]);

  return [ref, true];
}
