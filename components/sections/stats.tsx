"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { WaveDivider } from "@/components/wave-divider"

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

// Positions are relative to the globe box (percentages within the circle area)
const cities = [
  { name: "Лондон", x: "30%", y: "30%" },
  { name: "Берлин", x: "20%", y: "52%" },
  { name: "Санкт-Петербург", x: "42%", y: "18%" },
  { name: "Лиссабон", x: "34%", y: "44%" },
  { name: "Москва", x: "46%", y: "62%" },
  { name: "Белград", x: "55%", y: "46%" },
  { name: "Вена", x: "60%", y: "60%" },
  { name: "Сан-Франциско", x: "64%", y: "26%" },
  { name: "Ереван", x: "72%", y: "40%" },
  { name: "Тбилиси", x: "78%", y: "52%" },
  { name: "Варшава", x: "36%", y: "72%" },
  { name: "Париж", x: "50%", y: "76%" },
  { name: "Буэнос-Айрес", x: "62%", y: "78%" },
]

function GlobeSphere() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* The sphere — scales/fades in on scroll */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full"
          aria-hidden
        >
          <defs>
            <radialGradient id="sphereShade" cx="38%" cy="34%" r="72%">
              <stop offset="0%" stopColor="#5a3bff" />
              <stop offset="55%" stopColor="#3b1aff" />
              <stop offset="100%" stopColor="#2a0fcc" />
            </radialGradient>
            <clipPath id="sphereClip">
              <circle cx="100" cy="100" r="96" />
            </clipPath>
          </defs>

          {/* Planet body */}
          <circle cx="100" cy="100" r="96" fill="url(#sphereShade)" />

          {/* Grid (meridians + parallels) clipped to the sphere */}
          <g
            clipPath="url(#sphereClip)"
            stroke="rgba(193,255,30,0.30)"
            strokeWidth="0.6"
            fill="none"
          >
            {/* Parallels */}
            {[28, 52, 76, 100, 124, 148, 172].map((cy) => {
              const dy = cy - 100
              const rx = Math.sqrt(Math.max(0, 96 * 96 - dy * dy))
              return <ellipse key={`p${cy}`} cx="100" cy={cy} rx={rx} ry={6} />
            })}
            {/* Meridians */}
            {[16, 36, 56, 76, 96].map((rx) => (
              <ellipse key={`m${rx}`} cx="100" cy="100" rx={rx} ry="96" />
            ))}
            <line x1="100" y1="4" x2="100" y2="196" />
          </g>

          {/* Glow ring */}
          <circle
            cx="100"
            cy="100"
            r="96"
            fill="none"
            stroke="rgba(193,255,30,0.45)"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>

      {/* City markers + labels — appear one by one on scroll */}
      <div className="absolute inset-0">
        {cities.map((c, i) => (
          <motion.div
            key={c.name}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1"
            style={{ left: c.x, top: c.y }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 0.45,
              delay: 0.6 + i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" />
            </span>
            <span className="whitespace-nowrap text-sm font-semibold text-primary-foreground md:text-base">
              {c.name}
            </span>
          </motion.div>
        ))}
      </div>

      <span className="sr-only">
        Шар с городами, где есть участницы сообщества
      </span>
    </div>
  )
}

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

        <div className="mt-12">
          <GlobeSphere />
        </div>
      </section>
      <WaveDivider fill="var(--background)" />
    </div>
  )
}
