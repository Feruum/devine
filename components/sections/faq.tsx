"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Reveal } from "@/components/reveal"

const faqs = [
  {
    q: "Как вступить в сообщество?",
    a: "Оставьте заявку через форму на сайте. Мы рассмотрим её и пришлём приглашение в закрытый чат.",
  },
  {
    q: "Это бесплатно?",
    a: "Базовое участие в сообществе бесплатное. Отдельные программы и интенсивы могут быть платными.",
  },
  {
    q: "Кто может стать участницей?",
    a: "Любая девушка, которая работает или хочет развиваться в сфере технологий — от студенток до CEO.",
  },
  {
    q: "Проводите ли вы офлайн-встречи?",
    a: "Да, в 30+ городах проходят регулярные офлайн-встречи, воркшопы и нетворкинг-вечера.",
  },
  {
    q: "Как стать партнёром?",
    a: "Напишите нам на hello@ladieswho.tech — расскажем о форматах сотрудничества и партнёрства.",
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
              <div className="overflow-hidden rounded-3xl bg-card">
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
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue text-lg font-bold text-primary-foreground"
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
