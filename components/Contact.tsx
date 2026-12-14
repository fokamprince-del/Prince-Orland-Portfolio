"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { links, profile, search, stops } from "@/lib/data";
import { scrollTo } from "@/lib/scroll";
import Clock from "./Clock";
import { ImageReveal, Magnetic } from "./motion";
import { ArrowUpRight, Check, Copy, Download, Em, Github, Linkedin, Mail, Reveal, SectionHeading, Stamp, StatusDot } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Travaillons <Em>ensemble</Em>
            </>
          }
        />

        <Reveal>
          <div className="grid overflow-hidden rounded-[32px] border border-line bg-surface shadow-[var(--shadow-card)] grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-navy p-8 text-white sm:p-11">
              {/* Le centre de Montpellier en fond, fondu dans le bleu marine */}
              <ImageReveal className="absolute inset-0" parallax={6}>
                <Image src="/galerie/montpellier-centre.jpg" alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover opacity-45" />
              </ImageReveal>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-navy/95" />
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/40 blur-[90px]" />
              <div className="relative">
                <p className="inline-flex items-center gap-2.5 text-sm text-emerald-300">
                  <StatusDot className="bg-emerald-300" /> {profile.availability}
                </p>
                <p className="mt-6 font-serif text-4xl font-semibold leading-tight">
                  Un poste, une mission, <em className="italic text-sky">un projet&nbsp;?</em>
                </p>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  Je recherche une alternance pour concevoir, déployer et maintenir des applications web et des APIs.
                  Écrivez-moi, je réponds rapidement.
                </p>
              </div>
              <ul className="relative -mt-4 flex flex-wrap gap-2 text-xs">
                <li className="rounded-full bg-sun px-3 py-1 font-semibold text-navy">
                  {search.rhythm.school} sem. école, {search.rhythm.company} sem. entreprise
                </li>
                {[...search.mobility, search.remote].map((c) => (
                  <li key={c} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-white/90">
                    {c}
                  </li>
                ))}
              </ul>
              <div className="relative flex flex-wrap items-end justify-between gap-6">
              <Magnetic className="relative w-fit">
              <a
                href={`mailto:${profile.email}`}
                className="relative inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-white px-7 text-sm font-medium text-navy transition-colors duration-300 hover:bg-sky"
              >
                <Mail width={16} height={16} /> Écrire un email
              </a>
              </Magnetic>
              <Stamp title={profile.city} subtitle={stops.montpellier.coords} className="w-48" />
              </div>
            </div>

            <ul className="divide-y divide-line">
              <li>
                <div className="flex items-center gap-5 px-7 py-6 sm:px-10">
                  <IconBox>
                    <Mail width={18} height={18} />
                  </IconBox>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-ink-3">Email</p>
                    <a href={`mailto:${profile.email}`} className="block text-[15px] font-medium text-navy hover:text-accent sm:truncate sm:text-base">
                      {profile.email.split("@")[0]}@<wbr />
                      {profile.email.split("@")[1]}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label="Copier l'adresse email"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-navy hover:text-navy"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "ok" : "copy"}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className={copied ? "text-online" : ""}
                      >
                        {copied ? <Check width={15} height={15} /> : <Copy width={15} height={15} />}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </div>
              </li>
              <ContactRow href={links.linkedin} icon={<Linkedin width={17} height={17} />} label="LinkedIn" value="Prince Fokam" />
              <ContactRow href={links.github} icon={<Github width={18} height={18} />} label="GitHub" value="Fokam07" />
              <ContactRow href={links.github2} icon={<Github width={18} height={18} />} label="GitHub, second compte" value="fokamprince-del" />
              <ContactRow href={profile.cv} icon={<Download width={18} height={18} />} label="Curriculum vitae" value="Télécharger mon CV en PDF" download />
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Confirmation animée de copie */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-full bg-navy py-3 pl-3 pr-6 text-sm text-white shadow-[var(--shadow-lift)]"
          >
            <motion.span
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 22, delay: 0.08 }}
              className="grid h-7 w-7 place-items-center rounded-full bg-online"
            >
              <Check width={14} height={14} />
            </motion.span>
            Adresse email copiée
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-9 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="font-serif text-lg text-navy">
          {profile.shortName.split(" ")[0]} <em className="italic text-accent">{profile.shortName.split(" ")[1]}</em>
        </span>
        <span>
          {profile.city}, il est <Clock timeZone={profile.timeZone} />
        </span>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <button type="button" onClick={() => scrollTo(0)} className="w-fit text-navy underline-offset-4 hover:underline">
          Retour en haut
        </button>
      </footer>
      <div className="mx-auto max-w-6xl px-5 pb-8 text-xs text-ink-3 sm:px-8">
        Conçu et développé par moi : Next.js et TypeScript, vérifié à chaque push par GitHub Actions (build et image
        Docker), déployé en continu sur Vercel.
      </div>
      <div aria-hidden className="flex h-1.5">
        <span className="flex-1 bg-accent" />
        <span className="flex-1 bg-terra" />
        <span className="flex-1 bg-olive" />
        <span className="flex-1 bg-sun" />
      </div>
    </section>
  );
}

function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-soft text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
      {children}
    </span>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
  download,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  download?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(download ? { download: "" } : { target: "_blank", rel: "noreferrer" })}
        className="group flex items-center gap-5 px-7 py-6 transition-colors duration-300 hover:bg-canvas sm:px-10"
      >
        <IconBox>{icon}</IconBox>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] uppercase tracking-[0.22em] text-ink-3">{label}</span>
          <span className="block text-[15px] font-medium text-navy sm:truncate sm:text-base">{value}</span>
        </span>
        <ArrowUpRight
          width={18}
          height={18}
          className="text-ink-3 transition-transform duration-300 ease-[var(--ease-mech)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy"
        />
      </a>
    </li>
  );
}
