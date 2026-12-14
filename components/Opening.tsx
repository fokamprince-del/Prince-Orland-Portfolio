"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile, stops } from "@/lib/data";
import { ease } from "@/lib/anim";

/** Rideau d'ouverture : un tampon « Montpellier » puis le rideau se lève. Une fois par visite. */
// Lu une seule fois au chargement de la page (insensible au double effet du mode strict)
const seenAtLoad = typeof window !== "undefined" && !!sessionStorage.getItem("opening-seen");

export default function Opening() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || seenAtLoad) {
      setShow(false);
      return;
    }
    sessionStorage.setItem("opening-seen", "1");
    const t = setTimeout(() => setShow(false), 1650);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[90] grid place-items-center bg-navy text-white"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex w-72 flex-col items-center text-center"
          >
            <span className="flex w-full items-center gap-3">
              <span className="op-line h-px flex-1 origin-right bg-white/70" />
              <span className="op-title text-sm font-semibold uppercase">{profile.city}</span>
              <span className="op-line h-px flex-1 origin-left bg-white/70" />
            </span>
            <span className="op-rise mt-2 text-xs tabular-nums text-white/80" style={{ animationDelay: "0.45s" }}>
              {stops.montpellier.coords}
            </span>
            <span className="op-rise mt-8 font-serif text-3xl font-semibold" style={{ animationDelay: "0.7s" }}>
              Prince <em className="italic text-sky">Fokam</em>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
