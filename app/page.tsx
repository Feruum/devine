import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { BrandMarquee } from "@/components/sections/brand-marquee"
import { Roles } from "@/components/sections/roles"
import { Activities } from "@/components/sections/activities"
import { WhatWeDo } from "@/components/sections/what-we-do"
import { Partnership } from "@/components/sections/partnership"
import { PhotoCollage } from "@/components/sections/photo-collage"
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
      <Roles />
      <Activities />
      <WhatWeDo />
      <Partnership />
      <PhotoCollage />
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
