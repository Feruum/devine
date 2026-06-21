"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Reveal } from "@/components/reveal"

const phoneFeatures = [
  "External meetups with experts",
  "Supporting our members' events",
  "Workshops on various topics",
  "Mentor weekends",
]

export function Activities() {
  return (
    <section id="activities" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-32">
      {/* Heading */}
      <Reveal>
        <h2 className="text-center font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-blue text-balance md:text-5xl lg:text-6xl">
          activities inside
          <br />
          our community
        </h2>
      </Reveal>

      {/* Center scene */}
      <div className="relative mt-16 flex flex-col items-center md:mt-24">
        {/* Lime rings behind phone */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="rounded-full border-2 border-lime/40 size-[280px] md:size-[400px]" />
          <div className="absolute inset-0 m-auto rounded-full border-2 border-lime/30 size-[380px] md:size-[520px]" />
          <div className="absolute inset-0 m-auto rounded-full border-2 border-lime/20 size-[480px] md:size-[640px]" />
          <div className="absolute inset-0 m-auto rounded-full bg-lime/10 blur-3xl size-[300px] md:size-[420px]" />
        </div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-[420px] w-[220px] flex-col items-center rounded-[2.8rem] border-[7px] border-ink bg-white p-4 sticker-shadow-lg md:h-[480px] md:w-[240px]"
        >
          {/* Notch */}
          <div className="absolute -top-[7px] left-1/2 h-5 w-20 -translate-x-1/2 rounded-b-2xl border-x-[7px] border-b-[7px] border-ink bg-ink" />

          {/* Logo circle */}
          <div className="mt-5 flex size-12 items-center justify-center rounded-full bg-blue font-heading text-sm font-extrabold text-white">
            DV
          </div>

          {/* Feature list inside phone */}
          <div className="mt-5 flex w-full flex-col gap-2.5">
            {phoneFeatures.map((f) => (
              <div
                key={f}
                className="flex items-center gap-1.5 rounded-xl bg-card px-3 py-2.5 text-[11px] font-semibold leading-snug text-ink"
              >
                <span className="text-xs text-blue">✦</span>
                {f}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Floating cards — left side */}
        <motion.div
          initial={{ opacity: 0, x: -60, rotate: -8 }}
          whileInView={{ opacity: 1, x: 0, rotate: -5 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-20 z-20 hidden w-56 md:block"
          style={{ rotate: "-5deg" }}
        >
          <div className="rounded-2xl bg-card px-5 py-4 sticker-shadow">
            <div className="flex items-center gap-2">
              <span className="text-blue">✦</span>
              <p className="text-sm font-bold text-ink">
                Online meetups with experts
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -left-2 bottom-24 z-20 hidden w-52 md:block"
          style={{ rotate: "3deg" }}
        >
          <div className="rounded-2xl bg-card px-5 py-4 sticker-shadow">
            <div className="flex items-center gap-2">
              <span className="text-blue">✦</span>
              <p className="text-sm font-bold text-ink">
                Workshops on various topics
              </p>
            </div>
          </div>
        </motion.div>

        {/* Floating cards — right side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-0 top-32 z-20 hidden w-56 md:block"
          style={{ rotate: "6deg" }}
        >
          <div className="rounded-2xl bg-card px-5 py-4 sticker-shadow">
            <div className="flex items-center gap-2">
              <span className="text-blue">✦</span>
              <p className="text-sm font-bold text-ink">
                Supporting our members' events
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-2 bottom-16 z-20 hidden w-52 md:block"
          style={{ rotate: "-4deg" }}
        >
          <div className="rounded-2xl bg-card px-5 py-4 sticker-shadow">
            <div className="flex items-center gap-2">
              <span className="text-blue">✦</span>
              <p className="text-sm font-bold text-ink">
                Mentor weekends
              </p>
            </div>
          </div>
        </motion.div>

        {/* Left tilted photo — online meetup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="absolute -left-4 top-1/2 z-0 hidden -translate-y-1/2 md:block"
          style={{ rotate: "-8deg" }}
        >
          <div className="relative h-32 w-44 overflow-hidden rounded-2xl sticker-shadow lg:h-40 lg:w-52">
            <Image
              src="/photo-1.jpg"
              alt="Online meetup"
              fill
              className="object-cover"
            />
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-bold text-ink sticker-shadow">
            <span className="size-1.5 rounded-full bg-lime" />
            Online meetups
          </div>
        </motion.div>

        {/* Right tilted photo — offline networking */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="absolute -right-4 top-1/2 z-0 hidden -translate-y-1/2 md:block"
          style={{ rotate: "7deg" }}
        >
          <div className="relative h-32 w-44 overflow-hidden rounded-2xl sticker-shadow lg:h-40 lg:w-52">
            <Image
              src="/photo-6.jpg"
              alt="Networking event"
              fill
              className="object-cover"
            />
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-bold text-ink sticker-shadow" style={{ rotate: "3deg" }}>
            <span className="size-1.5 rounded-full bg-lime" />
            Networking & dinners
          </div>
        </motion.div>

        {/* Decorative emoji */}
        <motion.div
          className="absolute -top-4 right-8 z-20 hidden md:block"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-lime sticker-shadow">
            <span className="text-xl">🔥</span>
          </div>
        </motion.div>
      </div>

      {/* Mobile feature list */}
      <div className="mt-12 flex flex-col gap-3 md:hidden">
        {phoneFeatures.map((f, i) => (
          <Reveal key={f} delay={i * 0.05}>
            <div className="flex items-center gap-2 rounded-2xl bg-card px-5 py-4 text-sm font-bold text-ink sticker-shadow">
              <span className="text-blue">✦</span>
              {f}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
