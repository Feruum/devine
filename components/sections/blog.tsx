"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const posts = [
  {
    img: "/blog-1.png",
    tag: "Карьера",
    title: "Как сделать первый шаг в IT без технического бэкграунда",
    date: "12 марта 2025",
  },
  {
    img: "/blog-2.png",
    tag: "Менторство",
    title: "Зачем нужен ментор и как найти своего",
    date: "28 февраля 2025",
  },
  {
    img: "/blog-3.png",
    tag: "Баланс",
    title: "Work-life balance в технологиях: мифы и реальность",
    date: "5 февраля 2025",
  },
]

export function Blog() {
  return (
    <section id="blog" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle>Читайте и вдохновляйтесь</SectionTitle>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.img || "/placeholder.svg"}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-blue px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-muted-foreground">{p.date}</p>
                  <h3 className="mt-2 flex-1 font-heading text-lg font-bold leading-snug text-ink text-pretty">
                    {p.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                    Читать
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
