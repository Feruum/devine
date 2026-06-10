"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { WaveDivider } from "@/components/wave-divider"
import { Globe } from "@/components/globe"

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

const stats = [
  { target: 1500, suffix: "+", label: "участниц" },
  { target: 25, suffix: "", label: "стран" },
  { target: 30, suffix: "+", label: "городов" },
]

export function Stats() {
  return (
    <div className="bg-blue">
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-10 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="font-heading text-6xl font-extrabold text-lime md:text-8xl">
                <Counter target={s.target} suffix={s.suffix} />
              </div>
              <div className="mt-1 font-heading text-xl font-bold text-lime md:text-2xl">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-16">
          <Globe />
        </div>
      </section>
      <WaveDivider fill="var(--background)" />
    </div>
  )
}
