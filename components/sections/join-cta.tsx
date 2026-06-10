"use client"

import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function JoinCta() {
  return (
    <section id="join" className="bg-background px-5 py-20 md:py-28">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-blue px-6 py-16 text-center md:py-24">
          <span className="pointer-events-none absolute -left-6 top-10 size-24 rounded-full bg-lime animate-float" />
          <span
            className="pointer-events-none absolute right-8 top-16 size-12 rounded-full bg-pink animate-float"
            style={{ animationDelay: "1.2s" }}
          />
          <span
            className="pointer-events-none absolute bottom-10 left-1/4 size-16 rounded-3xl bg-lime/70 animate-float"
            style={{ animationDelay: "0.6s" }}
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary-foreground text-balance md:text-5xl">
              Готовы стать частью комьюнити?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/85 md:text-lg">
              Присоединяйтесь к тысячам девушек, которые уже растут в технологиях вместе с нами. Это бесплатно.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-heading text-base font-bold text-ink transition-transform hover:scale-105"
            >
              Вступить в сообщество
              <ArrowRight className="size-5" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
