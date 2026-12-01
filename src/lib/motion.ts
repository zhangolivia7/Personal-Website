const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initReveals(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  if (!nodes.length) return

  if (reduce) {
    nodes.forEach((el) => el.classList.add('is-in'))
    return
  }

  const reveal = (el: Element) => el.classList.add('is-in')

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        reveal(entry.target)
        io.unobserve(entry.target)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
  )

  nodes.forEach((el, i) => {
    if (!el.style.getPropertyValue('--reveal-delay')) {
      el.style.setProperty('--reveal-delay', `${Math.min(i * 60, 240)}ms`)
    }

    // Above-the-fold content should not wait on a later IO tick.
    const rect = el.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (inView) {
      requestAnimationFrame(() => reveal(el))
    } else {
      io.observe(el)
    }
  })
}

export function initFloralParallax(selector = '.floral') {
  if (reduce) return
  const florals = [...document.querySelectorAll<HTMLElement>(selector)]
  if (!florals.length) return

  let mx = 0
  let my = 0
  let sx = 0
  let sy = 0
  let scrollY = window.scrollY
  let raf = 0

  const tick = () => {
    sx += (mx - sx) * 0.08
    sy += (my - sy) * 0.08
    const drift = (window.scrollY - scrollY) * 0.02
    florals.forEach((el, i) => {
      const depth = 10 + i * 6
      el.style.transform = `translate3d(${sx * depth}px, ${sy * depth + drift}px, 0)`
    })
    raf = requestAnimationFrame(tick)
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    },
    { passive: true },
  )

  window.addEventListener(
    'scroll',
    () => {
      scrollY = window.scrollY
    },
    { passive: true },
  )

  raf = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(raf)
}

export function initCursor() {
  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const dot = document.createElement('div')
  dot.className = 'cursor-dot'
  document.body.appendChild(dot)

  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  let cx = x
  let cy = y
  let raf = 0

  const tick = () => {
    cx += (x - cx) * 0.22
    cy += (y - cy) * 0.22
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
    raf = requestAnimationFrame(tick)
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      x = e.clientX
      y = e.clientY
      dot.classList.add('is-on')
    },
    { passive: true },
  )

  document.addEventListener('pointerover', (e) => {
    const t = e.target as Element | null
    if (t?.closest?.('a, button, .work-card, .more-row, .toc__item, .next-project')) {
      dot.classList.add('is-hover')
    }
  })

  document.addEventListener('pointerout', (e) => {
    const t = e.target as Element | null
    if (t?.closest?.('a, button, .work-card, .more-row, .toc__item, .next-project')) {
      dot.classList.remove('is-hover')
    }
  })

  raf = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(raf)
    dot.remove()
  }
}

export function initMorePreview() {
  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const rows = [...document.querySelectorAll<HTMLAnchorElement>('.more-row[data-preview]')]
  if (!rows.length) return

  const preview = document.createElement('div')
  preview.className = 'more-preview'
  preview.innerHTML = '<img alt="" />'
  document.body.appendChild(preview)
  const img = preview.querySelector('img')!

  let px = 0
  let py = 0
  let cx = 0
  let cy = 0
  let raf = 0
  let active = false

  const tick = () => {
    cx += (px - cx) * 0.16
    cy += (py - cy) * 0.16
    preview.style.left = `${cx}px`
    preview.style.top = `${cy}px`
    if (active) raf = requestAnimationFrame(tick)
  }

  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => {
      const src = row.dataset.preview
      if (!src) return
      img.src = src
      preview.classList.add('is-on')
      active = true
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    })
    row.addEventListener('pointerleave', () => {
      preview.classList.remove('is-on')
      active = false
    })
    row.addEventListener(
      'pointermove',
      (e) => {
        px = e.clientX
        py = e.clientY
      },
      { passive: true },
    )
  })
}

export function initScrollSpy(navSelector: string, sectionSelector: string) {
  const links = [...document.querySelectorAll<HTMLAnchorElement>(navSelector)]
  const sections = [...document.querySelectorAll<HTMLElement>(sectionSelector)]
  if (!links.length || !sections.length) return

  const map = new Map(
    links.map((a) => [a.getAttribute('href')?.replace('#', '') ?? '', a]),
  )

  const setActive = (id: string) => {
    links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`))
  }

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      const top = visible[0]
      if (top?.target.id && map.has(top.target.id)) setActive(top.target.id)
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
  )

  sections.forEach((s) => io.observe(s))
}
