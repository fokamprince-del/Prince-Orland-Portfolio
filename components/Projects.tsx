"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { gitProjects, hostedSites, links, type GitProject, type HostedSite } from "@/lib/data";
import { ease } from "@/lib/anim";
import { scrollTo } from "@/lib/scroll";
import { ArchFlow, ImageReveal, Spotlight } from "./motion";
import { toneAt, tones, type Tone } from "@/lib/tones";
import { ArrowUpRight, Em, Eyebrow, Github, Reveal, SectionHeading, StatusDot, Tag } from "./ui";

const filters = ["Tous", "Full Stack", "Mobile", "DevOps"] as const;
type Filter = (typeof filters)[number];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("Tous");
  const visible = useMemo(
    () => (filter === "Tous" ? gitProjects : gitProjects.filter((p) => p.kind === filter)),
    [filter],
  );

  return (
    <section id="projets" className="border-t border-line bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Réalisations"
          title={
            <>
              Sites en <Em>production</Em>
            </>
          }
          description="Des sites que j'ai conçus, développés et hébergés pour mes clients, tous accessibles en ligne. D'autres sont en cours de réalisation."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hostedSites.map((s, i) => (
            <Reveal key={s.domain} delay={(i % 3) * 0.07} className="h-full">
              <HostedCard site={s} index={i} />
            </Reveal>
          ))}
        </div>

        {/* D'autres sites clients en préparation */}
        <Reveal className="mt-8">
          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[22px] border-2 border-dashed border-sun/50 bg-sun-soft/60 px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sun text-white">
                <span className="absolute inset-0 animate-ping rounded-full bg-sun/40" />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />
                </svg>
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-navy">D&rsquo;autres sites clients sont en cours de réalisation</p>
                <p className="mt-0.5 text-sm text-ink-2">Ils rejoindront cette liste dès leur mise en ligne.</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <span aria-hidden className="relative hidden h-1.5 w-32 overflow-hidden rounded-full bg-sun/25 sm:block">
                <motion.span
                  className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-sun"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-navy px-5 text-sm font-medium text-white transition-colors hover:bg-terra"
              >
                Un projet ? Parlons-en <ArrowUpRight width={14} height={14} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Projets phares */}
        <div className="mt-28">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-xl">
              <Eyebrow>Projets phares</Eyebrow>
              <h3 className="mt-4 font-serif text-4xl font-semibold leading-tight text-navy">
                Projets personnels <Em>et académiques</Em>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-2">
                Une sélection de projets aux architectures solides : ce qu&apos;ils font, comment ils sont construits et
                ce que j&apos;y ai réalisé.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les projets">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    onClick={() => setFilter(f)}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                      filter === f ? "text-white" : "border border-line text-ink-2 hover:border-navy hover:text-navy"
                    }`}
                  >
                    {filter === f && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-navy"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                    <span className="relative">{f}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <motion.ul layout className="grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p, i) => (
                <motion.li
                  key={p.name}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease, delay: (i % 2) * 0.1 }}
                  className="h-full"
                >
                  <ProjectCard project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-ink-3">
            <span>Le reste de mon code est sur GitHub :</span>
            <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-navy underline-offset-4 hover:underline">
              <Github width={14} height={14} /> Fokam07
            </a>
            <a href={links.github2} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-navy underline-offset-4 hover:underline">
              <Github width={14} height={14} /> fokamprince-del
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HostedCard({ site, index = 0 }: { site: HostedSite; index?: number }) {
  const tone = toneAt(index);
  return (
    <article className="group flex h-full flex-col">
      <Spotlight className="rounded-[22px]" color="rgba(255, 255, 255, 0.18)">
        <a
          href={site.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visiter ${site.name}`}
          className="relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-canvas shadow-[var(--shadow-card)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]"
        >
          <ImageReveal className="absolute inset-0" parallax={5}>
            <Image
              src={site.image}
              alt={`Aperçu de ${site.name}`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-1000 ease-[var(--ease-mech)] group-hover:scale-[1.05]"
            />
          </ImageReveal>
          <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-online">
            <StatusDot /> En ligne
          </span>
          <span className="absolute bottom-4 right-4 z-20 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 ease-[var(--ease-mech)] group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight />
          </span>
        </a>
      </Spotlight>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className={`text-xs font-medium tracking-wide ${tone.text}`}>{site.domain}</p>
        <h4 className="mt-1 font-serif text-2xl font-semibold text-navy">{site.name}</h4>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{site.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {site.stack.map((t) => (
            <Tag key={t} tone={tone}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-5 pt-5 text-sm font-medium">
          <a href={site.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 underline-offset-4 hover:underline ${tone.text}`}>
            Visiter le site <ArrowUpRight width={14} height={14} />
          </a>
          {site.repo && (
            <a href={site.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-ink-3 hover:text-navy">
              <Github width={14} height={14} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const kindTone: Record<GitProject["kind"], Tone> = { "Full Stack": "blue", Mobile: "terra", DevOps: "olive" };

function ProjectCard({ project: p }: { project: GitProject }) {
  const tone = tones[kindTone[p.kind]];
  return (
    <Spotlight className="h-full rounded-[26px]">
      <article className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-canvas p-7 transition-[box-shadow,background-color,border-color] duration-500 hover:bg-surface hover:shadow-[var(--shadow-lift)] sm:p-9">
        <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${tone.bg}`} />
        <div className="flex items-center justify-between text-xs">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold uppercase tracking-[0.18em] ${tone.soft} ${tone.text}`}><span className={`h-1.5 w-1.5 rounded-full ${tone.bg}`} />{p.kind}</span>
          <span className="font-serif text-base italic text-ink-3">{p.year}</span>
        </div>

        <h4 className="mt-4 font-serif text-[2rem] font-semibold leading-none text-navy">{p.name}</h4>
        <p className={`mt-2 font-serif text-lg italic ${tone.text}`}>{p.tagline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{p.description}</p>

        {/* Architecture */}
        <div className={`mt-6 rounded-2xl border p-4 ${tone.border} ${tone.soft}`}>
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-ink-3">Architecture</p>
          <ArchFlow nodes={p.architecture} />
        </div>

        {/* Ce que fait le projet */}
        <ul className="mt-6 space-y-2.5">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-sm leading-relaxed text-ink-2">
              <span aria-hidden className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 ${tone.bg}`} />
              {f}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-sm text-ink-3">
          <span className="font-medium text-navy">Mon rôle :</span> {p.role}
        </p>

        {/* Stack par couche */}
        <dl className="mt-6 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
          {p.stack.map((g) => (
            <div key={g.label}>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink-3">{g.label}</dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <Tag key={t} tone={tone}>{t}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7 text-sm font-medium">
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="relative z-20 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy px-5 py-2.5 text-white transition-colors duration-300 hover:bg-accent"
          >
            <Github width={15} height={15} /> Voir le dépôt
          </a>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="relative z-20 inline-flex items-center gap-1.5 whitespace-nowrap text-navy underline-offset-4 hover:underline"
            >
              Voir la démo <ArrowUpRight width={14} height={14} />
            </a>
          )}
        </div>
      </article>
    </Spotlight>
  );
}
