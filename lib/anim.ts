/** Courbe « mécanique » : départ net, arrivée amortie. */
export const ease = [0.22, 1, 0.36, 1] as const;
export const spring = { type: "spring", stiffness: 320, damping: 32, mass: 0.8 } as const;

/** Délai à ajouter aux animations du haut de page quand le rideau d'ouverture va s'afficher. */
export const openingDelay = () => {
  if (typeof window === "undefined") return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return sessionStorage.getItem("opening-seen") ? 0 : 1.35;
};
