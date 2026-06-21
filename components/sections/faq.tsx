"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Reveal } from "@/components/reveal"

const faqs = [
  {
    q: "How do I join Devine?",
    a: "Just reach out through our social media or fill in the form on this page. We welcome every AITU girl who wants to be part of the community.",
  },
  {
    q: "Is it free to join?",
    a: "Yes! Joining Devine is completely free. Some special programs or trips may have separate costs, but the community is open to all.",
  },
  {
    q: "Who can become a member?",
    a: "Any girl studying at Astana IT University who wants to connect, grow and explore tech, business, creativity or leadership.",
  },
  {
    q: "Do I need a tech background?",
    a: "Not at all. Devine is for everyone, whether you love coding, design, media, business or simply meeting new people.",
  },
  {
    q: "How can my company collaborate?",
    a: "We love partnerships! Message us on Instagram or email to discuss business talks, workshops, and joint events.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">FAQ</SectionTitle>

      <div className="mt-12 flex flex-col gap-4">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <Reveal key={f.q} delay={i * 0.05}>
              <div className="overflow-hidden rounded-3xl bg-card sticker-shadow">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-ink md:text-lg">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-lg font-bold text-ink"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-base font-medium leading-relaxed text-ink/80">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
