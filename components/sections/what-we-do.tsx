"use client"

import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const items = [
  {
    title: "Построение и ведение программ среди недостаточно представленных групп",
    big: true,
  },
  { title: "Стартует команд", text: "Помощь на самых ранних этапах" },
  {
    title: "Организация стартап-мероприятий",
    text: "Митапы, хакатоны и конференции",
  },
  {
    title: "Привлечение инвесторов по стартап-тематике",
    text: "Соединяем команды и капитал",
  },
  {
    title: "Обучение внутренним командам",
    text: "Прокачиваем навыки участниц",
  },
]

export function WhatWeDo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Что мы умеем?</SectionTitle>

      <RevealStagger className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        <RevealItem className="rounded-[2rem] bg-blue p-8 text-primary-foreground md:row-span-2">
          <div className="text-4xl">⚡</div>
          <h3 className="mt-6 font-heading text-2xl font-extrabold uppercase leading-tight">
            Построение и ведение программ среди недостаточно представленных групп
          </h3>
          <p className="mt-4 text-base font-medium text-primary-foreground/85">
            Мы выстраиваем долгосрочные инициативы, которые реально меняют
            расстановку сил в индустрии.
          </p>
        </RevealItem>

        {items.slice(1).map((it) => (
          <RevealItem
            key={it.title}
            className="rounded-[2rem] bg-card p-8"
          >
            <h3 className="font-heading text-xl font-extrabold uppercase text-blue">
              {it.title}
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
              {it.text}
            </p>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
