"use client"

import { motion } from "framer-motion"
import { Reveal } from "@/components/reveal"

type Role = { label: string; accent?: boolean; emoji?: string }

const roles: Role[] = [
  { label: "Founders", accent: true, emoji: "🦄" },
  { label: "Developers" },
  { label: "PR specialists" },
  { label: "Investors", accent: true, emoji: "💸" },
  { label: "Designers" },
  { label: "Recruiters" },
  { label: "Journalists" },
  { label: "CEO" },
  { label: "Venture partners" },
  { label: "Product managers" },
  { label: "Marketers" },
  { label: "Consultants" },
  { label: "Data scientists" },
  { label: "Innovation managers", accent: true, emoji: "🚀" },
  { label: "Mentors" },
  { label: "Lawyers" },
  { label: "Product designers" },
  { label: "UX/UI specialists" },
  { label: "SMM specialists" },
]

const rotations = [-2, 1, -1, 2, 0, -3, 1, 0, 2, -1, 0, 1, -2, 0, 1, -1, 2, 0, -1]

export function Roles() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-32">
      {/* Big blue heading */}
      <Reveal>
        <h2 className="text-center font-heading text-[3rem] font-extrabold uppercase leading-[0.9] tracking-tight text-blue text-balance sm:text-7xl md:text-8xl lg:text-9xl">
          DEVINE
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mx-auto mt-8 max-w-xl text-center text-lg font-bold leading-relaxed text-ink md:text-xl">
          is a community of AITU students exploring
          <br />
          tech, business, creativity and leadership
        </p>
      </Reveal>

      {/* Pill tags cloud */}
      <div className="mt-14 flex flex-wrap justify-center gap-3 md:gap-4">
        {roles.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.5,
              delay: i * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ rotate: `${rotations[i % rotations.length]}deg` }}
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold text-ink sticker-shadow transition-transform hover:scale-105 ${
                r.accent ? "bg-lime" : "bg-card"
              }`}
            >
              {r.emoji && <span className="text-base">{r.emoji}</span>}
              {r.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom statement with hand-drawn underlines */}
      <Reveal delay={0.2} className="mt-20">
        <p className="mx-auto max-w-2xl text-center text-xl font-bold leading-relaxed text-ink md:text-2xl">
          what unites us is the desire to grow in
          <br />
          tech long-term,{" "}
          <span className="hand-drawn-underline">share experience</span>
          {" "}
          and{" "}
          <span className="hand-drawn-underline">support each other</span>
        </p>
      </Reveal>
    </section>
  )
}
