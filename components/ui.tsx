"use client";

import type { ReactNode, SVGProps } from "react";
import { motion } from "motion/react";
import { ease } from "@/lib/anim";
import { DrawLine, MaskReveal } from "./motion";

/* ---------- Apparition au défilement ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Petite étiquette de rubrique ---------- */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] ${light ? "text-sky" : "text-accent"}`}
    >
      <DrawLine className="w-10 bg-gold" />
      <motion.span
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease, delay: 0.35 }}
      >
        {children}
      </motion.span>
    </p>
  );
}

/* ---------- En-tête de section ---------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <MaskReveal delay={0.1} className="mt-4">
        <h2
          className={`font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl ${light ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
      </MaskReveal>
      {description && (
        <Reveal delay={0.25}>
          <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/70" : "text-ink-2"}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Mot mis en valeur dans un titre : italique, bleu cobalt. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-serif italic text-accent">{children}</em>;
}

/* ---------- Badges ---------- */
export function Tag({ children, tone }: { children: ReactNode; tone?: { soft: string } }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-navy ${
        tone ? tone.soft : "bg-accent-soft"
      }`}
    >
      {children}
    </span>
  );
}

export function StatusDot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block h-1.5 w-1.5 rounded-full bg-online ${className}`} />;
}

/** Monogramme utilisé quand un logo n'est pas encore fourni. */
export function Monogram({ text, className = "" }: { text: string; className?: string }) {
  const letters = text
    .split(/\s+/)
    .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w) && !["de", "du", "la", "le"].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <span className={`grid place-items-center bg-navy font-serif italic text-white ${className}`} aria-hidden>
      {letters}
    </span>
  );
}

/* ---------- Icônes ---------- */
type IconProps = SVGProps<SVGSVGElement>;
const base = (p: IconProps) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const ArrowUpRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ChevronLeft = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
export const ChevronRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
export const Download = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
  </svg>
);
export const Mail = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const MapPin = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const Calendar = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);
export const Copy = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
);
export const Check = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);
export const Globe = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
export const Github = (p: IconProps) => (
  <svg {...base({ ...p, fill: "currentColor", stroke: "none" })}>
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.81c0 .27.18.6.69.49A10.1 10.1 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  </svg>
);
export const Linkedin = (p: IconProps) => (
  <svg {...base({ ...p, fill: "currentColor", stroke: "none" })}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

/* ---------- Boutons ---------- */
const buttonBase =
  "inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-sm font-medium tracking-wide transition-[background-color,border-color,color,transform] duration-300 ease-[var(--ease-mech)] active:scale-[0.98]";
export const buttonStyles = {
  primary: `${buttonBase} bg-navy text-white hover:bg-accent`,
  secondary: `${buttonBase} border border-ink/15 bg-surface text-ink hover:border-navy hover:bg-navy hover:text-white`,
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
      className={buttonStyles[variant]}
    >
      {children}
    </a>
  );
}

/* ---------- Tampon de lieu, dans le style des légendes de mes stories ---------- */
export function Stamp({
  title,
  subtitle,
  light = true,
  className = "",
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center text-center ${light ? "text-white" : "text-navy"} ${className}`}>
      <span className="flex w-full items-center gap-3">
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-right bg-current opacity-70"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        />
        <span className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.24em]">{title}</span>
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-left bg-current opacity-70"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        />
      </span>
      {subtitle && <span className="mt-1.5 text-[13px] opacity-90">{subtitle}</span>}
    </div>
  );
}
