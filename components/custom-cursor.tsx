"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [variant, setVariant] = useState<"default" | "hover" | "text">("default")
  const [hidden, setHidden] = useState(true)

  const springConfig = { damping: 25, stiffness: 350, mass: 0.35 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setHidden(false)

      const target = e.target as HTMLElement
      if (target.closest("a, button, [role='button'], [data-cursor='hover']")) {
        setVariant("hover")
      } else if (target.closest("input, textarea, [data-cursor='text']")) {
        setVariant("text")
      } else {
        setVariant("default")
      }
    }

    const leave = () => setHidden(true)

    window.addEventListener("mousemove", move)
    document.addEventListener("mouseleave", leave)
    return () => {
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseleave", leave)
    }
  }, [cursorX, cursorY])

  const sizes = {
    default: { w: 24, h: 24 },
    hover: { w: 52, h: 52 },
    text: { w: 4, h: 24 },
  }
  const size = sizes[variant]

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden -translate-x-1/2 -translate-y-1/2 md:block"
        style={{ x, y }}
        animate={{ opacity: hidden ? 0 : 1 }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full border-2 border-blue mix-blend-difference"
          animate={{
            width: size.w,
            height: size.h,
            backgroundColor: variant === "hover" ? "rgba(193,255,30,0.2)" : "rgba(0,0,0,0)",
          }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
        />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden -translate-x-1/2 -translate-y-1/2 md:block"
        style={{ x: cursorX, y: cursorY }}
        animate={{ opacity: hidden ? 0 : 1 }}
      >
        <div className="size-1.5 rounded-full bg-blue mix-blend-difference" />
      </motion.div>
    </>
  )
}
