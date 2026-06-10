"use client"

import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const cases = [
  {
    img: "/case-1.png",
    title: "Организация конференции по женскому лидерству",
    text: "Собрали 500+ участниц, 30 спикеров и 12 партнёров за один день.",
  },
  {
    img: "/case-2.png",
    title: "Менторская программа для стартап-команд",
    text: "20 команд прошли трёхмесячный трек и привлекли первые инвестиции.",
  },
]

export function Cases() {
  return (
    <section id="cases" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Кейсы</SectionTitle>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
        {cases.map((c, i) => (
          <Reveal key={c.title} direction={i === 0 ? "right" : "left"}>
            <article className="overflow-hidden rounded-[2rem] bg-card">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={c.img || "/placeholder.svg"}
                  alt={c.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-xl font-extrabold uppercase text-blue">
                  {c.title}
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
                  {c.text}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
