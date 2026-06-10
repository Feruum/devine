"use client"

import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"
import { motion } from "framer-motion"

const features = [
  "Закрытый чат сообщества",
  "Регулярные онлайн-встречи",
  "Менторские программы",
  "Карьерные консультации",
  "Доступ к вакансиям",
  "Воркшопы и лекции",
]

export function Activities() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">
        Активности внутри
        <br />
        нашего сообщества
      </SectionTitle>

      <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <Reveal direction="right">
          <div className="relative mx-auto flex h-[440px] w-[230px] items-center justify-center rounded-[2.5rem] border-[6px] border-ink bg-blue p-4">
            <motion.div
              className="flex w-full flex-col gap-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
            >
              {["Программы наставничества", "Карьерный трек", "Нетворкинг-сессии"].map(
                (t) => (
                  <motion.div
                    key={t}
                    variants={{
                      hidden: { opacity: 0, y: 14 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="rounded-2xl bg-lime px-4 py-3 text-center text-sm font-bold text-ink"
                  >
                    {t}
                  </motion.div>
                ),
              )}
            </motion.div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f} direction="left" delay={i * 0.08}>
              <div className="rounded-2xl bg-card p-5 text-base font-semibold text-ink">
                {f}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
