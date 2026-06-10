"use client"

import { Marquee } from "@/components/marquee"
import { SectionTitle } from "@/components/section-title"

const partners = [
  "TechHub",
  "DataLab",
  "CloudNova",
  "ByteWorks",
  "PixelForge",
  "QuantumIO",
  "NextStack",
  "DevStudio",
]

export function Partners() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionTitle className="text-center">С нами уже сотрудничают</SectionTitle>
      </div>
      <div className="mt-10">
        <Marquee
          items={partners}
          className="font-heading text-2xl font-extrabold uppercase text-blue md:text-4xl"
        />
      </div>
    </section>
  )
}
