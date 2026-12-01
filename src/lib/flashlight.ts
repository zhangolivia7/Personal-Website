import '../styles/flashlight.css'

const CLICKABLE =
  'a[href], button:not([disabled]), [role="button"]:not([aria-disabled="true"]), summary, label[for], .flyer, .see-all, .featured-hit, .catalog-card, .case-study__back, .case-study__next, .project-back, [data-flashlight]'

function isClickable(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  const hit = target.closest(CLICKABLE)
  if (!hit) return false
  if (hit.classList.contains('is-inert')) return false
  if (hit.getAttribute('aria-disabled') === 'true') return false
  return true
}

/** Soft flashlight cursor that blooms over clickable targets. */
export function initFlashlight(): () => void {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return () => {}
  if (document.querySelector('.flashlight')) return () => {}

  const root = document.createElement('div')
  root.className = 'flashlight is-away'
  root.setAttribute('aria-hidden', 'true')
  root.innerHTML = '<div class="flashlight__beam"></div>'
  document.body.appendChild(root)
  document.documentElement.classList.add('has-flashlight')

  // Keep the work-page “View project” label locked to the same paint as the beam.
  const label = document.getElementById('view-cursor')

  let x = -120
  let y = -120
  let raf = 0

  const paint = () => {
    raf = 0
    const pos = `translate3d(${x}px, ${y}px, 0)`
    root.style.transform = pos
    if (label) {
      label.style.setProperty('--cursor-x', `${x}px`)
      label.style.setProperty('--cursor-y', `${y}px`)
      // Drive position via the same transform string path (no lagged CSS vars alone).
      label.style.translate = `${x}px ${y}px`
    }
  }

  const onMove = (e: PointerEvent) => {
    x = e.clientX
    y = e.clientY
    root.classList.remove('is-away')
    root.classList.toggle('is-hot', isClickable(e.target))
    root.classList.toggle(
      'is-xl',
      Boolean(document.querySelector('.work.is-highlighting')),
    )
    if (!raf) raf = requestAnimationFrame(paint)
  }

  const onLeave = () => {
    root.classList.add('is-away')
    root.classList.remove('is-hot', 'is-xl')
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('mouseleave', onLeave)

  return () => {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('mouseleave', onLeave)
    if (raf) cancelAnimationFrame(raf)
    root.remove()
    document.documentElement.classList.remove('has-flashlight')
  }
}
