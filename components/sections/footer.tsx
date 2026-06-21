import Image from "next/image"
import { WaveDivider } from "@/components/wave-divider"

const columns = [
  {
    title: "Community",
    links: [
      { label: "About", href: "#about" },
      { label: "Our team", href: "#top" },
      { label: "Activities", href: "#cases" },
      { label: "Mentorship", href: "#partnership" },
      { label: "Blog", href: "#blog" },
    ],
  },
  {
    title: "For girls",
    links: [
      { label: "How to join", href: "#join" },
      { label: "Events", href: "#cases" },
      { label: "Tech Bootcamp", href: "#partnership" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "Collaboration", href: "#partnership" },
      { label: "Business talks", href: "#partnership" },
      { label: "Astana Hub", href: "#partners" },
      { label: "Contact", href: "#footer" },
    ],
  },
]

const socials = [
  { label: "Instagram", href: "https://instagram.com/devine.aitu" },
  { label: "Telegram", href: "https://t.me/devine_aitu" },
  { label: "LinkedIn", href: "https://linkedin.com/company/devine-aitu" },
]

export function Footer() {
  return (
    <footer id="footer" className="bg-ink text-background">
      <WaveDivider fill="var(--ink)" flip />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Image
              src="/devine-white.png"
              alt="Devine"
              width={160}
              height={113}
              className="h-12 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/70">
              A women-led student community at Astana IT University, helping girls connect, grow and explore opportunities in tech, business, creativity and leadership.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-lime">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-8 text-sm text-background/60 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Devine &mdash; AITU Women Club. All rights reserved.</p>
          <div className="flex gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-background"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
