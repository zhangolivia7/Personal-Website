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

export function navMarkup(opts: { active?: 'work' | 'none'; talkLabel?: string } = {}) {
  const talk = opts.talkLabel ?? 'Say hello'
  const workClass = opts.active === 'work' ? 'nav-link' : 'nav-link'
  return `
    <header class="site-nav">
      <a class="site-nav__brand" href="./">${SITE.nameLower}</a>
      <nav class="site-nav__links" aria-label="Primary">
        <a class="${workClass}" href="./#work">Work</a>
        <a class="nav-link nav-link--muted arrow-link" href="${SITE.resume}" target="_blank" rel="noopener">
          Résumé <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
        <a class="nav-link nav-link--accent arrow-link" href="${SITE.email}">
          ${talk} <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  `
}

export function footerCtaMarkup() {
  return `
    <section class="site-footer home-contact" id="contact" data-reveal>
      <hr class="hairline" />
      <div class="site-footer__cta">
        <div class="site-footer__copy">
          <h2>Have a good problem?</h2>
          <p>Let’s make something of it.</p>
        </div>
        <a class="site-footer__hello arrow-link" href="${SITE.email}">
          Say hello <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="site-footer__meta">
        <p class="copyright">© ${SITE.year} ${SITE.name}</p>
        <a class="arrow-link" href="${SITE.github}" target="_blank" rel="noopener">
          GitHub <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
        <a class="arrow-link" href="${SITE.linkedin}" target="_blank" rel="noopener">
          LinkedIn <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  `
}

export function projectFooterMarkup() {
  return `
    <footer class="project-footer">
      <hr class="hairline" />
      <div class="project-footer__meta">
        <p class="copyright">© ${SITE.year} ${SITE.name}</p>
        <a class="arrow-link" href="${SITE.github}" target="_blank" rel="noopener">
          GitHub <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
        <a class="arrow-link accent" href="${SITE.email}">
          Say hello <span class="arrow-link__glyph" aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  `
}
