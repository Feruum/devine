"use client"

import { Reveal, RevealStagger, RevealItem } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

const reviews = [
  {
    name: "Анна",
    role: "Frontend-разработчица",
    text: "Здесь я нашла менторку, которая помогла мне вырасти до senior за год. Невероятная поддержка!",
  },
  {
    name: "Мария",
    role: "Product менеджер",
    text: "Сообщество, где не стыдно задавать вопросы. Тёплая атмосфера и реально полезные контакты.",
  },
  {
    name: "Дарья",
    role: "Data scientist",
    text: "Благодаря воркшопам я сменила сферу и попала в команду мечты. Спасибо за смелость идти вперёд!",
  },
  {
    name: "Екатерина",
    role: "UX/UI дизайнер",
    text: "Лучшее место для нетворкинга. Каждая встреча заряжает энергией и новыми идеями.",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <SectionTitle className="text-center">Отзывы участниц</SectionTitle>

      <RevealStagger className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {reviews.map((r, i) => (
          <RevealItem
            key={r.name}
            direction={i % 2 === 0 ? "right" : "left"}
            className="rounded-[2rem] bg-card p-8"
          >
            <p className="text-lg font-medium leading-relaxed text-ink">
              “{r.text}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime font-heading text-lg font-extrabold text-ink">
                {r.name[0]}
              </div>
              <div>
                <div className="font-heading text-base font-bold text-blue">
                  {r.name}
                </div>
                <div className="text-sm font-medium text-ink/70">{r.role}</div>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
