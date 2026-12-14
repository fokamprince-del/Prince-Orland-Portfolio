"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { gallery, profile, stops, type GalleryItem, type StopId } from "@/lib/data";
import { ease, spring } from "@/lib/anim";
import { lockScroll, scrollTo } from "@/lib/scroll";
import Clock from "./Clock";
import { ArrowUpRight, ChevronLeft, ChevronRight, Em, Eyebrow, Stamp } from "./ui";

const TILTS = [-1.8, 1.2, -0.9, 1.6, -1.3, 0.9, -1.5];
const stopOrder: StopId[] = ["douala", "montpellier", "paris"];
const media = gallery.filter((g) => g.kind !== "postcard");

/* Position de chaque ville sur la ligne de trajet (0 à 1), d'après son premier cadre */
const stopPos = Object.fromEntries(
  stopOrder.map((id) => [id, gallery.findIndex((g) => g.stop === id) / Math.max(1, gallery.length - 1)]),
) as Record<StopId, number>;

function useIsDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desk;
}

export default function Journal() {
  const desktop = useIsDesktop();
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + media.length) % media.length)), []);

  useEffect(() => {
    if (open === null) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const openItem = (g: GalleryItem) => setOpen(media.indexOf(g));

  return (
    <>
      {desktop ? <PinnedTrack onOpen={openItem} /> : <SwipeTrack onOpen={openItem} />}
      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </>
  );
}

/* ---------- Ordinateur : section épinglée, le défilement vertical fait avancer le carnet ---------- */
function PinnedTrack({ onOpen }: { onOpen: (g: GalleryItem) => void }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  return (
    <section
      ref={section}
      id="carnet"
      aria-label="Carnet de route"
      className="relative"
      style={{ height: `calc(100vh + ${dist}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex flex-1 items-center gap-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-[12vw] pt-16 will-change-transform"
        >
          <Intro />
          {gallery.map((g, i) => (
            <Frame key={g.title + i} item={g} index={i} progress={scrollYProgress} onOpen={() => onOpen(g)} />
          ))}
          <Outro />
        </motion.div>
        <Route progress={scrollYProgress} />
      </div>
    </section>
  );
}

/* ---------- Mobile et tablette : défilement horizontal au doigt ---------- */
function SwipeTrack({ onOpen }: { onOpen: (g: GalleryItem) => void }) {
  const still = useMotionValue(0.5);
  return (
    <section id="carnet" aria-label="Carnet de route" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Intro compact />
      </div>
      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-2 [scrollbar-width:none] sm:px-8">
        {gallery.map((g, i) => (
          <div key={g.title + i} className="snap-center">
            <Frame item={g} index={i} progress={still} onOpen={() => onOpen(g)} />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-2 flex max-w-6xl justify-between px-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-3 sm:px-8">
        {stopOrder.map((id) => (
          <span key={id}>{stops[id].name}</span>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ouverture du carnet ---------- */
function Intro({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "" : "w-[min(30rem,80vw)] shrink-0"}>
      <Eyebrow>Carnet de route</Eyebrow>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="mt-4 font-serif text-5xl font-semibold leading-[1.02] text-ink sm:text-6xl"
      >
        D&rsquo;une ville à l&rsquo;autre, <Em>le même écran.</Em>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
        className="mt-6 max-w-md text-base leading-relaxed text-ink-2"
      >
        Douala, Montpellier, Paris : les lieux où j&rsquo;apprends, où je code et où je livre. Quelques pages de mon carnet.
      </motion.p>
      {!compact && (
        <p className="mt-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-ink-3">
          Faites défiler
          <motion.span
            aria-hidden
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-accent"
          >
            <ChevronRight width={16} height={16} />
          </motion.span>
        </p>
      )}
    </div>
  );
}

/* ---------- Fin du carnet : la suite ---------- */
function Outro() {
  return (
    <div className="w-[min(26rem,70vw)] shrink-0 pl-6">
      <Stamp title={profile.city} subtitle="Aujourd'hui" light={false} />
      <p className="mt-8 text-center font-serif text-6xl font-semibold text-navy">
        <Clock timeZone={profile.timeZone} />
      </p>
      <p className="mt-6 text-center font-serif text-3xl font-semibold leading-tight text-ink">
        La prochaine page, <Em>on l&rsquo;écrit ensemble&nbsp;?</Em>
      </p>
      <div className="mt-8 flex justify-center">
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#contact");
          }}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 text-sm font-medium text-white transition-colors hover:bg-accent"
        >
          Écrivons la suite <ArrowUpRight width={15} height={15} />
        </a>
      </div>
    </div>
  );
}

/* ---------- Ligne de trajet : se remplit avec le défilement, la ville en cours s'allume ---------- */
function Route({ progress }: { progress: MotionValue<number> }) {
  const [active, setActive] = useState<StopId>("douala");
  useMotionValueEvent(progress, "change", (v) => {
    const g = gallery[Math.min(gallery.length - 1, Math.round(v * (gallery.length - 1)))];
    if (g && g.stop !== active) setActive(g.stop);
  });
  const left = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <div className="relative mx-auto w-full max-w-6xl px-8 pb-[4.5rem] pt-4">
      <div className="relative h-px bg-line">
        <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-accent" />
        {stopOrder.map((id) => {
          const on = id === active;
          return (
            <div key={id} className="absolute top-0" style={{ left: `${stopPos[id] * 100}%` }}>
              <span
                className={`absolute -left-[5px] -top-[5px] h-[10px] w-[10px] rounded-full border-2 transition-colors duration-500 ${
                  on ? "border-accent bg-accent" : "border-ink-3/50 bg-canvas"
                }`}
              />
              <div className={`absolute left-0 top-4 whitespace-nowrap ${stopPos[id] === 0 ? "-translate-x-[5px] text-left" : "-translate-x-1/2 text-center"}`}>
                <p
                  className={`text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-500 ${
                    on ? "text-navy" : "text-ink-3"
                  }`}
                >
                  {stops[id].name}
                </p>
                <p className="mt-0.5 text-[10px] tabular-nums text-ink-3">{stops[id].coords}</p>
              </div>
            </div>
          );
        })}
        {/* Le voyageur */}
        <motion.span style={{ left }} className="absolute top-0 -ml-[7px] -mt-[7px] h-[14px] w-[14px]">
          <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
          <span className="absolute inset-[3px] rounded-full bg-accent shadow-[0_0_12px_rgb(31_95_214/0.7)]" />
        </motion.span>
      </div>
    </div>
  );
}

/* ---------- Un cadre du carnet ---------- */
function Frame({
  item,
  index,
  progress,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}) {
  const imgX = useTransform(progress, [0, 1], ["6%", "-6%"]);
  const tilt = TILTS[index % TILTS.length];
  const base =
    "relative aspect-[720/1020] w-[78vw] max-w-[340px] shrink-0 overflow-hidden rounded-[20px] lg:h-[58vh] lg:max-h-[640px] lg:min-h-[380px] lg:w-auto lg:max-w-none";

  if (item.kind === "postcard") return <Postcard item={item} tilt={tilt} className={`${base} max-lg:aspect-[720/1140]`} />;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 60, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, y: -10, scale: 1.02 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={spring}
      className={`group ${base} bg-navy shadow-[var(--shadow-lift)]`}
    >
      <button type="button" onClick={onOpen} aria-label={`Agrandir : ${item.title}, ${item.place}`} className="absolute inset-0 cursor-zoom-in">
        <motion.div layoutId={`media-${item.src}`} className="absolute inset-0 overflow-hidden">
          <motion.div style={{ x: imgX }} className="absolute inset-y-0 -left-[8%] -right-[8%]">
            <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-mech)] group-hover:scale-[1.06]">
              <Media item={item} sizes="(min-width: 1024px) 460px, 75vw" />
            </div>
          </motion.div>
        </motion.div>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <Stamp title={item.title} subtitle={item.place} className="absolute inset-x-7 bottom-7" />
        {item.kind === "video" && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terra" /> Vidéo
          </span>
        )}
      </button>
    </motion.figure>
  );
}

/* ---------- Carte postale (ville sans photo) ---------- */
function Postcard({ item, tilt, className }: { item: GalleryItem; tilt: number; className: string }) {
  const s = stops[item.stop];
  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, y: -10 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={spring}
      className={`${className} flex flex-col justify-between border border-line bg-surface p-6 shadow-[var(--shadow-lift)] sm:p-8`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-3">Carte postale</p>
        {/* Timbre à bords dentelés */}
        <div
          className="grid h-[68px] w-[56px] shrink-0 rotate-3 sm:h-[84px] sm:w-[70px] place-items-center bg-terra p-[5px] shadow-sm"
          style={{ outline: "4px dotted var(--color-surface)", outlineOffset: "-2px" }}
        >
          <div className="grid h-full w-full place-items-center border border-white/60 text-center text-white">
            <span className="font-serif text-xl font-semibold italic leading-none">CMR</span>
            <span className="text-[9px] tracking-[0.2em]">2021</span>
          </div>
        </div>
      </div>
      <div>
        <h3 className="font-serif text-5xl font-semibold italic text-navy sm:text-6xl">{s.name}</h3>
        <p className="mt-1 text-sm text-ink-3">{item.place}</p>
        <p className="mt-4 font-serif text-[17px] leading-snug text-ink-2 sm:mt-6 sm:text-xl">{item.text}</p>
      </div>
      <div className="relative flex items-center justify-between border-t border-dashed border-line pt-4 text-[11px] tabular-nums text-ink-3">
        <span>{s.coords}</span>
        {/* Cachet de la poste */}
        <span className="grid h-16 w-16 -rotate-12 place-items-center rounded-full border-2 border-accent/50 text-center text-[8px] font-semibold uppercase leading-tight tracking-[0.15em] text-accent/80">
          {s.name}
          <br />
          {s.years.split(" ")[0]}
        </span>
      </div>
    </motion.article>
  );
}

/* ---------- Média ---------- */
function Media({ item, sizes, contain = false }: { item: GalleryItem; sizes: string; contain?: boolean }) {
  const fit = contain ? "object-contain" : "object-cover";
  if (!item.src) return null;
  if (item.kind === "video") {
    return (
      <video
        src={item.src}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={item.alt}
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
    );
  }
  return <Image src={item.src} alt={item.alt ?? item.title} fill sizes={sizes} className={fit} style={{ objectPosition: item.focus }} />;
}

/* ---------- Visionneuse plein écran ---------- */
function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const item = media[index];
  const many = media.length > 1;
  const round = "grid place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-navy";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${item.place}`}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease }}
    >
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 cursor-zoom-out bg-navy/92 backdrop-blur-md" />

      <figure className="relative flex w-full max-w-5xl flex-col items-center">
        <motion.div layoutId={`media-${item.src}`} transition={spring} className="relative h-[70vh] w-full overflow-hidden sm:h-[76vh]">
          <Media item={item} sizes="100vw" contain />
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.figcaption
            key={item.src}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease }}
            className="mt-5 w-full max-w-xs"
          >
            <Stamp title={item.title} subtitle={item.place} />
          </motion.figcaption>
        </AnimatePresence>
      </figure>

      <button type="button" onClick={onClose} aria-label="Fermer la visionneuse" className={`absolute right-5 top-5 h-11 w-11 ${round}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {many && (
        <>
          <button type="button" onClick={() => onStep(-1)} aria-label="Photo précédente" className={`absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 sm:left-8 ${round}`}>
            <ChevronLeft width={18} height={18} />
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label="Photo suivante" className={`absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 sm:right-8 ${round}`}>
            <ChevronRight width={18} height={18} />
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-serif text-lg tabular-nums text-white/70">
            {index + 1} / {media.length}
          </p>
        </>
      )}
    </motion.div>
  );
}
