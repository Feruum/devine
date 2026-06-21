"use client"

import { Marquee } from "@/components/marquee"

const roles = [
  "Developers",
  "Designers",
  "Founders",
  "SMM creators",
  "Product managers",
  "Marketers",
  "Mentors",
  "Public speakers",
  "Photographers",
  "Event organizers",
  "Data analysts",
  "Content writers",
  "Community leaders",
  "Business minds",
  "Innovators",
  "Volunteers",
  "Students",
  "Dreamers",
]

export function BrandMarquee() {
  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="bg-lime py-4">
        <Marquee
          items={Array(6).fill("DEVINE \u2022 AITU WOMEN CLUB \u2022")}
          className="font-heading text-3xl font-extrabold uppercase text-ink md:text-5xl"
        />
      </div>

      <div className="mx-auto mt-12 max-w-5xl px-4 text-center">
        <p className="font-heading text-xl font-bold text-ink md:text-2xl">
          a warm community of AITU girls exploring{" "}
          <span className="text-gradient animate-gradient">tech, business, creativity</span>{" "}
          and leadership
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Marquee
          items={roles.slice(0, 9)}
          className="text-lg font-semibold text-blue md:text-2xl"
        />
        <Marquee
          items={roles.slice(9)}
          reverse
          speed="slow"
          className="text-lg font-semibold text-pink md:text-2xl"
        />
      </div>
    </section>
  )
}
