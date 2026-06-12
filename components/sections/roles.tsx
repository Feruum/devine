"use client"

import { StickyReveal, StickyItem } from "@/components/sticky-reveal"

type Role = { label: string; accent?: boolean }

const roles: Role[] = [
  { label: "🌸 Основательницы", accent: true },
  { label: "CTO" },
  { label: "Пиарщицы" },
  { label: "💸 Инвесторы", accent: true },
  { label: "Разработчицы" },
  { label: "Рекрутеры" },
  { label: "Журналистки" },
  { label: "CEO компаний" },
  { label: "Венчурные партнёры" },
  { label: "Product менеджеры" },
  { label: "Маркетологи" },
  { label: "Консультанты" },
  { label: "Data scientists" },
  { label: "🚀 Менеджеры по инновациям", accent: true },
  { label: "Менторы" },
  { label: "Юристы" },
  { label: "Product дизайнеры" },
  { label: "UX/UI-специалистки" },
  { label: "SMM-специалистки" },
]

export function Roles() {
  const total = roles.length + 2 // title + chips + footer line

  return (
    <section className="bg-background">
      <StickyReveal trackHeight="300vh" align="start" className="mx-auto w-full max-w-4xl px-4 text-center md:px-8">
        <StickyItem index={0} total={total} direction="up">
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tight text-blue text-balance md:text-6xl">
            Ladies who tech
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base font-bold leading-relaxed text-ink md:text-lg">
            это сообщество девушек, работающих в самых разных областях технологий
          </p>
        </StickyItem>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {roles.map((r, i) => (
            <StickyItem
              key={r.label}
              index={i + 1}
              total={total}
              direction="scale"
              spread={0.7}
            >
              <span
                className={`inline-block rounded-full px-5 py-2.5 text-sm font-bold ${
                  r.accent ? "bg-lime text-ink" : "bg-card text-ink/80"
                }`}
              >
                {r.label}
              </span>
            </StickyItem>
          ))}
        </div>

        <StickyItem
          index={total - 1}
          total={total}
          direction="up"
          className="mt-12"
        >
          <p className="mx-auto max-w-xl text-base font-bold leading-relaxed text-ink md:text-lg">
            всех нас связывает желание развиваться в технологической среде
            долгосрочно,{" "}
            <span className="underline decoration-lime decoration-2 underline-offset-4">
              делиться опытом
            </span>{" "}
            и{" "}
            <span className="underline decoration-lime decoration-2 underline-offset-4">
              поддерживать друг друга
            </span>
          </p>
        </StickyItem>
      </StickyReveal>
    </section>
  )
}
