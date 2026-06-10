"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-blue text-balance md:text-5xl",
        className,
      )}
    >
      {children}
    </motion.h2>
  )
}
