"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { experiences, gitProjects, hostedSites, links, profile } from "@/lib/data";
import { useState } from "react";
import { ease, openingDelay } from "@/lib/anim";
import { toneAt } from "@/lib/tones";
import { scrollTo } from "@/lib/scroll";
import SiteStack from "./SiteStack";
import { CountUp, Magnetic, SplitWords } from "./motion";
import { ButtonLink, buttonStyles, Download, Github, Mail, StatusDot } from "./ui";

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export default function Profile() {
  const [d] = useState(openingDelay);
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 + d } },
  };
  const stats = [
    { value: experiences.length, label: "expériences en entreprise" },
    { value: hostedSites.length, label: "sites clients en production" },
    { value: gitProjects.length, label: "projets phares" },
  ];

  return (
    <section id="profil" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-36">
      {/* Halo de couleur discret */}
      <div aria-hidden className="drift pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky/80 blur-[120px]" />
      <div aria-hidden className="drift pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-terra-soft blur-[110px] [animation-delay:-7s]" />
      <div aria-hidden className="drift pointer-events-none absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-sun-soft blur-[110px] [animation-delay:-13s]" />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Colonne gauche */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col">
          <motion.p variants={item} className="inline-flex items-center gap-2.5 text-sm text-online">
            <StatusDot /> {profile.availability}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex items-center gap-4">
            <a
              href="#carnet"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#carnet");
              }}
              aria-label="Voir mes photos"
              className="group relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-[var(--shadow-card)]"
            >
              <Image
                src="/images/prince.jpg"
                alt={`Portrait de ${profile.name}`}
                fill
                priority
                sizes="56px"
                className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-110"
              />
            </a>
            <p className="text-lg text-ink-2">
              Bonjour, je suis <span className="text-ink">{profile.name}</span>.
            </p>
          </motion.div>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-[1.02] text-navy sm:text-6xl">
            <SplitWords text="Développeur Full Stack" onLoad delay={0.25 + d} stagger={0.09} />{" "}
            <SplitWords text="& DevOps" onLoad delay={0.55 + d} stagger={0.09} wordClassName="italic text-accent" />
          </h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-ink-2">
            {profile.intro}
          </motion.p>

          <motion.p variants={item} className="mt-5 text-sm text-ink-3">
            {profile.location} <span className="mx-2 text-gold">·</span> {profile.languages}{" "}
            <span className="mx-2 text-gold">·</span> {profile.extra}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <ButtonLink href={profile.cv} download>
                <Download width={15} height={15} /> Télécharger mon CV
              </ButtonLink>
            </Magnetic>
            <Magnetic>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className={buttonStyles.secondary}
            >
              <Mail width={15} height={15} /> Me contacter
            </a>
            </Magnetic>
            <Magnetic>
              <ButtonLink href={links.github} variant="secondary" external>
                <Github width={15} height={15} /> GitHub
              </ButtonLink>
            </Magnetic>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid grid-cols-3 border-t border-line pt-6">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? "border-l border-line pl-5" : "pr-5"}>
                <dt className="sr-only">{s.label}</dt>
                <dd className={`font-serif text-4xl font-semibold ${toneAt(i).text}`}>
                  <CountUp value={s.value} duration={1.6} />
                </dd>
                <dd className="mt-1 text-xs leading-snug text-ink-3">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Colonne droite : sites en production sur un panneau coloré */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.25 + d }}
          className="relative self-start overflow-hidden rounded-[32px] bg-navy px-5 pb-7 pt-9 text-white sm:px-9 sm:pb-9 sm:pt-11"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/50 blur-[90px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent/30 blur-[100px]" />
          <div className="relative">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-sky">En production</p>
            <p className="mt-3 font-serif text-3xl font-semibold leading-tight">
              {countWord(hostedSites.length)} sites clients, <em className="italic text-sky">conçus, déployés et hébergés</em>
            </p>
            <SiteStack sites={hostedSites} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const words = ["Zéro", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix", "Onze", "Douze"];
const countWord = (n: number) => words[n] ?? String(n);
