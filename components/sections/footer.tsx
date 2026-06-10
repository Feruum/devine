import { WaveDivider } from "@/components/wave-divider"

const columns = [
  {
    title: "Сообщество",
    links: ["О нас", "Команда", "Мероприятия", "Менторство", "Блог"],
  },
  {
    title: "Участникам",
    links: ["Как вступить", "Вакансии", "Стипендии", "FAQ"],
  },
  {
    title: "Партнёрам",
    links: ["Сотрудничество", "Спонсорство", "Медиакит", "Контакты"],
  },
]

export function Footer() {
  return (
    <footer className="bg-ink text-background">
      <WaveDivider fill="var(--ink)" flip />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <span className="font-heading text-xl font-extrabold">
              Ladies<span className="text-lime">Who</span>Tech
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/70">
              Русскоязычное комьюнити для девушек, которые работают и развиваются в мире технологий.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-lime">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-background/70 transition-colors hover:text-background">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-8 text-sm text-background/60 md:flex-row">
          <p>© {new Date().getFullYear()} Ladies Who Tech. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-background">
              Telegram
            </a>
            <a href="#" className="transition-colors hover:text-background">
              Instagram
            </a>
            <a href="#" className="transition-colors hover:text-background">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
