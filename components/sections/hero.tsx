"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowDown } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"

export function Hero() {
  return (
    <section id="top" className="px-3 pt-20 md:px-6 md:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-blue px-6 py-10 md:rounded-[3.5rem] md:px-12 md:py-16"
      >
        {/* Subtle decorative grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Sticker decorations */}
        <motion.div
          className="absolute left-4 top-10 z-20 md:left-10 md:top-16"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          <div className="flex items-center gap-2 rounded-full bg-lime px-4 py-2 sticker-shadow -rotate-6">
            <span className="text-lg">💗</span>
            <span className="text-xs font-bold uppercase text-ink">join us</span>
          </div>
        </motion.div>

        <motion.div
          className="absolute right-4 top-8 z-20 md:right-12 md:top-12"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
        >
          <div className="flex size-16 items-center justify-center rounded-full bg-lime sticker-shadow rotate-12 md:size-20">
            <span className="text-2xl md:text-3xl">🌸</span>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 right-8 z-20 hidden md:block"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
        >
          <div className="flex size-14 items-center justify-center rounded-full bg-pink sticker-shadow -rotate-12">
            <span className="text-xl">✨</span>
          </div>
        </motion.div>

        {/* Center content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Badge */}
          <motion.span
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2 text-xs font-bold uppercase tracking-wide text-ink sticker-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="size-1.5 rounded-full bg-ink" />
            AITU Women Club
          </motion.span>

          {/* Headline with center sticker */}
          <div className="relative flex flex-col items-center">
            <motion.h1
              className="font-heading text-[2rem] font-extrabold uppercase leading-[0.92] tracking-tight text-white text-balance sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              community of
              <br />
              AITU girls
            </motion.h1>

            {/* Center sticker between lines */}
            <motion.div
              className="absolute -right-2 top-1/2 -translate-y-1/2 md:right-4"
              initial={{ opacity: 0, scale: 0, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 180 }}
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-lime sticker-shadow md:size-16">
                <span className="text-xl md:text-2xl">🚀</span>
              </div>
            </motion.div>
          </div>

          {/* Sparkles near headline */}
          <motion.div
            className="mt-4 flex gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="text-2xl text-lime">✦</span>
            <span className="text-lg text-lime/70">✦</span>
            <span className="text-2xl text-lime">✦</span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-white/85 md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            A women-led student community at Astana IT University. We help girls
            connect, grow, become more confident, and explore opportunities in
            tech, business, creativity, and leadership.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <MagneticButton
              as="a"
              href="#join"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-sm font-bold uppercase text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Join the club
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#partnership"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 text-sm font-bold uppercase text-ink transition-transform hover:scale-105"
            >
              Collaborate with us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

          {/* Inline stats */}
          <motion.div
            className="mt-10 flex gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {[
              { num: "300+", label: "Girls" },
              { num: "15+", label: "Events" },
              { num: "5+", label: "Partners" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-heading text-3xl font-extrabold text-lime md:text-4xl">
                  {s.num}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/60">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-4 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-white/40"
          >
            <ArrowDown className="size-4" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
