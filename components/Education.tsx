"use client";

import Image from "next/image";
import { education } from "@/lib/data";
import { toneAt } from "@/lib/tones";
import { ImageReveal, Spotlight } from "./motion";
import { Calendar, Em, MapPin, Monogram, Reveal, SectionHeading } from "./ui";

export default function Education() {
  return (
    <section id="formation" className="border-t border-line bg-[linear-gradient(180deg,var(--color-canvas)_0%,var(--color-terra-soft)_100%)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Formation"
          title={
            <>
              Parcours <Em>académique</Em>
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {education.map((e, i) => {
            const tone = toneAt(i + 1);
            return (
            <Reveal key={e.school} delay={i * 0.07} className="h-full">
              <Spotlight className="h-full rounded-[24px]">
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[24px] border transition-[transform,box-shadow] duration-500 ease-[var(--ease-mech)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
                  e.current ? `${tone.border} bg-surface ring-4 ${tone.ring}` : "border-line bg-surface"
                }`}
              >
                {/* Campus et logo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <span aria-hidden className={`absolute inset-x-0 top-0 z-10 h-1.5 ${tone.bg}`} />
                  {e.image && (
                    <ImageReveal className="absolute inset-0" parallax={6} delay={i * 0.12}>
                      <Image
                        src={e.image}
                        alt={`Campus ${e.school}`}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-cover grayscale-[35%] transition-[transform,filter] duration-1000 ease-[var(--ease-mech)] group-hover:scale-[1.05] group-hover:grayscale-0"
                      />
                    </ImageReveal>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                  {e.current && (
                    <span className={`absolute right-4 top-4 rounded-full ${tone.bg} px-3 py-1 text-[11px] font-medium text-white`}>
                      En cours
                    </span>
                  )}
                  <div
                    className={`absolute bottom-4 left-4 grid h-14 place-items-center overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] ${
                      e.logoWide ? "w-40 px-3 py-2" : "w-14 p-1"
                    }`}
                  >
                    {e.logo ? (
                      <span className="relative block h-full w-full">
                        <Image src={e.logo} alt={`Logo ${e.school}`} fill sizes="160px" className="object-contain" />
                      </span>
                    ) : (
                      <Monogram text={e.school} className="h-full w-full rounded-xl text-xl" />
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${tone.text}`}>{e.school}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-navy">{e.degree}</h3>
                  {e.detail && <p className="mt-3 text-sm leading-relaxed text-ink-2">{e.detail}</p>}
                  {e.badge && (
                    <p className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full border ${tone.border} ${tone.soft} px-3.5 py-1.5 text-xs font-medium text-navy`}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={tone.hex} strokeWidth="1.8" aria-hidden>
                        <circle cx="12" cy="9" r="6" />
                        <path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" />
                      </svg>
                      {e.badge}
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-6 text-sm text-ink-3">
                    <span className="inline-flex items-center gap-2">
                      <Calendar width={14} height={14} className={tone.text} /> {e.period}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin width={14} height={14} className={tone.text} /> {e.location}
                    </span>
                  </div>
                </div>
              </article>
              </Spotlight>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
