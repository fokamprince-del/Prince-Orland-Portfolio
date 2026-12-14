"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import type { HostedSite } from "@/lib/data";
import { ease, spring } from "@/lib/anim";
import { ArrowUpRight, ChevronLeft, ChevronRight, StatusDot, Tag } from "./ui";

const VISIBLE = 4;
const SWIPE_DISTANCE = 90;
const SWIPE_VELOCITY = 450;

/**
 * Pile de cartes des sites en production.
 * Empilement en profondeur, éventail au survol, glisser à gauche ou à droite (ou flèches du clavier,
 * ou boutons) pour passer la carte du dessus derrière. Le clic ouvre le site, jamais pendant un glisser.
 */
export default function SiteStack({ sites }: { sites: HostedSite[] }) {
  const [order, setOrder] = useState(() => sites.map((_, i) => i));
  const [fanned, setFanned] = useState(false);
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);

  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  const bringToFront = (siteIndex: number) =>
    setOrder((o) => {
      const at = o.indexOf(siteIndex);
      return [...o.slice(at), ...o.slice(0, at)];
    });

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setDragging(false);
    if (Math.abs(info.offset.x) > SWIPE_DISTANCE || Math.abs(info.velocity.x) > SWIPE_VELOCITY) next();
    // Laisse passer le clic généré au relâchement avant de réautoriser l'ouverture du lien.
    setTimeout(() => (moved.current = false), 0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const fan = fanned && !dragging;
  const current = order[0];

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label="Sites conçus et hébergés en production"
      onKeyDown={onKeyDown}
      className="mx-auto max-w-xl select-none"
    >
      <div className="relative pt-14" onMouseEnter={() => setFanned(true)} onMouseLeave={() => setFanned(false)}>
        {/* Gabarit invisible qui donne sa hauteur à la pile */}
        <div aria-hidden className="invisible">
          <SiteCard site={sites[0]} />
        </div>

        {order.map((siteIndex, pos) => {
          const site = sites[siteIndex];
          const isTop = pos === 0;
          const depth = Math.min(pos, VISIBLE);
          return (
            <motion.div
              key={site.domain}
              className="absolute inset-x-0 top-14 origin-top"
              style={{ zIndex: sites.length - pos, pointerEvents: isTop ? "auto" : "none" }}
              initial={false}
              animate={{
                x: fan ? depth * 24 : 0,
                y: fan ? -depth * 18 : -depth * 13,
                rotate: fan ? depth * 2.4 : 0,
                scale: 1 - depth * (fan ? 0.035 : 0.05),
                opacity: pos < VISIBLE ? 1 - depth * 0.08 : 0,
              }}
              transition={spring}
              aria-hidden={!isTop}
            >
              <DragCard
                enabled={isTop}
                onDragStart={() => {
                  moved.current = true;
                  setDragging(true);
                }}
                onDragEnd={onDragEnd}
                blockClick={() => moved.current}
              >
                <SiteCard site={site} interactive={isTop} priority={pos === 0} />
              </DragCard>
            </motion.div>
          );
        })}
      </div>

      {/* Contrôles */}
      <div className="mt-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ControlButton label="Site précédent" onClick={prev}>
            <ChevronLeft />
          </ControlButton>
          <ControlButton label="Site suivant" onClick={next}>
            <ChevronRight />
          </ControlButton>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choisir un site">
          {sites.map((s, i) => (
            <button
              key={s.domain}
              type="button"
              role="tab"
              aria-selected={current === i}
              aria-label={s.name}
              onClick={() => bringToFront(i)}
              className="grid h-6 place-items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-mech)] ${
                  current === i ? "w-6 bg-white" : "w-1.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>

        <p className="flex items-baseline gap-1 font-serif text-lg tabular-nums text-white/70">
          <span className="relative inline-flex h-[1.4em] w-[0.7em] justify-center overflow-hidden text-white">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                {current + 1}
              </motion.span>
            </AnimatePresence>
          </span>
          / {sites.length}
        </p>
      </div>

      {/* Confirmation animée du changement de carte */}
      <div className="mt-4 h-5 overflow-hidden text-center text-sm text-sky" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current}
            initial={{ y: 14, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -14, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease }}
          >
            <span className="font-serif italic text-white">{sites[current].name}</span>
            <span className="mx-2 text-gold">·</span>
            {sites[current].domain}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Carte glissable : rotation dynamique selon le déplacement, retour élastique au relâchement. */
function DragCard({
  enabled,
  children,
  onDragStart,
  onDragEnd,
  blockClick,
}: {
  enabled: boolean;
  children: React.ReactNode;
  onDragStart: () => void;
  onDragEnd: (e: unknown, info: PanInfo) => void;
  blockClick: () => boolean;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 0, 260], [-14, 0, 14]);
  const shadow = useTransform(x, [-200, 0, 200], [0.5, 0, 0.5]);
  const glow = useTransform(shadow, (o) => `0 40px 80px -30px rgba(0, 0, 0, ${o})`);

  return (
    <motion.div
      drag={enabled ? "x" : false}
      style={{ x, rotate, boxShadow: glow }}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 360, bounceDamping: 30 }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 1.03, cursor: "grabbing" }}
      onClickCapture={(e) => {
        if (blockClick()) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      className={`rounded-2xl ${enabled ? "cursor-grab touch-pan-y" : ""}`}
    >
      {children}
    </motion.div>
  );
}

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-[background-color,color,transform] duration-200 hover:bg-white hover:text-navy active:scale-95"
    >
      {children}
    </button>
  );
}

function SiteCard({
  site,
  interactive = false,
  priority = false,
}: {
  site: HostedSite;
  interactive?: boolean;
  priority?: boolean;
}) {
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noreferrer"
      tabIndex={interactive ? 0 : -1}
      draggable={false}
      aria-label={`Visiter ${site.name} (${site.domain}) dans un nouvel onglet`}
      className="group block overflow-hidden rounded-2xl bg-surface text-ink shadow-[0_30px_60px_-25px_rgb(0_0_0/0.55)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
        <Image
          src={site.image}
          alt={`Aperçu de ${site.name}`}
          fill
          priority={priority}
          draggable={false}
          sizes="(min-width: 1024px) 500px, 100vw"
          className="pointer-events-none object-cover object-top transition-transform duration-700 ease-[var(--ease-mech)] group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-online shadow-sm">
          <StatusDot /> En ligne
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="truncate text-xs tracking-wide text-ink-3">{site.domain}</p>
          <h3 className="mt-0.5 font-serif text-2xl font-semibold leading-tight text-navy">{site.name}</h3>
          <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-ink-2">{site.description}</p>
          <div className="mt-3 flex flex-nowrap gap-1.5 overflow-hidden [mask-image:linear-gradient(90deg,#000_80%,transparent)]">
            {site.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-navy transition-colors duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
          <ArrowUpRight />
        </span>
      </div>
    </a>
  );
}
