"use client"

import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { WaveDivider } from "@/components/wave-divider"

const blocks = [
  {
    text: "Мы знаем, где и как работать, а ещё с кем у нас работать. И как делать рекрутинговые воронки и как делать программы за результат",
    accent: "lime",
  },
  {
    text: "Так выступать с экспертизой эффективно и бережно по ресурсам. Принести реальный социальный вклад и с первого тача",
    accent: "card",
  },
  {
    text: "Специализируемся в результате на женских технологических командах",
    accent: "pink",
  },
]

export function Partnership() {
  return (
    <div id="partnership" className="bg-blue">
      <WaveDivider fill="var(--background)" flip />
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <Reveal>
          <h2 className="font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-primary-foreground text-balance md:text-5xl">
            Мы открыты
            <br />к сотрудничеству
            <br />и партнёрству
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {blocks.map((b, i) => (
            <RevealItem
              key={i}
              className={`rounded-[2rem] p-8 text-base font-semibold leading-relaxed ${
                b.accent === "lime"
                  ? "bg-lime text-ink"
                  : b.accent === "pink"
                    ? "bg-pink text-primary-foreground"
                    : "bg-background text-ink"
              }`}
            >
              {b.text}
            </RevealItem>
          ))}
        </RevealStagger>
      </section>
      <WaveDivider fill="var(--background)" />
    </div>
  )
}
