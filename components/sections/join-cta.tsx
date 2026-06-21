"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { MagneticButton } from "@/components/magnetic-button"
import { useToast } from "@/components/toast"

const interests = ["Tech", "Business", "Design", "Media / SMM", "Leadership", "Just curious"]

export function JoinCta() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [interest, setInterest] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const toast = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) {
      toast("Please fill in your name and email", "error")
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setDone(true)
    toast("Welcome to Devine! We'll be in touch soon.")
    setName("")
    setEmail("")
    setInterest("")
    setTimeout(() => setDone(false), 3500)
  }

  return (
    <section id="join" className="bg-background px-5 py-20 md:py-28">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-blue px-6 py-16 sticker-shadow-lg md:py-20">
          {/* Floating shapes */}
          <span className="pointer-events-none absolute -left-6 top-10 size-24 rounded-full bg-lime animate-float sticker-shadow" />
          <span
            className="pointer-events-none absolute right-8 top-16 size-12 rounded-full bg-pink animate-float"
            style={{ animationDelay: "1.2s" }}
          />
          <span
            className="pointer-events-none absolute bottom-10 left-1/4 size-16 rounded-3xl bg-lime/70 animate-float"
            style={{ animationDelay: "0.6s" }}
          />

          {/* Mesh gradient background */}
          <div className="pointer-events-none absolute inset-0 mesh-bg opacity-50" />

          <div className="relative mx-auto grid max-w-4xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary-foreground text-balance md:text-4xl">
                Ready to become part of Devine?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-primary-foreground/85 md:text-lg">
                Join AITU girls who are connecting, growing and becoming more confident together. It is free and open to all.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["300+ girls", "15+ events", "Free to join"].map((tag) => (
                  <span key={tag} className="rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-semibold text-primary-foreground/90">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 sticker-shadow md:p-7">
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="join-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink/60">
                    Your name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aruzhan"
                    className="w-full rounded-2xl border-2 border-ink/10 bg-background px-4 py-3 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-blue"
                  />
                </div>
                <div>
                  <label htmlFor="join-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink/60">
                    Email
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aruzhan@aitu.edu.kz"
                    className="w-full rounded-2xl border-2 border-ink/10 bg-background px-4 py-3 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-blue"
                  />
                </div>
                <div>
                  <label htmlFor="join-interest" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink/60">
                    I&apos;m interested in
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((it) => (
                      <button
                        key={it}
                        type="button"
                        onClick={() => setInterest(it)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          interest === it
                            ? "bg-blue text-primary-foreground"
                            : "bg-ink/5 text-ink/70 hover:bg-ink/10"
                        }`}
                      >
                        {it}
                      </button>
                    ))}
                  </div>
                </div>

                <MagneticButton
                  as="button"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-8 py-4 font-heading text-base font-bold text-ink"
                >
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                        <Loader2 className="size-5 animate-spin" />
                        Sending...
                      </motion.span>
                    ) : done ? (
                      <motion.span key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                        <Check className="size-5" />
                        Welcome!
                      </motion.span>
                    ) : (
                      <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                        Join the community
                        <ArrowRight className="size-5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
