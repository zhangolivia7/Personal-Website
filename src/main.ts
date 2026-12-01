import gsap from 'gsap'
import { getFeatured, getMoreWorks, SITE } from './lib/projects'
import { footerCtaMarkup, floralMarkup, navMarkup } from './lib/site-chrome'
import {
  initCursor,
  initFloralParallax,
  initMorePreview,
  initReveals,
} from './lib/motion'
import { initPageTransitions, markPageReady } from './lib/page-transition'
import './styles/home.css'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function renderHome() {
  const root = document.getElementById('app')
  if (!root) return

  const featured = getFeatured()
  const more = getMoreWorks()

  const base = import.meta.env.BASE_URL
  const cards = featured
    .map((p, i) => {
      const offset = i === 1 ? ' work-card--offset' : ''
      return `
        <a
          class="work-card${offset}"
          href="${base}project.html?id=${encodeURIComponent(p.id)}"
          style="--frame: ${p.frame}; --reveal-delay: ${140 + i * 100}ms"
          data-reveal
          data-project-link="${p.id}"
          aria-label="${p.name} — view case study"
        >
          <div class="work-card__frame">
            <div class="work-card__media">
              <img src="${p.cardImage}" alt="" />
            </div>
          </div>
          <div class="work-card__meta">
            <div class="work-card__row">
              <h3>${p.name}</h3>
              <span class="arrow-link__glyph" aria-hidden="true">↗</span>
            </div>
            <p class="work-card__disciplines">${p.disciplines}</p>
          </div>
        </a>
      `
    })
    .join('')

  const moreRows = more
    .map(
      (p) => `
      <a
        class="more-row"
        href="${base}project.html?id=${encodeURIComponent(p.id)}"
        data-preview="${p.cardImage}"
        data-reveal
        data-project-link="${p.id}"
      >
        <span class="more-row__name">${p.name}</span>
        <span class="more-row__arrow" aria-hidden="true">↗</span>
      </a>
    `,
    )
    .join('')

  root.innerHTML = `
    <div class="site">
      ${navMarkup({ active: 'work' })}
      <section class="home-hero" aria-label="Introduction">
        ${floralMarkup('home-hero__floral')}
        <div class="home-hero__text">
          <h1 class="home-hero__title">
            <span>Hi, I’m Olivia.</span>
            <span>I make useful things.</span>
          </h1>
          <p class="home-hero__sub">
            Software engineering × product design
          </p>
        </div>
      </section>

      <section class="home-work" id="work" aria-label="Selected work">
        <div class="home-work__head" data-reveal style="--reveal-delay: 180ms">
          <p class="section-label">Selected work</p>
          <p class="section-count">${pad(1)} — ${pad(featured.length)}</p>
        </div>
        <div class="work-grid">
          ${cards}
        </div>
      </section>

      <section class="home-more" aria-label="More works">
        <hr class="hairline" data-reveal />
        <p class="section-label" data-reveal>More works</p>
        <div class="more-list">
          ${moreRows}
        </div>
      </section>

      ${footerCtaMarkup()}
    </div>
  `

  document.title = SITE.name
}

renderHome()
initPageTransitions()
initReveals()
initFloralParallax()
initCursor()
initMorePreview()

const preferReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!preferReduce) {
  const lines = document.querySelectorAll('.home-hero__title span')
  if (lines.length) {
    gsap.fromTo(
      lines,
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.05, stagger: 0.12, ease: 'power3.out', delay: 0.05 },
    )
  }
  gsap.fromTo(
    '.home-hero__sub',
    { y: 16, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.28 },
  )
  gsap.fromTo(
    '.site-nav',
    { y: -12, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  )
  gsap.fromTo(
    '.home-hero__floral',
    { scale: 0.92, opacity: 0 },
    { scale: 1, opacity: 0.72, duration: 1.4, ease: 'power2.out', delay: 0.15 },
  )
}

markPageReady()

if (location.hash === '#work') {
  requestAnimationFrame(() => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  })
}
