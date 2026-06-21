"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { geoOrthographic, geoPath, geoDistance } from "d3-geo"
import { feature } from "topojson-client"

type City = { name: string; coords: [number, number] }

const CITIES: City[] = [
  { name: "Astana", coords: [71.43, 51.13] },
  { name: "Almaty", coords: [76.85, 43.22] },
  { name: "Shymkent", coords: [69.59, 42.34] },
  { name: "Aktau", coords: [51.17, 43.66] },
  { name: "Karaganda", coords: [73.1, 49.8] },
  { name: "London", coords: [-0.13, 51.51] },
  { name: "Berlin", coords: [13.4, 52.52] },
  { name: "Paris", coords: [2.35, 48.86] },
  { name: "Dubai", coords: [55.27, 25.2] },
  { name: "Seoul", coords: [126.99, 37.57] },
  { name: "Istanbul", coords: [28.98, 41.01] },
  { name: "Warsaw", coords: [21.01, 52.23] },
  { name: "Tbilisi", coords: [44.79, 41.72] },
]

export function Globe() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useInView(wrapRef, { once: true, margin: "-80px" })
  const [land, setLand] = useState<GeoJSON.FeatureCollection | null>(null)
  const [labels, setLabels] = useState<
    { name: string; x: number; y: number; visible: boolean }[]
  >([])
  const [hovered, setHovered] = useState<string | null>(null)
  const rotationRef = useRef(0)
  const draggingRef = useRef(false)
  const lastPointerRef = useRef({ x: 0, y: 0 })
  const velocityRef = useRef(0)

  useEffect(() => {
    let active = true
    fetch("/land-110m.json")
      .then((r) => r.json())
      .then((topo) => {
        if (!active) return
        const fc = feature(topo, topo.objects.land) as unknown as GeoJSON.FeatureCollection
        setLand(fc)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !land || !inView) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      return rect
    }

    let rect = setup()
    const onResize = () => { rect = setup() }
    window.addEventListener("resize", onResize)

    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true
      lastPointerRef.current = { x: e.clientX, y: e.clientY }
      canvas.style.cursor = "grabbing"
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return
      const dx = e.clientX - lastPointerRef.current.x
      rotationRef.current += dx * 0.4
      velocityRef.current = dx * 0.4
      lastPointerRef.current = { x: e.clientX, y: e.clientY }
    }
    const onPointerUp = () => {
      draggingRef.current = false
      canvas.style.cursor = "grab"
    }

    canvas.style.cursor = "grab"
    canvas.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)

    const render = () => {
      const w = rect.width
      const h = rect.height
      const size = Math.min(w, h)
      const radius = size / 2 - 4

      const projection = geoOrthographic()
        .scale(radius)
        .translate([w / 2, h / 2])
        .rotate([rotationRef.current, -18, 0])
        .clipAngle(90)

      const path = geoPath(projection, ctx)

      ctx.clearRect(0, 0, w, h)

      // Sphere fill
      ctx.beginPath()
      path({ type: "Sphere" } as never)
      const grad = ctx.createRadialGradient(w / 2 - radius * 0.3, h / 2 - radius * 0.3, 0, w / 2, h / 2, radius)
      grad.addColorStop(0, "#5a3bff")
      grad.addColorStop(0.55, "#3b1aff")
      grad.addColorStop(1, "#2a0fcc")
      ctx.fillStyle = grad
      ctx.fill()

      // Halo ring
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(193,255,30,0.45)"
      ctx.lineWidth = 1.5
      ctx.stroke()

      // Land masses
      ctx.beginPath()
      path(land)
      ctx.fillStyle = "rgba(255,255,255,0.18)"
      ctx.fill()
      ctx.strokeStyle = "rgba(255,255,255,0.25)"
      ctx.lineWidth = 0.4
      ctx.stroke()

      // City markers
      const center: [number, number] = [-rotationRef.current, 18]
      const nextLabels: { name: string; x: number; y: number; visible: boolean }[] = []
      for (const city of CITIES) {
        const projected = projection(city.coords)
        const visible =
          !!projected && geoDistance(city.coords, center) < Math.PI / 2 - 0.05
        if (projected && visible) {
          const [x, y] = projected
          const isHovered = hovered === city.name
          // marker dot
          ctx.beginPath()
          ctx.arc(x, y, isHovered ? 6 : 4, 0, Math.PI * 2)
          ctx.fillStyle = "#ff2fa0"
          ctx.fill()
          // pulse ring
          ctx.beginPath()
          ctx.arc(x, y, isHovered ? 10 : 7, 0, Math.PI * 2)
          ctx.strokeStyle = "rgba(255,47,160,0.4)"
          ctx.lineWidth = isHovered ? 3 : 2
          ctx.stroke()
        }
        nextLabels.push({
          name: city.name,
          x: projected ? projected[0] : 0,
          y: projected ? projected[1] : 0,
          visible: !!visible && !!projected,
        })
      }
      setLabels(nextLabels)

      // Auto-rotate when not dragging
      if (!draggingRef.current && !prefersReduced) {
        if (Math.abs(velocityRef.current) > 0.01) {
          rotationRef.current += velocityRef.current
          velocityRef.current *= 0.95
        } else {
          rotationRef.current += 0.15
        }
      }
      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
      canvas.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
    }
  }, [land, inView, hovered])

  return (
    <motion.div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      initial={{ opacity: 0, scale: 0.7, y: 40 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <canvas ref={canvasRef} className="h-full w-full touch-none" aria-hidden />
      <div className="pointer-events-none absolute inset-0">
        {labels.map((l) => (
          <span
            key={l.name}
            className="absolute whitespace-nowrap text-xs font-semibold text-primary-foreground transition-opacity duration-300 md:text-sm"
            style={{
              left: l.x + 10,
              top: l.y - 8,
              opacity: l.visible ? 1 : 0,
            }}
          >
            {l.name}
          </span>
        ))}
      </div>
      <span className="sr-only">
        An interactive globe showing cities connected to the Devine community. Drag to rotate.
      </span>
    </motion.div>
  )
}
