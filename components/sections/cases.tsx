"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"
import { TiltCard } from "@/components/tilt-card"

const cases = [
  {
    img: "/photo-6.jpg",
    title: "Business Talk with Didar Syrgabayeva",
    text: "An inspiring evening where our girls heard a real story of growth, leadership and resilience.",
  },
  {
    img: "/photo-7.jpg",
    title: "2-Day IT Bootcamp & Girls in Tech",
    text: "Hands-on tech learning in collaboration with Astana Hub, giving AITU girls practical skills and confidence.",
  },
]

function CaseCard({ c, i }: { c: (typeof cases)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <Reveal direction={i === 0 ? "right" : "left"}>
      <TiltCard className="overflow-hidden rounded-[2rem] bg-card" maxTilt={8}>
        <article>
          <div ref={ref} className="relative aspect-[16/10] w-full overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 -top-[8%] h-[116%]">
              <Image
                src={c.img}
                alt={c.title}
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
          <div className="p-8">
            <h3 className="font-heading text-xl font-extrabold uppercase text-blue">
              {c.title}
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
              {c.text}
            </p>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  )
}

export function Cases() {
  return (
    <section id="cases" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Highlights</SectionTitle>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
        {cases.map((c, i) => (
          <CaseCard key={c.title} c={c} i={i} />
        ))}
      </div>
    </section>
  )
}
