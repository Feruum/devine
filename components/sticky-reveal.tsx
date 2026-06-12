"use client"

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from "react"
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  type MotionValue,
} from "framer-motion"

/**
 * Sticky scroll-driven reveal.
 *
 * Wrap a section in <StickyReveal>. It creates a tall scroll track with a
 * sticky viewport. Each <StickyItem index={i} total={n}> child fades / slides
 * in on its own slice of the scroll progress, so items appear one after
 * another as the user scrolls — the same effect used in the "Наша цель"
 * section.
 */

const ProgressContext = createContext<MotionValue<number> | null>(null)

export function StickyReveal({
  children,
  className,
  /** Height of the scroll track. More height = slower, more deliberate reveal. */
  trackHeight = "260vh",
  /** Vertical alignment of content within the sticky viewport. */
  align = "center",
}: {
  children: ReactNode
  className?: string
  trackHeight?: string
  align?: "center" | "start"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  return (
    <div ref={ref} className="relative" style={{ height: trackHeight }}>
      <div
        className={`sticky top-0 flex min-h-screen overflow-hidden ${
          align === "center" ? "items-center" : "items-start pt-24 md:pt-28"
        }`}
      >
        <ProgressContext.Provider value={scrollYProgress}>
          <div className={className}>{children}</div>
        </ProgressContext.Provider>
      </div>
    </div>
  )
}

type Direction = "up" | "down" | "left" | "right" | "scale"

const offsets: Record<Direction, { x: number; y: number; scale: number }> = {
  up: { x: 0, y: 70, scale: 0.94 },
  down: { x: 0, y: -70, scale: 0.94 },
  left: { x: 80, y: 0, scale: 0.96 },
  right: { x: -80, y: 0, scale: 0.96 },
  scale: { x: 0, y: 0, scale: 0.8 },
}

export function StickyItem({
  children,
  index,
  total,
  direction = "up",
  className,
  /** Portion of the track (0–1) used for the staggered reveal window. */
  spread = 0.6,
  /** Where in the track the reveals begin (0–1). */
  startAt = 0.08,
}: {
  children: ReactNode
  index: number
  total: number
  direction?: Direction
  className?: string
  spread?: number
  startAt?: number
}) {
  const progress = useContext(ProgressContext)
  const localFallback = useMotionValue(1)
  const track = progress ?? localFallback
  const from = offsets[direction]

  // Each item gets a window; windows overlap slightly for a smooth chain.
  const slice = spread / Math.max(total, 1)
  const start = startAt + index * slice
  const end = start + slice * 1.35

  const range = [start, Math.min(end, 1)]
  const opacity = useTransform(track, range, [0, 1])
  const x = useTransform(track, range, [from.x, 0])
  const y = useTransform(track, range, [from.y, 0])
  const scale = useTransform(track, range, [from.scale, 1])

  return (
    <motion.div style={{ opacity, x, y, scale }} className={className}>
      {children}
    </motion.div>
  )
}
