"use client"

import { motion } from "framer-motion"

export function Hero() {
  return (
    <section id="top" className="px-3 md:px-6">
      <div className="relative mx-auto mt-3 max-w-7xl overflow-hidden rounded-[2rem] bg-blue px-6 py-16 md:rounded-[3rem] md:px-10 md:py-24">
        {/* floating decorations */}
        <motion.span
          aria-hidden
          className="absolute left-[8%] top-[42%] hidden text-5xl md:block"
          animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          💬
        </motion.span>
        <motion.span
          aria-hidden
          className="absolute right-[10%] top-[44%] hidden text-5xl md:block"
          animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          🌼
        </motion.span>
        <motion.span
          aria-hidden
          className="absolute right-[14%] top-[24%] text-3xl"
          animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          ✨
        </motion.span>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.h1
            className="font-heading text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-primary-foreground text-balance sm:text-5xl md:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Комьюнити девушек{" "}
            <span className="inline-block align-middle">🏄‍♀️</span> в технологиях
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-base font-medium leading-relaxed text-primary-foreground/90 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Русскоязычное сообщество для девушек, которые работают и развиваются
            в мире технологий
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href="#footer"
              className="rounded-full border-2 border-primary-foreground px-7 py-4 text-sm font-bold uppercase text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-blue"
            >
              Хочу вступить в сообщество
            </a>
            <a
              href="#partnership"
              className="rounded-full bg-lime px-7 py-4 text-sm font-bold uppercase text-ink transition-transform hover:scale-105"
            >
              Хочу с вами сотрудничать
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
