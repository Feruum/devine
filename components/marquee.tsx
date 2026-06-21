"use client"

import { Sparkle } from "lucide-react"
import { cn } from "@/lib/utils"

export function Marquee({
  items,
  className,
  reverse = false,
  speed = "normal",
}: {
  items: string[]
  className?: string
  reverse?: boolean
  speed?: "normal" | "slow"
}) {
  const doubled = [...items, ...items]
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center",
          speed === "slow" ? "animate-marquee-slow" : "animate-marquee",
        )}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6">{item}</span>
            <Sparkle aria-hidden className="size-4 text-lime" strokeWidth={2.5} />
          </span>
        ))}
      </div>
    </div>
  )
}
