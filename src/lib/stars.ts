/** Drifting starfield between space and earth/window layers.
 *  Clipping to the glass opening is handled by CSS mask on the canvas. */
export function createStarfield(
  canvas: HTMLCanvasElement,
  opts: { count?: number; speed?: number } = {},
) {
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return () => {}

  const count = opts.count ?? 120
  const speed = opts.speed ?? 0.15
  let w = 0
  let h = 0
  let raf = 0
  let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  type Star = { x: number; y: number; r: number; a: number; vx: number; tw: number }
  let stars: Star[] = []

  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = rect.width
    h = rect.height
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      a: Math.random() * 0.7 + 0.25,
      vx: -(Math.random() * speed + speed * 0.3),
      tw: Math.random() * Math.PI * 2,
    }))
  }

  const draw = (t: number) => {
    ctx.clearRect(0, 0, w, h)
    for (const s of stars) {
      if (!reduced) {
        s.x += s.vx
        if (s.x < -4) s.x = w + 4
        s.tw += 0.02
      }
      const twinkle = reduced ? 1 : 0.65 + Math.sin(t * 0.002 + s.tw) * 0.35
      ctx.beginPath()
      ctx.fillStyle = `rgba(255,255,255,${s.a * twinkle})`
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }
    raf = requestAnimationFrame(draw)
  }

  const onMotion = (e: MediaQueryListEvent) => {
    reduced = e.matches
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onMotion)

  resize()
  raf = requestAnimationFrame(draw)
  window.addEventListener('resize', resize)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    mq.removeEventListener('change', onMotion)
  }
}
