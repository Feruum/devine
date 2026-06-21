"use client"

import { motion } from "framer-motion"
import Image from "next/image"

type Photo = {
  src: string
  alt: string
  className: string
  rotate: string
  delay: number
}

const photos: Photo[] = [
  {
    src: "/photo-1.jpg",
    alt: "Devine community event",
    className: "h-40 w-56 md:h-52 md:w-72",
    rotate: "-6deg",
    delay: 0,
  },
  {
    src: "/photo-2.jpg",
    alt: "Devine workshop",
    className: "h-48 w-36 md:h-60 md:w-44",
    rotate: "4deg",
    delay: 0.1,
  },
  {
    src: "/photo-6.jpg",
    alt: "Devine networking dinner",
    className: "h-36 w-52 md:h-44 md:w-64",
    rotate: "-3deg",
    delay: 0.2,
  },
  {
    src: "/photo-7.jpg",
    alt: "Devine meetup",
    className: "h-44 w-44 md:h-56 md:w-56",
    rotate: "8deg",
    delay: 0.15,
  },
  {
    src: "/photo-4.jpg",
    alt: "Devine team",
    className: "h-40 w-52 md:h-48 md:w-64",
    rotate: "-5deg",
    delay: 0.25,
  },
  {
    src: "/photo-10.jpg",
    alt: "Devine conference",
    className: "h-36 w-48 md:h-44 md:w-56",
    rotate: "5deg",
    delay: 0.3,
  },
]

export function PhotoCollage() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-40">
      {/* Hand-drawn wavy lime line — animated draw left-to-right */}
      <svg
        className="pointer-events-none absolute left-0 top-1/2 w-full -translate-y-1/2"
        viewBox="0 0 1400 200"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          d="M0 100 Q 150 30, 300 100 T 600 80 T 900 110 T 1200 70 T 1400 90"
          stroke="#D6FF3F"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            pathLength: { duration: 2, ease: "easeInOut" },
          }}
        />
      </svg>

      {/* Photo collage */}
      <div className="relative flex flex-wrap items-center justify-center gap-4 md:gap-6">
        {photos.map((p, i) => (
          <motion.div
            key={p.src + i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.6,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ rotate: p.rotate }}
            className={`relative overflow-hidden rounded-2xl sticker-shadow-lg ${p.className}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Decorative sticker */}
      <motion.div
        className="absolute right-8 top-12 z-20 hidden md:block"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-lime sticker-shadow" style={{ rotate: "12deg" }}>
          <span className="text-xl">📸</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute left-8 bottom-16 z-20 hidden md:block"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-pink sticker-shadow" style={{ rotate: "-12deg" }}>
          <span className="text-xl">💫</span>
        </div>
      </motion.div>
    </section>
  )
}
