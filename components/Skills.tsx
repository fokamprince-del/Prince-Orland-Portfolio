"use client";

import { skills } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui";
import { Marquee } from "./motion";
import { toneAt } from "@/lib/tones";

export default function Skills() {
  return (
    <section id="competences" className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      <div aria-hidden className="drift pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-accent/45 blur-[120px]" />
      <div aria-hidden className="drift pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-terra/35 blur-[120px] [animation-delay:-6s]" />
      <div aria-hidden className="drift pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 rounded-full bg-sun/20 blur-[120px] [animation-delay:-12s]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Compétences"
          title={
            <>
              Ma stack <em className="italic text-sky">technique</em>
            </>
          }
        />
      </div>

      {/* Bandeau défilant des technologies */}
      <Marquee speed={45} className="relative mb-14 border-y border-white/10 py-6">
        {skills
          .flatMap((g) => g.items)
          .map((s, i) => (
            <span key={s} className="flex items-center gap-10 pr-10 font-serif text-3xl italic text-white/85 sm:text-4xl">
              {s}
              <span aria-hidden className={`h-2 w-2 rotate-45 ${toneAt(i).bg}`} />
            </span>
          ))}
      </Marquee>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => {
            const tone = toneAt(i + 1);
            return (
            <Reveal key={g.title} delay={i * 0.07} className="h-full">
              <div className="relative h-full overflow-hidden rounded-[22px] border border-white/12 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-white/[0.08]">
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${tone.bg}`} />
                <h3 className="font-serif text-2xl font-semibold">{g.title}</h3>
                <span aria-hidden className={`mt-4 block h-0.5 w-10 ${tone.bg}`} />
                <ul className="mt-5 space-y-2.5">
                  {g.items.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-[15px] text-white/80">
                      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${tone.bg}`} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
