export function WaveDivider({
  fill = "var(--blue)",
  flip = false,
  className,
}: {
  fill?: string
  flip?: boolean
  className?: string
}) {
  return (
    <div
      className={className}
      style={{ transform: flip ? "rotate(180deg)" : undefined, lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[60px] w-full md:h-[100px]"
        aria-hidden
      >
        <path
          d="M0,40 C240,110 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
