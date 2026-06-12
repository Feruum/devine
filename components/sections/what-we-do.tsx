"use client"

import { StickyReveal, StickyItem } from "@/components/sticky-reveal"
import { SectionTitle } from "@/components/section-title"

const small = [
  {
    icon: "💎",
    title: "Скаутинг команд среди недостаточно представленных групп",
    text: "Поможем сформировать разнообразные по составу команды. Мы специализируемся в рекрутинге женщин-основательниц, сообществ из миноритарных этнических групп и разнообразных возрастных категорий.",
  },
  {
    icon: "🎤",
    title: "Организация стартап-мероприятий",
    text: "Организуем и проведём мероприятие или найдём спикера для существующей программы. В нашем сообществе более 150 экспертов в разных сферах технологий.",
  },
  {
    icon: "🎓",
    title: "Преподавание и модераторство по стартап-тематикам",
    text: "Сопровождаем команды во время прохождения инкубатора и акселератора. Налаживаем коммуникацию и помогаем прийти к цели. Выступаем в качестве спикера и ментора.",
  },
  {
    icon: "🌱",
    title: "Обучение внутренних команд",
    text: "Проведём менторинг и воркшопы для команды партнёра. Учим работать со стартапами и выстраивать процессы. Растим новые кадры в сфере стартап-скаутинга и организации профильных программ.",
  },
]

export function WhatWeDo() {
  // total animated blocks: heading (handled separately) + big card + 4 small
  const total = 5

  return (
    <section>
      <StickyReveal trackHeight="320vh" align="start" className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <div className="text-center">
          <SectionTitle>Что мы умеем?</SectionTitle>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Big lime feature card */}
          <StickyItem
            index={0}
            total={total}
            direction="up"
            className="md:col-span-2"
          >
            <article className="grid grid-cols-1 overflow-hidden rounded-[2rem] bg-lime sm:grid-cols-2">
              <div className="flex items-center justify-center bg-blue/10 p-10 text-6xl">
                ✍️
              </div>
              <div className="p-8">
                <h3 className="font-heading text-xl font-extrabold uppercase leading-tight text-ink">
                  Построение и ведение программ для стартап-команд
                </h3>
                <p className="mt-4 text-base font-medium leading-relaxed text-ink/80">
                  Напишем и проведём программу для инкубатора или акселератора.
                  Взращиваем стартап-команды от стадии идеи до стадии А.
                </p>
              </div>
            </article>
          </StickyItem>

          {small.map((c, i) => (
            <StickyItem
              key={c.title}
              index={i + 1}
              total={total}
              direction="up"
            >
              <article className="h-full rounded-[2rem] bg-card p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-2xl">
                  {c.icon}
                </div>
                <h3 className="mt-5 font-heading text-lg font-extrabold uppercase leading-tight text-blue">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink/80">
                  {c.text}
                </p>
              </article>
            </StickyItem>
          ))}
        </div>
      </StickyReveal>
    </section>
  )
}
