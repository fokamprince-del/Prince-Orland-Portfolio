"use client";

import Image from "next/image";
import { experiences, type Experience } from "@/lib/data";
import { toneAt, type Tone, tones } from "@/lib/tones";
import { CountUp, ImageReveal, Spotlight, StaggerList } from "./motion";
import { Calendar, Em, MapPin, Monogram, Reveal, SectionHeading, Tag, Stamp } from "./ui";

export default function Experiences() {
  return (
    <section id="experiences" className="border-t border-line bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Parcours professionnel"
          title={
            <>
              Mes <Em>expériences</Em>
            </>
          }
          description="Banque, aéronautique et agence web : des projets livrés en conditions réelles, du développement jusqu'au déploiement."
        />
        <ol className="flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <li key={exp.company}>
              <Reveal delay={i * 0.05}>
                <Spotlight className="rounded-[28px]">
                  <ExperienceCard exp={exp} tone={toneAt(i)} />
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, tone }: { exp: Experience; tone: (typeof tones)[Tone] }) {
  return (
    <article className="group grid overflow-hidden rounded-[28px] border border-line bg-canvas transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] lg:grid-cols-[minmax(0,360px)_1fr]">
      {/* Visuel : bâtiment et logo */}
      <div className="relative aspect-[16/10] overflow-hidden bg-navy sm:aspect-[16/8] lg:aspect-auto lg:min-h-[340px]">
        <span aria-hidden className={`absolute inset-x-0 top-0 z-10 h-1.5 ${tone.bg}`} />
        {exp.image ? (
          <>
            <ImageReveal className="absolute inset-0" parallax={7}>
              <Image
                src={exp.image}
                alt={`${exp.company}, locaux`}
                fill
                sizes="(min-width: 768px) 360px, 100vw"
                className="object-cover grayscale-[35%] transition-[transform,filter] duration-1000 ease-[var(--ease-mech)] group-hover:scale-[1.05] group-hover:grayscale-0"
              />
            </ImageReveal>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/45" />
            <Stamp
              title={exp.location.split(",")[0]}
              subtitle={exp.location.split(",")[1]?.trim()}
              className="absolute inset-x-8 top-6"
            />
          </>
        ) : (
          // Visuel par défaut tant qu'aucune photo n'est fournie (champ `image` dans lib/data.ts)
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-navy to-navy-2 px-6 pb-16 text-center lg:pb-0">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/40 blur-[70px]" />
            <div className="relative">
              <p className="font-serif text-4xl font-semibold italic text-white">{exp.company}</p>
              <p className="mt-2 text-sm text-sky">{exp.location}</p>
            </div>
          </div>
        )}
        <div
          className={`absolute bottom-5 left-5 grid h-16 place-items-center overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] ${
            exp.logoWide ? "w-36 px-3 py-2" : "w-16 p-1.5"
          }`}
        >
          {exp.logo ? (
            <span className="relative block h-full w-full">
              <Image src={exp.logo} alt={`Logo ${exp.company}`} fill sizes="144px" className="object-contain" />
            </span>
          ) : (
            <Monogram text={exp.company} className="h-full w-full rounded-xl text-xl" />
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className="flex flex-col p-7 sm:p-10">
        <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${tone.text}`}>{exp.company}</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-navy">{exp.role}</h3>
        {exp.companyFull && <p className="mt-1.5 text-sm italic text-ink-3">{exp.companyFull}</p>}

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-ink-3">
          <span className="inline-flex items-center gap-2">
            <Calendar width={14} height={14} className={tone.text} /> {exp.period}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin width={14} height={14} className={tone.text} /> {exp.location}
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {exp.highlights.map((h) => (
            <div key={h.label} className={`rounded-2xl px-5 py-4 ${tone.soft}`}>
              <p className={`font-serif text-4xl font-semibold leading-none ${tone.text}`}>
                <CountUp value={h.value} />
              </p>
              <p className="mt-2 text-xs leading-snug text-navy/70">{h.label}</p>
            </div>
          ))}
        </div>

        <StaggerList className="mt-7 space-y-3">
          {exp.achievements.map((a) => (
            <span key={a} className="flex gap-3.5 text-[15px] leading-relaxed text-ink-2">
              <span aria-hidden className={`mt-[0.6rem] h-1.5 w-1.5 shrink-0 rotate-45 ${tone.bg}`} />
              {a}
            </span>
          ))}
        </StaggerList>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
          {exp.stack.map((t) => (
            <Tag key={t} tone={tone}>{t}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
