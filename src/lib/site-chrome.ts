import { SITE } from './projects'

const FLORAL = `
  <div class="floral__inner">
    <div class="floral__part floral__stems"><img src="${import.meta.env.BASE_URL}minimal/stems.svg" alt="" /></div>
    <div class="floral__part floral__leaves"><img src="${import.meta.env.BASE_URL}minimal/leaves.svg" alt="" /></div>
    <div class="floral__part floral__pink"><img src="${import.meta.env.BASE_URL}minimal/pink-flower.svg" alt="" /></div>
    <div class="floral__part floral__lime"><img src="${import.meta.env.BASE_URL}minimal/lime-flower.svg" alt="" /></div>
  </div>
`

export function floralMarkup(extraClass = '') {
  return `<div class="floral ${extraClass}" aria-hidden="true">${FLORAL}</div>`
}

export function navMarkup(opts: { active?: 'work' | 'resume' | 'none'; talkLabel?: string } = {}) {
  const talk = opts.talkLabel ?? 'Say hello'
  const workClass = opts.active === 'work' ? 'nav-link is-active' : 'nav-link'
  const resumeClass =
    opts.active === 'resume' ? 'nav-link is-active' : 'nav-link nav-link--muted'
  return `
    <header class="site-nav">
      <div class="site-nav__backdrop" aria-hidden="true"></div>
      <a class="site-nav__brand" href="${import.meta.env.BASE_URL}">${SITE.nameLower}</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="${workClass}" href="${import.meta.env.BASE_URL}#work">Work</a>
        <a class="${resumeClass}" href="${SITE.resume}">Résumé</a>
        <a class="nav-link nav-link--accent arrow-link" href="${SITE.email}">
          ${talk} <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  `
}

/**
 * Animated OZ logo (Figma "OZ · Handwritten reveal", 3.2s loop).
 * Rests on the last frame; `initFooterMark` plays it on direct hover only.
 */
export function footerMarkMarkup() {
  return `<img class="footer-mark" src="${import.meta.env.BASE_URL}brand/oz-ink.svg" alt="" aria-hidden="true" />`
}

export function initFooterMark() {
  const mark = document.querySelector<HTMLImageElement>('.footer-mark')
  if (!mark) return

  let svg: SVGSVGElement | null = null
  let reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let playing = false

  const setPlaying = (on: boolean) => {
    if (!svg) return
    playing = on
    svg.classList.toggle('is-playing', on)
  }

  const anims = () => [...svg!.querySelectorAll<SVGAnimationElement>('[data-ink]')]

  const play = () => {
    if (reduce || playing) return
    setPlaying(true)
    anims().forEach((a) => a.beginElement())
    window.setTimeout(() => {
      if (playing) stop()
    }, 2300)
  }

  const stop = () => {
    // Ending freezes each stroke wherever it has reached.
    anims().forEach((a) => a.endElement())
    setPlaying(false)
  }

  const setup = (doc: Document) => {
    svg = doc.documentElement as unknown as SVGSVGElement
    // SMIL animations hold their final value when removed, so the logo rests
    // on the last frame whenever it isn't playing.
    svg.querySelectorAll('style').forEach((s) => s.remove())
    const paths = [...svg.querySelectorAll<SVGPathElement>('path[id]')]
    for (const path of paths) {
      const anim = doc.createElementNS('http://www.w3.org/2000/svg', 'animate')
      anim.setAttribute('data-ink', '')
      anim.setAttribute('attributeName', 'stroke-dasharray')
      anim.setAttribute('values', '0 1; 1 1')
      anim.setAttribute('keyTimes', '0; 1')
      anim.setAttribute('dur', '2.2s')
      anim.setAttribute('begin', 'indefinite')
      anim.setAttribute('fill', 'freeze')
      anim.setAttribute('calcMode', 'spline')
      anim.setAttribute('keySplines', '0.25 0.1 0.25 1')
      path.appendChild(anim)
    }
  }

  fetch(mark.src)
    .then((r) => r.text())
    .then((text) => {
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
      if (doc.querySelector('parsererror')) return
      setup(doc)
      const inline = doc.documentElement
      inline.setAttribute('class', mark.className)
      inline.setAttribute('aria-hidden', 'true')
      inline.removeAttribute('width')
      inline.removeAttribute('height')
      mark.replaceWith(inline)
      svg = inline as unknown as SVGSVGElement

      if (reduce) return
      // Play only while the pointer is directly over the logo.
      svg.addEventListener('mouseenter', play)
      svg.addEventListener('mouseleave', stop)
    })
    .catch(() => {
      // Keep the <img>: it loops, but the logo still shows.
    })
}

export function footerCtaMarkup() {
  return `
    <section class="site-footer home-contact" id="contact">
      <hr class="hairline" data-reveal />
      <div class="site-footer__cta" data-reveal>
        <div class="site-footer__copy">
          <h2>Have a good problem?</h2>
          <p>Let’s make something of it.</p>
        </div>
        <a class="site-footer__hello arrow-link" href="${SITE.email}">
          Say hello <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="site-footer__meta" data-reveal>
        ${footerMarkMarkup()}
        <p class="copyright">© ${SITE.year} ${SITE.name}</p>
        <div class="site-footer__links">
          <a class="arrow-link" href="${SITE.github}" target="_blank" rel="noopener">
            GitHub <span class="arrow-link__glyph" aria-hidden="true">↗</span>
          </a>
          <a class="arrow-link" href="${SITE.linkedin}" target="_blank" rel="noopener">
            LinkedIn <span class="arrow-link__glyph" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  `
}

export function projectFooterMarkup() {
  return `
    <footer class="project-footer">
      <hr class="hairline" />
      <div class="project-footer__meta">
        ${footerMarkMarkup()}
        <p class="copyright">© ${SITE.year} ${SITE.name}</p>
        <div class="project-footer__links">
          <a class="arrow-link" href="${SITE.github}" target="_blank" rel="noopener">
            GitHub <span class="arrow-link__glyph" aria-hidden="true">↗</span>
          </a>
          <a class="arrow-link accent" href="${SITE.email}">
            Say hello <span class="arrow-link__glyph" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  `
}
