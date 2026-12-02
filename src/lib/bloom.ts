import gsap from 'gsap'

const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Pink → green gradient squiggle sculpture from Figma header. */
export function bloomMarkup(extraClass = '') {
  return `
    <div class="bloom ${extraClass}" aria-hidden="true">
      <div class="bloom__stage">
        <div class="bloom__sculpture">
          <svg class="bloom__svg" viewBox="0 0 760 560" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bloom-grad" x1="0%" y1="10%" x2="100%" y2="85%">
                <stop offset="0%" stop-color="#ffb9d6"/>
                <stop offset="32%" stop-color="#ef5da8"/>
                <stop offset="64%" stop-color="#f39ac3"/>
                <stop offset="100%" stop-color="#c8e56e"/>
              </linearGradient>
              <linearGradient id="bloom-shine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff" stop-opacity=".85"/>
                <stop offset="40%" stop-color="#fff" stop-opacity=".12"/>
                <stop offset="100%" stop-color="#f2ffc4" stop-opacity=".52"/>
              </linearGradient>
              <filter id="bloom-depth" x="-40%" y="-40%" width="180%" height="190%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="15" result="blur"/>
                <feOffset dy="22" dx="4" result="offset"/>
                <feColorMatrix
                  in="offset"
                  type="matrix"
                  values="0 0 0 0 0.48  0 0 0 0 0.12  0 0 0 0 0.32  0 0 0 .28 0"/>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path
              class="bloom__shadow"
              d="M108 304C57 204 123 91 238 117c90 20 77 145 5 169-62 21-93-50-39-85 63-40 151-21 208 25 72 58 74 179 167 198 87 18 137-56 95-129-34-59-117-50-130 16-12 62 37 111 100 94"
            />
            <path
              class="bloom__main"
              d="M108 304C57 204 123 91 238 117c90 20 77 145 5 169-62 21-93-50-39-85 63-40 151-21 208 25 72 58 74 179 167 198 87 18 137-56 95-129-34-59-117-50-130 16-12 62 37 111 100 94"
            />
            <path
              class="bloom__shine"
              d="M107 283C79 198 136 119 229 137c62 12 65 77 35 112M286 202c46-2 94 17 131 52 54 51 75 128 137 151M564 291c28-42 88-31 101 11"
            />
          </svg>
          <span class="bloom__orb bloom__orb--pink"></span>
          <span class="bloom__orb bloom__orb--green"></span>
        </div>
        <span class="bloom__glow bloom__glow--pink"></span>
        <span class="bloom__glow bloom__glow--green"></span>
      </div>
    </div>
  `
}

export function initHeroBloom(root: ParentNode = document) {
  const bloom = root.querySelector<HTMLElement>('.bloom')
  if (!bloom) return

  if (reduce) {
    bloom.classList.add('is-bloomed')
    return
  }

  // Start draw on the next frame — after ScrollTrigger wraps .home-screen in
  // .pin-spacer — so DOM reparenting never restarts the CSS draw animation.
  requestAnimationFrame(() => {
    bloom.classList.add('is-drawing')
  })

  const sculpture = bloom.querySelector<HTMLElement>('.bloom__sculpture')
  if (!sculpture) return

  // Soft idle sway after the draw finishes; drop .is-drawing so later
  // refreshes/reparents can never replay the entry draw.
  window.setTimeout(() => {
    bloom.classList.remove('is-drawing')
    bloom.classList.add('is-bloomed')
    gsap.to(sculpture, {
      rotate: 1.6,
      y: -6,
      duration: 5.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    })
  }, 1750)
}

/** Type the hero title, then stage the blurb with a word-mask reveal. */
export function initHeroCopy(root: ParentNode = document) {
  const title = root.querySelector<HTMLElement>('.home-hero__title')
  const typed = root.querySelector<HTMLElement>('.home-hero__typed')
  const caret = root.querySelector<HTMLElement>('.home-hero__caret')
  const about = root.querySelector<HTMLElement>('.hero-about')
  const works = root.querySelector<HTMLElement>('.hero-works')
  const keys = [...(about?.querySelectorAll<HTMLElement>('.hero-about__key') ?? [])]
  const lines = [...(about?.querySelectorAll<HTMLElement>('.hero-about__line') ?? [])]
  const toggle = about?.querySelector<HTMLElement>('.hero-about__toggle')

  const full = typed?.dataset.text ?? 'Olivia Zhang'

  if (reduce) {
    if (typed) typed.textContent = full
    caret?.classList.add('is-done')
    about?.classList.add('is-ready')
    return
  }

  if (typed) typed.textContent = ''
  if (about) gsap.set(about, { opacity: 0, y: 18 })
  if (works) gsap.set(works, { opacity: 0, y: 16 })
  gsap.set(title, { opacity: 1 })
  gsap.set(keys, { yPercent: 110, opacity: 0, rotate: 4 })
  gsap.set(lines, { opacity: 0 })
  if (toggle) gsap.set(toggle, { opacity: 0, scale: 0.7, rotate: -40 })

  const tl = gsap.timeline({ delay: 0.12 })

  // Typewriter on the Olivia line
  const charCount = [...full].length
  for (let i = 0; i < charCount; i++) {
    tl.call(
      () => {
        if (typed) typed.textContent = full.slice(0, i + 1)
      },
      [],
      0.28 + i * 0.038,
    )
  }

  const typedEnd = 0.28 + charCount * 0.038

  tl.to(
    caret,
    {
      opacity: 0,
      duration: 0.2,
      onComplete: () => caret?.classList.add('is-done'),
    },
    typedEnd + 0.15,
  )

  // Lead row: works first, then blurb beside it
  if (works) {
    tl.to(
      works,
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      typedEnd + 0.08,
    )
  }

  tl.to(
    about,
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
    typedEnd + 0.16,
  )

  lines.forEach((line, i) => {
    if (line.classList.contains('hero-about__line--fill-only')) return
    tl.to(
      line,
      { opacity: 1, duration: 0.35, ease: 'power2.out' },
      typedEnd + 0.28 + i * 0.1,
    )
  })

  tl.to(
    keys,
    {
      yPercent: 0,
      opacity: 1,
      rotate: 0,
      duration: 0.85,
      stagger: 0.07,
      ease: 'power3.out',
    },
    typedEnd + 0.32,
  )

  if (toggle) {
    tl.to(
      toggle,
      { opacity: 1, scale: 1, rotate: 0, duration: 0.55, ease: 'back.out(1.6)' },
      typedEnd + 0.6,
    )
  }

  tl.add(() => about?.classList.add('is-ready'), typedEnd + 0.75)
}

export function initHeroAbout(root: ParentNode = document) {
  const about = root.querySelector<HTMLElement>('.hero-about')
  const btn = root.querySelector<HTMLButtonElement>('.hero-about__toggle')
  const mark = about?.querySelector<HTMLElement>('.hero-about__mark')
  if (!about || !btn || !mark) return

  const fills = [...about.querySelectorAll<HTMLElement>('.hero-about__fill')]
  const fillOnlyLine = about.querySelector<HTMLElement>('.hero-about__line--fill-only')
  const swe = about.querySelector<HTMLElement>('.hero-about__swe')
  const sweShort = swe?.dataset.short ?? 'swe'
  const sweFull = swe?.dataset.full ?? 'software engineer'
  let open = false
  let tween: gsap.core.Timeline | null = null

  const measure = (el: HTMLElement) => {
    const prev = el.style.cssText
    el.style.cssText =
      'display:inline-block;max-width:none;width:auto;opacity:1;filter:none;transform:none;overflow:visible;white-space:nowrap;position:absolute;visibility:hidden;pointer-events:none'
    const w = Math.ceil(el.getBoundingClientRect().width)
    el.style.cssText = prev
    return w
  }

  const measureSwe = (text: string) => {
    if (!swe) return 0
    const prev = swe.textContent
    swe.textContent = text
    const w = measure(swe)
    swe.textContent = prev
    return w
  }

  let widths = fills.map(measure)
  let sweShortW = measureSwe(sweShort)
  let sweFullW = measureSwe(sweFull)

  const refreshWidths = () => {
    widths = fills.map(measure)
    sweShortW = measureSwe(sweShort)
    sweFullW = measureSwe(sweFull)
    if (!open) {
      gsap.set(fills, { width: 0 })
      if (swe) {
        swe.textContent = sweShort
        gsap.set(swe, { width: sweShortW })
      }
    } else {
      fills.forEach((el, i) => gsap.set(el, { width: widths[i] }))
      if (swe) {
        swe.textContent = sweFull
        gsap.set(swe, { width: sweFullW })
      }
    }
  }

  window.addEventListener('resize', refreshWidths, { passive: true })

  gsap.set(fills, {
    display: 'inline-block',
    width: 0,
    maxWidth: 'none',
    opacity: 0,
    filter: 'blur(6px)',
    y: 8,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    verticalAlign: 'bottom',
  })

  if (swe) {
    swe.textContent = sweShort
    gsap.set(swe, {
      display: 'inline-block',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      verticalAlign: 'bottom',
      width: sweShortW,
    })
  }

  if (fillOnlyLine) {
    gsap.set(fillOnlyLine, {
      height: 0,
      opacity: 0,
      overflow: 'hidden',
      marginTop: 0,
    })
  }

  const animate = (next: boolean) => {
    tween?.kill()
    open = next
    about.classList.toggle('is-open', open)
    btn.setAttribute('aria-expanded', open ? 'true' : 'false')
    btn.setAttribute('aria-label', open ? 'Collapse about' : 'Expand about')
    mark.textContent = open ? '−' : '+'

    tween = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
    })

    if (open) {
      fills.forEach((el, i) => {
        tween!.to(
          el,
          {
            width: widths[i],
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
          },
          i * 0.045,
        )
      })
      if (swe) {
        swe.textContent = sweFull
        tween.fromTo(
          swe,
          { width: sweShortW },
          { width: sweFullW, duration: 0.72, ease: 'power3.out' },
          0.08,
        )
      }
      if (fillOnlyLine) {
        tween.fromTo(
          fillOnlyLine,
          { height: 0, opacity: 0 },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.12,
        )
      }
    } else {
      if (fillOnlyLine) {
        tween.to(
          fillOnlyLine,
          {
            height: 0,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut',
          },
          0,
        )
      }
      if (swe) {
        tween.to(
          swe,
          {
            width: sweShortW,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete: () => {
              if (!open) swe.textContent = sweShort
            },
          },
          0,
        )
      }
      fills.forEach((el, i) => {
        const delay = (fills.length - 1 - i) * 0.03
        tween!.to(
          el,
          {
            width: 0,
            opacity: 0,
            filter: 'blur(5px)',
            y: 6,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          delay,
        )
      })
    }
  }

  btn.addEventListener('click', () => animate(!open))
}
