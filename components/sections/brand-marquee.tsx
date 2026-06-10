"use client"

import { Marquee } from "@/components/marquee"

const roles = [
  "Рекрутеры",
  "Журналистки",
  "CEO компаний",
  "Венчурные партнеры",
  "Product менеджеры",
  "Маркетологи",
  "Консультанты",
  "Data scientists",
  "Менторы",
  "Юристы",
  "Product дизайнеры",
  "UX/UI-специалистки",
  "SMM-специалистки",
  "Разработчицы",
  "Инвесторы",
  "Пиарщицы",
  "CTO",
  "Основательницы",
]

export function BrandMarquee() {
  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="bg-lime py-4">
        <Marquee
          items={Array(6).fill("LADIES WHO TECH")}
          className="font-heading text-3xl font-extrabold uppercase text-ink md:text-5xl"
        />
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-4 text-center">
        <p className="font-heading text-xl font-bold text-ink md:text-2xl">
          это сообщество девушек, работающих в самых разных областях технологий
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Marquee
          items={roles.slice(0, 9)}
          className="text-lg font-semibold text-blue md:text-2xl"
        />
        <Marquee
          items={roles.slice(9)}
          reverse
          speed="slow"
          className="text-lg font-semibold text-pink md:text-2xl"
        />
      </div>
    </section>
  )
}
