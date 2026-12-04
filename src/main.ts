import gsap from 'gsap'
import { bloomMarkup, initHeroAbout, initHeroBloom, initHeroCopy } from './lib/bloom'
import { getFeatured, getMoreWorks, PROJECTS, SITE } from './lib/projects'
import { footerCtaMarkup, initFooterMark, navMarkup } from './lib/site-chrome'
import { gatherDemoMarkup, initGatherDemo } from './lib/gather-demo'
import { initCursor, initReveals, initSectionHandoff, initSmoothScroll } from './lib/motion'
import { initPageTransitions, markPageReady } from './lib/page-transition'
import 'lenis/dist/lenis.css'
import './styles/home.css'
import './styles/gather-demo.css'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function rollChars(text: string) {
  return [...text]
    .map(
      (ch, i) =>
        `<span class="more-row__char" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`,
    )
    .join('')
}

function renderHome() {
  const root = document.getElementById('app')
  if (!root) return

  const featured = getFeatured()
  const more = getMoreWorks()

  const base = import.meta.env.BASE_URL
  const cards = featured
    .map((p, i) => {
      const offset = featured.length === 2 && i === 1 ? ' work-card--offset' : ''
      const demo = p.story?.heroDemo === 'gather'
      const frame = demo
        ? `<div class="work-card__frame">
            <div class="work-card__media work-card__media--demo">${gatherDemoMarkup({ pad: 8 })}</div>
          </div>`
        : `<div class="work-card__frame">
            <div class="work-card__media">
              <img src="${p.cardImage}" alt="" />
            </div>
          </div>`
      return `
        <a
          class="work-card${offset}${demo ? ' work-card--demo' : ''}"
          href="${base}project.html?id=${encodeURIComponent(p.id)}"
          style="--frame: ${p.frame}"
          data-project-link="${p.id}"
          aria-label="${p.name} — view case study"
        >
          ${frame}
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
        data-reveal
        data-project-link="${p.id}"
      >
        <span class="more-row__thumb" aria-hidden="true">
          <img src="${p.cardImage}" alt="" loading="lazy" />
        </span>
        <span class="more-row__main">
          <span class="more-row__name" aria-label="${p.name}">
            <span class="more-row__name-track more-row__name-track--top" aria-hidden="true">${rollChars(p.name)}</span>
            <span class="more-row__name-track more-row__name-track--bot" aria-hidden="true">${rollChars(p.name)}</span>
          </span>
          <span class="more-row__desc">${p.hook}</span>
        </span>
        <span class="more-row__year">${p.year}</span>
        <span class="more-row__end" aria-hidden="true">
          <span class="more-row__arrow more-row__arrow--out">↗</span>
          <span class="more-row__arrow more-row__arrow--in">↗</span>
        </span>
      </a>
    `,
    )
    .join('')

  root.innerHTML = `
    <div class="site site--home">
      ${navMarkup({ active: 'work' })}
      ${bloomMarkup()}
      <div class="home-screen">
        <section class="home-hero" aria-label="Introduction">
          <div class="home-hero__text">
            <div class="home-hero__identity">
              <h1 class="home-hero__title" aria-label="${SITE.nameLower}">
                <span class="home-hero__typed" data-text="${SITE.nameLower}" aria-hidden="true"></span><span class="home-hero__caret" aria-hidden="true"></span>
              </h1>
            </div>
            <div class="hero-lead">
              <div class="hero-works-anchor">
                <a class="hero-works" href="#work">
                  <span class="hero-works__label">works</span>
                  <span class="hero-works__count" aria-hidden="true">(${PROJECTS.length})</span>
                </a>
              </div>
              <div class="hero-about">
                <div class="hero-about__copy" id="hero-about-more">
                  <p class="hero-about__line">
                    <span class="hero-about__fill">i’m a&nbsp;</span><span class="hero-about__key hero-about__swe" data-short="swe" data-full="software engineer">swe</span><span class="hero-about__sep">&nbsp;&amp;&nbsp;</span><span class="hero-about__key">product</span> <span class="hero-about__fill">designer</span>
                  </p>
                  <p class="hero-about__line">
                    <span class="hero-about__fill">currently a senior in&nbsp;</span><span class="hero-about__key">CS at UMD</span>
                  </p>
                  <p class="hero-about__line">
                    <span class="hero-about__fill">and a&nbsp;</span><span class="hero-about__key">founder</span> <span class="hero-about__fill">building products people use</span>
                  </p>
                </div>
                <button
                  class="hero-about__toggle"
                  type="button"
                  aria-expanded="false"
                  aria-controls="hero-about-more"
                  aria-label="Expand about"
                >
                  <span class="hero-about__mark" aria-hidden="true">+</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section class="home-work" id="work" aria-label="Works">
        <div class="home-work__head">
          <div class="home-work__works-slot" aria-hidden="true"></div>
          <p class="section-count">${pad(1)} — ${pad(featured.length)}</p>
        </div>
        <div class="work-grid">
          ${cards}
        </div>
      </section>

      <section class="home-more" aria-label="More works">
        <hr class="hairline" data-reveal />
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
const lenis = initSmoothScroll()
initPageTransitions()
initReveals()
initHeroBloom()
initHeroCopy()
initHeroAbout()
initGatherDemo()
initSectionHandoff()
initCursor()

const scrollToWork = () => {
  const el = document.getElementById('work')
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -24, duration: 1.15 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

document.querySelector('.hero-works')?.addEventListener('click', (e) => {
  e.preventDefault()
  scrollToWork()
})

const preferReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!preferReduce) {
  gsap.fromTo(
    '.site-nav',
    { y: -12, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  )
}

initFooterMark()
markPageReady()

// Keep reloads at the hero. #work should only jump when arriving from a link.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const navEntry = performance.getEntriesByType?.('navigation')?.[0] as
  | PerformanceNavigationTiming
  | undefined
const isReload = navEntry?.type === 'reload'

if (isReload) {
  if (location.hash) {
    history.replaceState(null, '', `${location.pathname}${location.search}`)
  }
  window.scrollTo(0, 0)
} else if (location.hash === '#work') {
  requestAnimationFrame(() => scrollToWork())
}
