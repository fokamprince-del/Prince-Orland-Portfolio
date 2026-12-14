/** Palette du Sud : chaque élément reçoit une couleur (classes écrites en entier pour Tailwind). */
export type Tone = "blue" | "terra" | "olive" | "sun";

export const tones: Record<
  Tone,
  { text: string; bg: string; soft: string; border: string; ring: string; hex: string }
> = {
  blue: { text: "text-accent", bg: "bg-accent", soft: "bg-accent-soft", border: "border-accent/30", ring: "ring-accent/25", hex: "#1f5fd6" },
  terra: { text: "text-terra", bg: "bg-terra", soft: "bg-terra-soft", border: "border-terra/30", ring: "ring-terra/25", hex: "#c4673f" },
  olive: { text: "text-olive", bg: "bg-olive", soft: "bg-olive-soft", border: "border-olive/30", ring: "ring-olive/25", hex: "#5e7a37" },
  sun: { text: "text-sun", bg: "bg-sun", soft: "bg-sun-soft", border: "border-sun/35", ring: "ring-sun/25", hex: "#d4952a" },
};

export const toneCycle: Tone[] = ["terra", "blue", "olive", "sun"];
export const toneAt = (i: number) => tones[toneCycle[i % toneCycle.length]];
