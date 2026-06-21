"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.04,
  as = "h2",
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: "h1" | "h2" | "h3" | "p"
}) {
  const words = text.split(" ")
  const Tag = as as React.ElementType

  return (
    <Tag className={cn("flex flex-wrap gap-x-[0.25em] gap-y-0", className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
