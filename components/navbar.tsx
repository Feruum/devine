"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"

const links = [
  { label: "About", href: "#about" },
  { label: "What We Do", href: "#partnership" },
  { label: "Activities", href: "#cases" },
  { label: "Voices", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#footer" },
]

const sectionIds = links.map((l) => l.href.slice(1))

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>("")
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onEsc)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onEsc)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <motion.nav
        animate={{
          paddingTop: scrolled ? 8 : 16,
          paddingBottom: scrolled ? 8 : 16,
        }}
        transition={{ duration: 0.3 }}
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full bg-lavender px-5 sticker-shadow md:px-8"
      >
        <a
          href="#top"
          className="flex items-center"
        >
          <Image
            src="/devine-final.png"
            alt="Devine"
            width={120}
            height={33}
            className="h-7 w-auto md:h-9"
            priority
          />
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`relative text-sm font-semibold transition-colors hover:text-blue ${
                  active === l.href.slice(1) ? "text-blue" : "text-ink/80"
                }`}
              >
                {l.label}
                {active === l.href.slice(1) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-blue"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <MagneticButton
            as="a"
            href="#join"
            className="hidden rounded-full bg-lime px-5 py-2.5 text-xs font-bold uppercase text-ink transition-transform hover:scale-105 sm:inline-flex"
          >
            Join
          </MagneticButton>

          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full bg-blue lg:hidden"
          >
            {open ? (
              <X className="size-4 text-primary-foreground" />
            ) : (
              <>
                <span className="h-0.5 w-4 bg-primary-foreground" />
                <span className="h-0.5 w-4 bg-primary-foreground" />
                <span className="h-0.5 w-4 bg-primary-foreground" />
              </>
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl bg-lavender p-4 sticker-shadow lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-blue hover:text-primary-foreground ${
                      active === l.href.slice(1) ? "bg-blue text-primary-foreground" : "text-ink/80"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
