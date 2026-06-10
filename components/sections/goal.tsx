"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Reveal } from "@/components/reveal"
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

function ScrollCard({
  card,
  index,
  total,
  progress,
}: {
  card: (typeof cards)[number]
  index: number
  total: number
  progress: MotionValue<number>
}) {
  // Distribute the appearance across the scrollable range.
  // Card i appears during its own slice of the scroll progress.
  const start = 0.1 + (index / total) * 0.6
  const end = start + 0.18

  const opacity = useTransform(progress, [start, end], [0, 1])
  const y = useTransform(progress, [start, end], [60, 0])
  const scale = useTransform(progress, [start, end], [0.92, 1])

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`rounded-[2rem] p-8 ${card.accent ? "bg-lime" : "bg-card"}`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-2xl">
        {card.icon}
      </div>
      <h3 className="mt-6 font-heading text-2xl font-extrabold uppercase text-blue">
        {card.title}
      </h3>
      <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
        {card.text}
      </p>
    </motion.div>
  )
}

export function Goal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  return (
    <section id="about">
      {/* Tall container creates the scroll distance needed to reveal cards one by one */}
      <div ref={containerRef} className="relative h-[280vh]">
        {/* Sticky viewport keeps the content centered while the page scrolls */}
        <div className="sticky top-0 flex min-h-screen items-center">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8">
            <div className="text-center">
              <SectionTitle>Наша цель</SectionTitle>
              <Reveal delay={0.1}>
                <p className="mx-auto mt-6 max-w-2xl text-xl font-bold text-ink md:text-2xl">
                  развивать{" "}
                  <span className="bg-lime px-1 text-ink">
                    женское технологическое лидерство
                  </span>{" "}
                  через значимые программы и сообщества
                </p>
              </Reveal>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {cards.map((c, i) => (
                <ScrollCard
                  key={c.title}
                  card={c}
                  index={i}
                  total={cards.length}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
