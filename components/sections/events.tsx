"use client"

import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const tags = [
  "Менторские встречи",
  "Карьерные воркшопы",
  "Networking-вечера",
  "Tech-лекции",
  "Демо-дни стартапов",
  "Книжный клуб",
  "Public speaking",
  "Хакатоны",
]

export function Events() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 text-center md:px-8 md:py-24">
      <SectionTitle>
        Примеры мероприятий,
        <br />
        которые мы проводим
      </SectionTitle>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {tags.map((t, i) => (
          <Reveal key={t} direction="scale" delay={i * 0.05}>
            <span className="inline-block rounded-full border-2 border-blue px-5 py-3 text-sm font-bold text-blue transition-colors hover:bg-blue hover:text-primary-foreground">
              {t}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
