"use client"

import Image from "next/image"
import { RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"
import { TiltCard } from "@/components/tilt-card"

const members = [
  { name: "Aruzhan", role: "Founder & Club Lead", img: "/photo-1.jpg", accent: "lime" },
  { name: "Dana", role: "Events Lead", img: "/photo-2.jpg", accent: "pink" },
  { name: "Madina", role: "Creative & SMM Lead", img: "/photo-4.jpg", accent: "blue" },
]

export function Team() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Our team</SectionTitle>

      <RevealStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <RevealItem key={m.name}>
            <TiltCard
              className="relative overflow-hidden rounded-[2rem] bg-card sticker-shadow"
              maxTilt={10}
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="font-heading text-xl font-extrabold text-background">
                      {m.name}
                    </div>
                    <div className="mt-1 text-sm font-medium text-background/80">{m.role}</div>
                  </div>
              </div>
            </TiltCard>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
