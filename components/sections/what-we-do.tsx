"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Reveal } from "@/components/reveal"

const smallCards = [
  {
    emoji: "🔍",
    title: "Scouting teams",
    text: "We find and support talented AITU girls from all backgrounds and help them discover their potential in tech.",
  },
  {
    emoji: "🎉",
    title: "Organizing events",
    text: "From business talks to welcome parties and tech bootcamps — we create spaces where girls connect and grow.",
  },
  {
    emoji: "🎤",
    title: "Teaching & mentoring",
    text: "Our members lead workshops, moderate panels, and share expertise on startups, tech, and career growth.",
  },
  {
    emoji: "💻",
    title: "Internal team training",
    text: "We train our own SMM, design, and event teams — giving girls hands-on experience in real projects.",
  },
]

export function WhatWeDo() {
  return (
    <section id="partnership" className="mx-auto max-w-5xl px-4 py-20 md:px-8 md:py-32">
      {/* Heading */}
      <Reveal>
        <h2 className="text-center font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-blue text-balance md:text-5xl">
          what we do
        </h2>
      </Reveal>

      {/* Featured card */}
      <Reveal delay={0.1} className="mt-12">
        <article className="grid grid-cols-1 overflow-hidden rounded-[2rem] sticker-shadow sm:grid-cols-2">
          {/* Photo left */}
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
            <Image
              src="/photo-7.jpg"
              alt="Devine event"
              fill
              className="object-cover"
            />
          </div>
          {/* Lime content right */}
          <div className="relative bg-lime p-8 md:p-10">
            {/* White circular icon */}
            <div className="absolute right-6 top-6 flex size-12 items-center justify-center rounded-full bg-white sticker-shadow">
              <span className="text-xl">🚀</span>
            </div>
            <h3 className="max-w-xs font-heading text-xl font-extrabold uppercase leading-tight text-ink md:text-2xl">
              Building & leading programs for student teams
            </h3>
            <p className="mt-4 text-sm font-medium leading-relaxed text-ink/80 md:text-base">
              We design and run programs for incubators and accelerators. We
              support student teams from idea stage to their first real
              product launch.
            </p>
          </div>
        </article>
      </Reveal>

      {/* 2x2 grid of small cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {smallCards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <article className="relative h-full rounded-[2rem] bg-card p-7 sticker-shadow transition-transform hover:-translate-y-1">
              {/* White circular icon */}
              <div className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white sticker-shadow">
                <span className="text-lg">{c.emoji}</span>
              </div>
              <h3 className="max-w-[75%] font-heading text-lg font-extrabold uppercase leading-tight text-blue">
                {c.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/80">
                {c.text}
              </p>
              {/* Decorative lime stroke */}
              <div className="mt-4 h-1 w-12 rounded-full bg-lime" />
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
