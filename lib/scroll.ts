import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

const HEADER_OFFSET = -80;

export const scrollTo = (target: string | number) => {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : HEADER_OFFSET, duration: 1.1 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
};

/** Bloque / rétablit le défilement de la page (ex. visionneuse ouverte). */
export const lockScroll = (locked: boolean) => {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = locked ? "hidden" : "";
};
