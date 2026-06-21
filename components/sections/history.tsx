"use client"

import { motion } from "framer-motion"

const milestones = [
  {
    year: "2023",
    label: "Start",
    labelEmoji: "🌱",
    points: [
      "Devine founded at AITU",
      "First team formed",
      "Mission defined",
    ],
    stats: "15 founding members",
    accent: "white",
    rotate: "-3deg",
  },
  {
    year: "2023",
    label: "Welcome",
    labelEmoji: "🎉",
    points: [
      "First Welcome Party",
      "Open sign-ups for all AITU girls",
      "Community begins to grow",
    ],
    stats: "50+ girls joined",
    accent: "white",
    rotate: "2deg",
  },
  {
    year: "2024",
    label: "Grow",
    labelEmoji: "📈",
    points: [
      "Business Talk with Didar Syrgabayeva",
      "Girls in Tech with Astana Hub",
      "2-day IT Bootcamp launched",
    ],
    stats: "200+ active members",
    accent: "white",
    rotate: "-2deg",
  },
  {
    year: "2025",
    label: "Now",
    labelEmoji: "🚀",
    points: [
      "Networking, tech, creative media",
      "Internal SMM & design teams",
      "Partnerships with Astana Hub & more",
    ],
    stats: "300+ girls · 15+ events · 5+ partners",
    accent: "lime",
    rotate: "4deg",
  },
]

export function History() {
  return (
    <section className="relative">
      {/* Wavy top edge */}
      <div className="leading-none">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[50px] w-full md:h-[80px]"
          aria-hidden
        >
          <path
            d="M0,40 C200,80 400,10 720,40 C1040,70 1240,20 1440,50 L1440,0 L0,0 Z"
            fill="var(--blue)"
          />
        </svg>
      </div>

      {/* Blue section */}
      <div className="bg-blue py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white text-balance md:text-5xl lg:text-6xl"
          >
            our journey
            <br />
            so far
          </motion.h2>

          {/* Timeline */}
          <div className="relative mt-16 md:mt-24">
            {/* Curved timeline line */}
            <svg
              className="pointer-events-none absolute left-0 top-1/2 w-full -translate-y-1/2"
              viewBox="0 0 1400 120"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0 60 Q 200 20, 400 60 T 800 50 T 1200 70 T 1400 60"
                stroke="#D6FF3F"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
            </svg>

            {/* Cards */}
            <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: parseFloat(m.rotate) }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ rotate: m.rotate }}
                  className="relative"
                >
                  {/* Lime dot on timeline */}
                  <div className="absolute -top-4 left-1/2 z-20 size-5 -translate-x-1/2 rounded-full border-4 border-blue bg-lime" />

                  {/* Card */}
                  <div
                    className={`rounded-3xl p-6 sticker-shadow-lg ${
                      m.accent === "lime"
                        ? "bg-lime"
                        : "bg-white"
                    }`}
                  >
                    {/* Pill label */}
                    <div
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
                      style={{ rotate: "-3deg" }}
                    >
                      <span>{m.labelEmoji}</span>
                      <span className={m.accent === "lime" ? "text-ink" : "text-blue"}>
                        {m.label}
                      </span>
                    </div>

                    {/* Year */}
                    <div className="mt-3 font-heading text-4xl font-extrabold text-blue md:text-5xl">
                      {m.year}
                    </div>

                    {/* Bullet points */}
                    <ul className="mt-4 flex flex-col gap-1.5">
                      {m.points.map((p, j) => (
                        <li
                          key={j}
                          className={`flex items-start gap-1.5 text-xs font-medium leading-relaxed ${
                            m.accent === "lime" ? "text-ink/80" : "text-ink/70"
                          }`}
                        >
                          <span className="mt-0.5 shrink-0 text-lime">✦</span>
                          {p}
                        </li>
                      ))}
                    </ul>

                    {/* Stats */}
                    <div className="mt-4 border-t border-blue/10 pt-3 text-xs font-bold text-blue">
                      {m.stats}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wavy bottom edge */}
      <div className="leading-none">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[50px] w-full md:h-[80px]"
          aria-hidden
          style={{ transform: "rotate(180deg)" }}
        >
          <path
            d="M0,40 C200,80 400,10 720,40 C1040,70 1240,20 1440,50 L1440,0 L0,0 Z"
            fill="var(--blue)"
          />
        </svg>
      </div>
    </section>
  )
}
