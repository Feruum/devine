"use client"

import { useCallback, useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { ChevronLeft, ChevronRight } from "lucide-react"

const reviews = [
  {
    name: "Aruzhan",
    role: "1st year, AITU",
    text: "Devine helped me feel at home at university. I made real friends and finally felt confident to speak up.",
  },
  {
    name: "Dana",
    role: "SMM & Creative team",
    text: "The creative projects let me express myself and learn so much about content and teamwork. I love this community.",
  },
  {
    name: "Madina",
    role: "IT Bootcamp participant",
    text: "The 2-day bootcamp pushed me to try tech for the first time. Now I know I can build things too!",
  },
  {
    name: "Aizhan",
    role: "Business Talk attendee",
    text: "Hearing Didar Syrgabayeva speak was so inspiring. Devine shows us what women can achieve.",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = useCallback((dir: number) => {
    setDirection(dir)
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => go(1), 5000)
    return () => clearInterval(timer)
  }, [paused, go])

  const r = reviews[index]

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SectionTitle className="text-center">Voices of Devine</SectionTitle>

      <div className="relative mt-14">
        <div className="relative overflow-hidden px-4 md:px-12">
          <div className="relative min-h-[280px] md:min-h-[240px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -80 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl"
              >
                <div className="rounded-[2rem] bg-card p-8 sticker-shadow md:p-10">
                  <p className="text-lg font-medium leading-relaxed text-ink md:text-xl">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime font-heading text-lg font-extrabold text-ink">
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="font-heading text-base font-bold text-blue">
                        {r.name}
                      </div>
                      <div className="text-sm font-medium text-ink/70">{r.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-blue sticker-shadow transition-colors hover:bg-blue hover:text-white"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-blue" : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-blue sticker-shadow transition-colors hover:bg-blue hover:text-white"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
