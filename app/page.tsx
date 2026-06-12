import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { BrandMarquee } from "@/components/sections/brand-marquee"
import { Stats } from "@/components/sections/stats"
import { Goal } from "@/components/sections/goal"
import { Roles } from "@/components/sections/roles"
import { Activities } from "@/components/sections/activities"
import { Partnership } from "@/components/sections/partnership"
import { WhatWeDo } from "@/components/sections/what-we-do"
import { Events } from "@/components/sections/events"
import { Cases } from "@/components/sections/cases"
import { Partners } from "@/components/sections/partners"
import { History } from "@/components/sections/history"
import { Testimonials } from "@/components/sections/testimonials"
import { Team } from "@/components/sections/team"
import { Faq } from "@/components/sections/faq"
import { Blog } from "@/components/sections/blog"
import { JoinCta } from "@/components/sections/join-cta"
import { Footer } from "@/components/sections/footer"

export default function Page() {
  return (
    <main className="overflow-x-clip">
      <Navbar />
      <Hero />
      <BrandMarquee />
      <Stats />
      <Goal />
      <Roles />
      <Activities />
      <Partnership />
      <WhatWeDo />
      <Events />
      <Cases />
      <Partners />
      <History />
      <Testimonials />
      <Team />
      <Faq />
      <Blog />
      <JoinCta />
      <Footer />
    </main>
  )
}
