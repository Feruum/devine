"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Handshake, Sprout, Rocket, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const cards: { icon: LucideIcon; title: string; text: string; accent: boolean }[] = [
  {
    icon: Handshake,
    title: "Connect",
    text: "We create a warm and safe space where AITU girls meet, network, and build real friendships.",
    accent: false,
  },
  {
    icon: Sprout,
    title: "Grow",
    text: "We help girls learn new skills, gain confidence, and discover their potential in tech, business and creativity.",
    accent: false,
  },
  {
    icon: Rocket,
    title: "Inspire",
    text: "We open doors to opportunities, leadership, and the courage to take the first bold step.",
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
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background">
        <card.icon className="size-7 text-blue" strokeWidth={1.5} />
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
      <div ref={containerRef} className="relative h-[280vh]">
        <div className="sticky top-0 flex min-h-screen items-center">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8">
            <div className="text-center">
              <SectionTitle>Our mission</SectionTitle>
              <Reveal delay={0.1}>
                <p className="mx-auto mt-6 max-w-2xl text-xl font-bold text-ink md:text-2xl">
                  to help AITU girls become{" "}
                  <span className="bg-lime px-1 text-ink">
                    more confident leaders
                  </span>{" "}
                  through community, learning and real opportunities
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
