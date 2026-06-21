"use client"

import { Marquee } from "@/components/marquee"
import { SectionTitle } from "@/components/section-title"

const partners = [
  "Astana IT University",
  "Astana Hub",
  "Girls in Tech",
  "Student Clubs",
  "Tech Mentors",
  "Local Startups",
  "Creative Studios",
  "Guest Speakers",
]

export function Partners() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionTitle className="text-center">We collaborate with</SectionTitle>
      </div>
      <div className="mt-10">
        <Marquee
          items={partners}
          className="font-heading text-2xl font-extrabold uppercase text-blue md:text-4xl"
        />
      </div>
    </section>
  )
}
