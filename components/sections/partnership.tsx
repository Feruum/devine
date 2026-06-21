"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"

const cards = [
  {
    emoji: "🚀",
    title: "Стартапы",
    text: "Мы знаем, где найти стартапы и как с ними работать, как найти релевантную воронку и как довести программу до результата.",
    bg: "bg-[#f8f3eb]",
    text_color: "text-[#1b2552]",
    border: "",
    rotate: "-4deg",
    offsetX: "-32px",
  },
  {
    emoji: "⚡",
    title: "Акселераторы",
    text: "Умеем запускать акселераторы эффективно и бережливо по ресурсам. Приносить результаты и показывать социальный вклад.",
    bg: "bg-[#fffaf2]",
    text_color: "text-[#1b2552]",
    border: "border border-[#1b2552]/15",
    rotate: "3deg",
    offsetX: "28px",
  },
  {
    emoji: "✨",
    title: "Рекрутинг",
    text: "Специализируемся в рекрутинге женских талантов и команд.",
    bg: "bg-[#1b2552]",
    text_color: "text-[#f8f3eb]",
    border: "border border-[#f8f3eb]/30",
    rotate: "-2deg",
    offsetX: "0px",
  },
]

function StackCard({
  card,
  index,
  progress,
}: {
  card: (typeof cards)[number]
  index: number
  progress: MotionValue<number>
}) {
  const start = index * 0.22
  const end = start + 0.22

  const opacity = useTransform(progress, [start, start + 0.08], [0, 1])
  const y = useTransform(progress, [start, end], [300, index * -36])
  const scale = useTransform(progress, [start, end], [0.92, 1])
  const rotate = useTransform(progress, [start, end], [8, parseFloat(card.rotate)])

  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        rotate,
        zIndex: index + 1,
        x: card.offsetX,
      }}
      className={`absolute inset-x-0 rounded-[1.5rem] p-8 shadow-2xl md:p-10 ${card.bg} ${card.text_color} ${card.border}`}
    >
      <div className="mb-4 flex items-center justify-center gap-3">
        <span className="text-3xl">{card.emoji}</span>
        <h3 className="font-heading text-xl font-bold md:text-2xl">{card.title}</h3>
      </div>
      <p className="text-center text-base font-medium leading-relaxed md:text-lg">
        {card.text}
      </p>
    </motion.div>
  )
}

export function Partnership() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const headingOpacity = useTransform(scrollYProgress, [0, 0.08, 0.2], [1, 1, 0.25])
  const headingY = useTransform(scrollYProgress, [0, 0.1], [0, -30])

  return (
    <section ref={containerRef} id="partnership" className="relative">
      {/* Wavy top edge */}
      <div style={{ lineHeight: 0 }}>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[60px] w-full md:h-[100px]"
          aria-hidden
        >
          <path
            d="M0,40 C240,110 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z"
            fill="#1b2552"
          />
        </svg>
      </div>

      {/* Dark navy section body */}
      <div className="relative bg-[#1b2552]">
        {/* Heading */}
        <div className="mx-auto max-w-3xl px-6 pt-8 md:pt-16">
          <motion.h2
            style={{ opacity: headingOpacity, y: headingY }}
            className="text-center font-heading text-2xl font-bold leading-tight tracking-tight text-[#f8f3eb] md:text-4xl lg:text-5xl"
          >
            Мы открыты к сотрудничеству и партнёрству
          </motion.h2>
        </div>

        {/* Sticky stacking cards */}
        <div className="relative px-6" style={{ height: "260vh" }}>
          <div className="sticky top-0 flex h-screen items-center justify-center">
            <div className="relative w-full max-w-2xl" style={{ minHeight: "320px" }}>
              {cards.map((card, i) => (
                <StackCard
                  key={i}
                  card={card}
                  index={i}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wavy bottom edge */}
      <div style={{ lineHeight: 0 }}>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[60px] w-full md:h-[100px]"
          aria-hidden
          style={{ transform: "rotate(180deg)" }}
        >
          <path
            d="M0,40 C240,110 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z"
            fill="#1b2552"
          />
        </svg>
      </div>
    </section>
  )
}
