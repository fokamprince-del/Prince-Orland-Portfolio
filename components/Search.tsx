"use client";

import { motion } from "motion/react";
import { profile, search } from "@/lib/data";
import { ease } from "@/lib/anim";
import { CountUp, Magnetic } from "./motion";
import { Calendar, Download, Eyebrow, Mail, MapPin, StatusDot } from "./ui";

const subject = encodeURIComponent(`Proposition d'alternance ${search.role}`);

export default function Search() {
  const weeks = [
    ...Array.from({ length: search.rhythm.school }, () => "École"),
    ...Array.from({ length: search.rhythm.company }, () => "Entreprise"),
  ];
  const companyShare = Math.round((search.rhythm.company / weeks.length) * 100);

  return (
    <section id="recherche" aria-label="Ce que je recherche" className="relative overflow-hidden bg-[linear-gradient(135deg,#1f5fd6_0%,#173f9e_45%,#0b1f4b_100%)] py-20 text-white md:py-28">
      <div aria-hidden className="drift pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/35 blur-[110px]" />
      <div aria-hidden className="drift pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-terra/40 blur-[110px] [animation-delay:-9s]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Le message */}
        <div className="flex flex-col">
          <Eyebrow light>Ce que je recherche</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="mt-4 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl"
          >
            Une {search.contract.toLowerCase()} en <em className="italic text-sun-soft">{search.role}</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mt-5 max-w-md text-base leading-relaxed text-white/80"
          >
            Étudiant en Mastère à DIGINAMIC, je rejoins votre équipe pour développer, déployer et maintenir vos
            applications, avec un rythme pensé pour l&rsquo;entreprise.
          </motion.p>
          <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-emerald-200">
            <StatusDot className="bg-emerald-300" /> {profile.availability}
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-10">
            <Magnetic>
              <a
                href={`mailto:${profile.email}?subject=${subject}`}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-sm font-semibold text-navy transition-colors duration-300 hover:bg-sun-soft"
              >
                <Mail width={16} height={16} /> Me proposer une alternance
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cv}
                download
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/40 px-7 text-sm font-medium text-white transition-colors duration-300 hover:bg-white/10"
              >
                <Download width={15} height={15} /> Mon CV
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Les faits */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Rythme */}
          <Tile className="sm:col-span-2" delay={0}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <TileLabel>Rythme</TileLabel>
                <p className="mt-2 font-serif text-2xl font-semibold leading-tight">
                  {search.rhythm.school} semaine de cours, {search.rhythm.company} semaines en entreprise
                </p>
              </div>
              <p className="text-right">
                <span className="block font-serif text-5xl font-semibold leading-none text-sun-soft">
                  <CountUp value={`${companyShare} %`} />
                </span>
                <span className="text-xs text-white/70">du temps chez vous</span>
              </p>
            </div>
            <ol className="mt-6 grid grid-cols-4 gap-2" aria-label="Un cycle de quatre semaines">
              {weeks.map((w, i) => (
                <li key={i}>
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.12 }}
                    className={`h-14 origin-bottom rounded-xl ${w === "École" ? "bg-sun" : "bg-white/90"}`}
                  />
                  <p className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${w === "École" ? "text-sun-soft" : "text-white/75"}`}>
                    Sem. {i + 1} <span className="block font-normal normal-case tracking-normal">{w}</span>
                  </p>
                </li>
              ))}
            </ol>
          </Tile>

          {/* Mobilité */}
          <Tile delay={0.1}>
            <TileLabel>Mobilité</TileLabel>
            <ul className="mt-4 flex flex-wrap gap-2">
              {search.mobility.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.1 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-navy"
                >
                  <MapPin width={13} height={13} className="text-terra" /> {c}
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.3 + search.mobility.length * 0.1 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-terra px-3.5 py-1.5 text-sm font-medium text-white"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
                {search.remote}
              </motion.li>
            </ul>
          </Tile>

          {/* Durée */}
          <Tile delay={0.2}>
            <TileLabel>Contrat</TileLabel>
            <p className="mt-2 font-serif text-2xl font-semibold">{search.contract}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/80">
              <Calendar width={14} height={14} className="text-sun-soft" /> {search.until}
            </p>
            <p className="mt-1 text-sm text-white/60">{search.school}</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Tile({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease, delay }}
      className={`rounded-[22px] border border-white/15 bg-white/[0.08] p-6 backdrop-blur-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}

const TileLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60">{children}</p>
);
