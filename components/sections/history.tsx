"use client"

import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const milestones = [
  {
    year: "2020",
    text: "Запустили первый закрытый чат на 50 участниц и провели первую онлайн-встречу.",
    accent: "card",
  },
  {
    year: "2021",
    text: "Выросли до 500 участниц, запустили менторскую программу и первые воркшопы.",
    accent: "lime",
  },
  {
    year: "2023",
    text: "Открыли локальные сообщества в 10 городах и провели офлайн-конференцию.",
    accent: "card",
  },
  {
    year: "2024+",
    text: "1500+ участниц в 25 странах, десятки партнёров и собственные программы развития.",
    accent: "pink",
  },
]

export function History() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">
        История развития
        <br />
        сообщества
      </SectionTitle>

      <RevealStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map((m, i) => (
          <RevealItem
            key={m.year}
            direction={i % 2 === 0 ? "up" : "down"}
            className={`flex flex-col rounded-[2rem] p-7 ${
              m.accent === "lime"
                ? "bg-lime text-ink"
                : m.accent === "pink"
                  ? "bg-pink text-primary-foreground"
                  : "bg-card text-ink"
            }`}
          >
            <span className="font-heading text-3xl font-extrabold">{m.year}</span>
            <p className="mt-4 text-sm font-medium leading-relaxed">{m.text}</p>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
