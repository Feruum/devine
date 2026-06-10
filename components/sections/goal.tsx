"use client"

import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const cards = [
  {
    icon: "🤝",
    title: "Объединяем",
    text: "Создаём поддерживающее и безопасное пространство для общения и обмена мнениями",
    accent: false,
  },
  {
    icon: "🔍",
    title: "Выявляем",
    text: "Находим и продвигаем новые способы устойчивого роста и развития команд",
    accent: false,
  },
  {
    icon: "🚀",
    title: "Ускоряем",
    text: "Помогаем решить вопросы развития, ресурсов, найти и протестировать сценарии роста быстро",
    accent: true,
  },
]

export function Goal() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <div className="text-center">
        <SectionTitle>Наша цель</SectionTitle>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-xl font-bold text-ink md:text-2xl">
            развивать{" "}
            <span className="bg-lime px-1 text-ink">женское технологическое лидерство</span>{" "}
            через значимые программы и сообщества
          </p>
        </Reveal>
      </div>

      <RevealStagger
        stagger={0.25}
        className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {cards.map((c) => (
          <RevealItem
            key={c.title}
            direction="up"
            className={`rounded-[2rem] p-8 ${
              c.accent ? "bg-lime" : "bg-card"
            }`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-2xl">
              {c.icon}
            </div>
            <h3 className="mt-6 font-heading text-2xl font-extrabold uppercase text-blue">
              {c.title}
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
              {c.text}
            </p>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
