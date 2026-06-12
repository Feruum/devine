"use client"

import { StickyReveal, StickyItem } from "@/components/sticky-reveal"
import { Reveal } from "@/components/reveal"

const phoneFeatures = [
  "Внешние открытые встречи с экспертами",
  "Поддержка мероприятий наших участниц",
  "Воркшопы по разным тематикам",
  "Менторские выходные",
]

const logos = [
  "Huawei",
  "Leta Capital",
  "amazon",
  "Digital Horizon",
  "Selectel",
  "Revolut",
  "Female Founders",
  "Acronis",
  "femtech lab.",
  "fitmost",
]

export function Activities() {
  // title + phone + 4 features
  const total = 1 + 1 + phoneFeatures.length

  return (
    <section className="bg-background">
      <StickyReveal trackHeight="300vh" align="center" className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <StickyItem index={0} total={total} direction="up" className="text-center">
          <h2 className="font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-blue text-balance md:text-5xl">
            Активности внутри
            <br />
            нашего сообщества
          </h2>
        </StickyItem>

        <div className="relative mt-10 flex flex-col items-center">
          {/* glow */}
          <div className="absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/40 blur-3xl" />

          <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            {/* Left feature pills */}
            <div className="flex flex-col gap-3 md:items-end">
              {phoneFeatures.slice(0, 2).map((f, i) => (
                <StickyItem key={f} index={i + 2} total={total} direction="right">
                  <div className="rounded-2xl bg-card px-5 py-3 text-sm font-bold text-ink shadow-sm">
                    <span className="text-blue">✦ </span>
                    {f}
                  </div>
                </StickyItem>
              ))}
            </div>

            {/* Phone */}
            <StickyItem index={1} total={total} direction="up">
              <div className="relative mx-auto flex h-[380px] w-[200px] flex-col items-center rounded-[2.5rem] border-[6px] border-ink bg-blue p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-foreground font-heading text-sm font-extrabold text-blue">
                  LWT
                </div>
                <div className="mt-5 flex w-full flex-col gap-2.5">
                  {phoneFeatures.map((f) => (
                    <div
                      key={f}
                      className="rounded-xl bg-primary-foreground/95 px-3 py-2 text-[11px] font-semibold leading-snug text-ink"
                    >
                      <span className="text-blue">✦ </span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </StickyItem>

            {/* Right feature pills */}
            <div className="flex flex-col gap-3 md:items-start">
              {phoneFeatures.slice(2).map((f, i) => (
                <StickyItem key={f} index={i + 4} total={total} direction="left">
                  <div className="rounded-2xl bg-card px-5 py-3 text-sm font-bold text-ink shadow-sm">
                    <span className="text-blue">✦ </span>
                    {f}
                  </div>
                </StickyItem>
              ))}
            </div>
          </div>
        </div>
      </StickyReveal>

      {/* Logos — appear after the pinned phone scene */}
      <div className="mx-auto max-w-5xl px-4 pb-24 md:px-8">
        <Reveal>
          <p className="text-center text-base font-bold text-blue">
            Некоторые из компаний, в которых работают
            <br />
            или которые основали наши участницы
          </p>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {logos.map((l, i) => (
            <Reveal key={l} direction="scale" delay={i * 0.05}>
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-card px-3 text-center text-xs font-semibold text-ink/70">
                {l}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
