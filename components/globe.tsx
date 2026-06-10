"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { geoOrthographic, geoPath } from "d3-geo"
import { feature } from "topojson-client"

type City = { name: string; coords: [number, number] } // [lon, lat]

const CITIES: City[] = [
  { name: "Лондон", coords: [-0.13, 51.51] },
  { name: "Берлин", coords: [13.4, 52.52] },
  { name: "Санкт-Петербург", coords: [30.34, 59.93] },
  { name: "Лиссабон", coords: [-9.14, 38.72] },
  { name: "Москва", coords: [37.62, 55.75] },
  { name: "Белград", coords: [20.46, 44.79] },
  { name: "Вена", coords: [16.37, 48.21] },
  { name: "Сан-Франциско", coords: [-122.42, 37.77] },
  { name: "Ереван", coords: [44.51, 40.18] },
  { name: "Тбилиси", coords: [44.79, 41.72] },
  { name: "Варшава", coords: [21.01, 52.23] },
  { name: "Париж", coords: [2.35, 48.86] },
  { name: "Буэнос-Айрес", coords: [-58.38, -34.6] },
]

export function Globe() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useInView(wrapRef, { once: true, margin: "-80px" })
  const [land, setLand] = useState<GeoJSON.FeatureCollection | null>(null)
  const [labels, setLabels] = useState<
    { name: string; x: number; y: number; visible: boolean }[]
  >([])

  // Load world land data once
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
    return () => {
      active = false
    }
  }, [])

  // Draw + animate the rotating globe
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !land || !inView) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let rotation = 0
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
    const onResize = () => {
      rect = setup()
    }
    window.addEventListener("resize", onResize)

    const render = () => {
      const w = rect.width
      const h = rect.height
      const size = Math.min(w, h)
      const radius = size / 2 - 4

      const projection = geoOrthographic()
        .scale(radius)
        .translate([w / 2, h / 2])
        .rotate([rotation, -18, 0])
        .clipAngle(90)

      const path = geoPath(projection, ctx)

      ctx.clearRect(0, 0, w, h)

      // Sphere fill (deep blue planet)
      ctx.beginPath()
      path({ type: "Sphere" } as GeoJSON.GeoJsonObject)
      ctx.fillStyle = "#3b1aff"
      ctx.fill()

      // Graticule-like halo ring
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(193,255,30,0.35)"
      ctx.lineWidth = 1.5
      ctx.stroke()

      // Land masses (lighter blue)
      ctx.beginPath()
      path(land)
      ctx.fillStyle = "rgba(255,255,255,0.16)"
      ctx.fill()
      ctx.strokeStyle = "rgba(255,255,255,0.22)"
      ctx.lineWidth = 0.4
      ctx.stroke()

      // City markers — only those on the visible hemisphere
      const center: [number, number] = [-rotation, 18]
      const nextLabels: { name: string; x: number; y: number; visible: boolean }[] = []
      for (const city of CITIES) {
        const projected = projection(city.coords)
        const visible =
          !!projected && geoDistance(city.coords, center) < Math.PI / 2 - 0.05
        if (projected && visible) {
          const [x, y] = projected
          // marker dot
          ctx.beginPath()
          ctx.arc(x, y, 4, 0, Math.PI * 2)
          ctx.fillStyle = "#ff2fa0"
          ctx.fill()
          ctx.beginPath()
          ctx.arc(x, y, 7, 0, Math.PI * 2)
          ctx.strokeStyle = "rgba(255,47,160,0.35)"
          ctx.lineWidth = 2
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

      if (!prefersReduced) {
        rotation += 0.18
      }
      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [land, inView])

  return (
    <motion.div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      initial={{ opacity: 0, scale: 0.7, y: 40 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
      {/* City labels overlaid in DOM so the text stays crisp */}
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
        Вращающаяся планета с городами, где есть участницы сообщества
      </span>
    </motion.div>
  )
}

// Great-circle angular distance between two [lon,lat] points (radians)
function geoDistance(a: [number, number], b: [number, number]) {
  const toRad = Math.PI / 180
  const lon1 = a[0] * toRad
  const lat1 = a[1] * toRad
  const lon2 = b[0] * toRad
  const lat2 = b[1] * toRad
  const dLon = lon2 - lon1
  const c =
    Math.sin(lat1) * Math.sin(lat2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.cos(dLon)
  return Math.acos(Math.min(1, Math.max(-1, c)))
}
