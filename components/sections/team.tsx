"use client"

import Image from "next/image"
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const members = [
  { name: "Ирина Яшина", role: "Основательница", img: "/team-1.png" },
  { name: "Мария Попова", role: "Программный директор", img: "/team-2.png" },
  { name: "Ольга Соколова", role: "Комьюнити-менеджер", img: "/team-3.png" },
]

export function Team() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Команда</SectionTitle>

      <RevealStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <RevealItem key={m.name} className="overflow-hidden rounded-[2rem] bg-card">
            <div className="relative aspect-square w-full">
              <Image
                src={m.img || "/placeholder.svg"}
                alt={m.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="font-heading text-xl font-extrabold text-blue">
                {m.name}
              </div>
              <div className="mt-1 text-base font-medium text-ink/70">{m.role}</div>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
