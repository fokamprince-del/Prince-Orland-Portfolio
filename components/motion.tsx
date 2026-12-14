"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { ease } from "@/lib/anim";

/* ---------- Barre de progression de lecture ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" />;
}

/* ---------- Texte qui monte derrière un masque, mot par mot ---------- */
export function SplitWords({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.06,
  onLoad = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** true : animé au chargement ; false : animé à l'entrée dans l'écran */
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const play = onLoad || inView;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "110%" }}
            animate={play ? { y: "0%" } : undefined}
            transition={{ duration: 0.9, ease, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

/* ---------- Bloc qui monte derrière un masque (pour un titre contenant du balisage) ---------- */
export function MaskReveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className={`overflow-hidden pb-[0.1em] ${className}`}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: "0%" } : undefined}
        transition={{ duration: 1, ease, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ---------- Trait doré qui se dessine ---------- */
export function DrawLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease, delay }}
    />
  );
}

/* ---------- Image : rideau qui s'ouvre + parallaxe au défilement ---------- */
export function ImageReveal({
  children,
  className = "",
  parallax = 8,
  delay = 0,
}: {
  children: ReactNode;
  /** doit inclure le positionnement (ex. « absolute inset-0 » ou « relative h-64 ») */
  className?: string;
  /** amplitude de la parallaxe en % */
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={inView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      transition={{ duration: 1.2, ease, delay }}
    >
      <motion.div
        className="absolute inset-[-10%_0]"
        style={{ y }}
        initial={{ scale: 1.15 }}
        animate={inView ? { scale: 1 } : undefined}
        transition={{ duration: 1.6, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------- Parallaxe simple d'un élément ---------- */
export function Parallax({ children, speed = 40, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------- Compteur animé (« 30 % », « 80 », « 1 h »… ; un texte non numérique reste tel quel) ---------- */
export function CountUp({ value, className = "", duration = 1.8 }: { value: string | number; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const match = String(value).match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!match || !inView || !ref.current) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const node = ref.current;
    const controls = animate(0, target, {
      duration,
      ease,
      onUpdate: (v) => (node.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {match ? `0${match[2]}` : value}
    </span>
  );
}

/* ---------- Apparition en cascade des enfants ---------- */
const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const staggerChild: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

export function StaggerList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.ul
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {Children.map(children, (child) => (
        <motion.li variants={staggerChild}>{child}</motion.li>
      ))}
    </motion.ul>
  );
}

/* ---------- Carte avec halo lumineux qui suit la souris ---------- */
export function Spotlight({
  children,
  className = "",
  color = "rgba(37, 99, 235, 0.10)",
  size = 420,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  size?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r || !ref.current) return;
        ref.current.style.setProperty("--sx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className={`group/spot relative ${className}`}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(${size}px circle at var(--sx, 50%) var(--sy, 50%), ${color}, transparent 65%)` }}
      />
    </div>
  );
}

/* ---------- Attraction magnétique légère (boutons) ---------- */
export function Magnetic({ children, strength = 0.25, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Schéma d'architecture avec flux de données animé ---------- */
export function ArchFlow({ nodes, light = false }: { nodes: string[]; light?: boolean }) {
  return (
    <ol className="flex flex-col items-stretch sm:flex-row sm:items-center" aria-label={`Architecture : ${nodes.join(", puis ")}`}>
      {nodes.map((n, i) => (
        <li key={n} className={`flex flex-col items-center sm:flex-row ${i < nodes.length - 1 ? "sm:flex-1" : "sm:flex-none"}`}>
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: i * 0.12 }}
            className={`w-full whitespace-nowrap rounded-xl border px-3 py-2 text-center text-xs font-medium sm:w-auto sm:px-2.5 ${
              light ? "border-white/20 bg-white/10 text-white" : "border-line bg-surface text-navy shadow-[var(--shadow-card)]"
            }`}
          >
            {n}
          </motion.span>
          {i < nodes.length - 1 && (
            <span aria-hidden className="flow-link relative my-1 block h-5 w-px sm:mx-1 sm:my-0 sm:h-px sm:min-w-3 sm:flex-1">
              <span className="flow-dot" style={{ animationDelay: `${i * 0.35}s` }} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/* ---------- Bandeau défilant infini (s'arrête au survol) ---------- */
export function Marquee({ children, speed = 40, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  return (
    <div className={`group flex overflow-hidden ${className}`} style={{ maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className="flex shrink-0 animate-[marquee_var(--d)_linear_infinite] items-center group-hover:[animation-play-state:paused]"
          style={{ "--d": `${speed}s` } as React.CSSProperties}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
