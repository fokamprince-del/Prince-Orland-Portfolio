"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { nav, profile } from "@/lib/data";
import { scrollTo } from "@/lib/scroll";
import { ease } from "@/lib/anim";
import { Magnetic } from "./motion";

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(nav[0].id);
  const [open, setOpen] = useState(false);

  const [hidden, setHidden] = useState(false);

  // Se cache quand on descend, réapparaît dès qu'on remonte.
  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 12);
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 240);
  });

  // Section active : la dernière dont le haut a franchi le tiers supérieur de l'écran.
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = nav[nav.length - 1].id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: hidden && !open ? "-100%" : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-canvas/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#profil" onClick={go("profil")} className="font-serif text-2xl font-semibold text-navy">
          {profile.shortName.split(" ")[0]} <em className="italic text-accent">{profile.shortName.split(" ")[1]}</em>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-2 text-[15px] transition-colors duration-200 ${
                  isActive ? "text-navy" : "text-ink-3 hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  />
                )}
              </a>
            );
          })}
          <Magnetic>
          <a
            href={profile.cv}
            download
            className="inline-block rounded-full border border-navy px-5 py-2 text-sm font-medium text-navy transition-colors duration-300 hover:bg-navy hover:text-white"
          >
            Mon CV
          </a>
          </Magnetic>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-300 ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-ink transition-transform duration-300 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Navigation mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-5 pb-6">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  className={`border-b border-line py-3.5 font-serif text-2xl ${active === item.id ? "text-accent" : "text-navy"}`}
                >
                  {item.label}
                </a>
              ))}
              <a href={profile.cv} download className="mt-5 text-sm font-medium text-navy underline underline-offset-4">
                Télécharger mon CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
