"use client"

import { useState } from "react"

const links = [
  { label: "О Нас", href: "#about" },
  { label: "Сотрудничество", href: "#partnership" },
  { label: "Кейсы", href: "#cases" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Блог", href: "#blog" },
  { label: "Контакты", href: "#footer" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full bg-lavender px-5 py-3 md:px-8 md:py-4">
        <a
          href="#top"
          className="font-heading text-base font-extrabold tracking-tight text-blue md:text-xl"
        >
          LADIES WHO TECH
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm font-semibold text-ink/80 transition-colors hover:text-blue"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button className="rounded-full bg-blue px-4 py-2 text-xs font-bold text-primary-foreground transition-transform hover:scale-105">
            EN/RU
          </button>
          <button
            aria-label="Меню"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full bg-blue lg:hidden"
          >
            <span className="h-0.5 w-4 bg-primary-foreground" />
            <span className="h-0.5 w-4 bg-primary-foreground" />
            <span className="h-0.5 w-4 bg-primary-foreground" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl bg-lavender p-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold text-ink/80 transition-colors hover:bg-blue hover:text-primary-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
