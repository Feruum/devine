"use client"

import { useRef, type ReactNode } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  as: Component = "button",
  href,
  onClick,
  ...props
}: {
  children: ReactNode
  className?: string
  strength?: number
  as?: "button" | "a"
  href?: string
  onClick?: () => void
  [key: string]: unknown
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15 })
  const springY = useSpring(y, { stiffness: 200, damping: 15 })

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - rect.left - rect.width / 2
    const relY = e.clientY - rect.top - rect.height / 2
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const sharedProps = {
    ref,
    className,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    style: { x: springX, y: springY },
    ...props,
  }

  if (Component === "a") {
    return (
      <motion.a href={href} onClick={onClick} {...sharedProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button onClick={onClick} {...sharedProps}>
      {children}
    </motion.button>
  )
}
