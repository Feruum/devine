"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const posts = [
  {
    img: "/photo-10.jpg",
    tag: "Community",
    title: "Inside our Welcome Party: first memories of Devine",
    date: "Recent",
  },
  {
    img: "/photo-1.jpg",
    tag: "Business",
    title: "Lessons from our Business Talk with Didar Syrgabayeva",
    date: "Recent",
  },
  {
    img: "/photo-6.jpg",
    tag: "Tech",
    title: "Girls in Tech & our 2-day IT Bootcamp recap",
    date: "Recent",
  },
]

function BlogCard({ p, i }: { p: (typeof posts)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <Reveal delay={i * 0.08}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card sticker-shadow transition-shadow duration-300 hover:shadow-xl">
        <div ref={ref} className="relative aspect-[16/10] overflow-hidden">
          <motion.div style={{ y }} className="absolute inset-0 -top-[6%] h-[112%]">
            <Image
              src={p.img}
              alt={p.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>
          <span className="absolute left-4 top-4 rounded-full bg-blue px-3 py-1 text-xs font-semibold text-white">
            {p.tag}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm text-muted-foreground">{p.date}</p>
          <h3 className="mt-2 flex-1 font-heading text-lg font-bold leading-snug text-ink text-pretty">
            {p.title}
          </h3>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
            Read more
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </article>
    </Reveal>
  )
}

export function Blog() {
  return (
    <section id="blog" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle>Stories & inspiration</SectionTitle>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <BlogCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
