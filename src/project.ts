import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  getNextProject,
  getProject,
  SITE,
  type CaseStory,
  type Project,
  type StoryBlock,
  type StorySection,
} from './lib/projects'
import { floralMarkup, initFooterMark, navMarkup, projectFooterMarkup } from './lib/site-chrome'
import {
  initCursor,
  initFloralParallax,
  initReveals,
  initScrollSpy,
} from './lib/motion'
import { initPageTransitions, markPageReady } from './lib/page-transition'
import { initLightbox } from './lib/lightbox'
import { gatherDemoMarkup, initGatherDemo } from './lib/gather-demo'
import './styles/project.css'
import './styles/gather-demo.css'

gsap.registerPlugin(ScrollTrigger)

function escapeHtml(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function renderSimple(project: Project) {
  const next = getNextProject(project.id)
  return `
    <div class="site site--project">
      ${navMarkup({ talkLabel: 'Let’s talk' })}
      <main class="project-simple">
        <a class="project-simple__back" href="${import.meta.env.BASE_URL}#work">← All work</a>
        <div class="project-simple__hero" style="--frame: ${project.frame}" data-reveal>
          <img src="${project.cardImage}" alt="${escapeHtml(project.name)}" />
        </div>
        <p class="section-label" data-reveal>${escapeHtml(project.disciplines)}</p>
        <h1 data-reveal>${escapeHtml(project.name)}</h1>
        <p class="project-simple__hook" data-reveal>${escapeHtml(project.hook)}</p>
        <div class="project-simple__chips" data-reveal>
          <div>
            <span class="label">Role</span>
            <span>${escapeHtml(project.role)}</span>
          </div>
          <div>
            <span class="label">Timeline</span>
            <span>${escapeHtml(project.timeline)}</span>
          </div>
        </div>
        ${
          next
            ? `<a class="next-project" href="${import.meta.env.BASE_URL}project.html?id=${encodeURIComponent(next.id)}" data-reveal style="margin-top:48px">
                <div>
                  <p class="next-project__label">Next project</p>
                  <p class="next-project__name">${escapeHtml(next.name)}</p>
                </div>
                <span class="next-project__cta arrow-link">
                  Explore project <span class="arrow-link__glyph" aria-hidden="true">↗</span>
                </span>
              </a>`
            : ''
        }
      </main>
      ${projectFooterMarkup()}
    </div>
  `
}

/** Scroll-driven before/after: the sketch is the base, the v1 wipes over it as you scroll. */
function renderCompare(block: Extract<StoryBlock, { type: 'compare' }>) {
  const steps = block.steps
    .map(
      (step, i) => `
        <div class="compare__step${i === 0 ? ' is-active' : ''}">
          <p class="compare__count">${pad(i + 1)} / ${pad(block.steps.length)}</p>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.body)}</p>
        </div>`,
    )
    .join('')

  return `
    <div class="compare" data-compare>
      <div class="compare__stage">
        <figure class="compare__figure">
          <div class="compare__media">
            <img class="compare__img compare__img--before" src="${block.before.src}" alt="${escapeHtml(block.before.alt)}" />
            <img class="compare__img compare__img--after" src="${block.after.src}" alt="${escapeHtml(block.after.alt)}" />
            <span class="compare__handle" aria-hidden="true"></span>
            <span class="compare__tag compare__tag--before">${escapeHtml(block.before.caption)}</span>
            <span class="compare__tag compare__tag--after">${escapeHtml(block.after.caption)}</span>
          </div>
        </figure>
        <div class="compare__copy">${steps}</div>
      </div>
    </div>
  `
}

function renderBlock(block: StoryBlock): string {
  switch (block.type) {
    case 'text':
      return `<p class="narrative__text">${escapeHtml(block.text)}</p>`
    case 'items':
      return `
        <div class="narrative__items">
          ${block.items
            .map(
              (item) => `
            <div>
              <p class="fact__label">${escapeHtml(item.label)}</p>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.body)}</p>
            </div>`,
            )
            .join('')}
        </div>`
    case 'figure':
      return `
        <figure class="narrative__figure${block.framed ? ' narrative__figure--framed' : ''}">
          ${block.framed ? '<div class="narrative__figure-frame">' : ''}
          <img src="${block.src}" alt="${escapeHtml(block.alt)}" loading="lazy" />
          ${block.framed ? '</div>' : ''}
          <figcaption>${escapeHtml(block.caption)}</figcaption>
        </figure>`
    case 'styleguide':
      return `
        <div class="styleguide">
          <div class="styleguide__colors">
            ${block.colors
              .map((c) => {
                const light = c.hex.toUpperCase() === '#FFFFFF'
                return `
              <div class="styleguide__swatch${light ? ' is-light' : ''}" style="--swatch: ${c.hex}">
                <span class="styleguide__swatch-name">${escapeHtml(c.name)}</span>
                <span class="styleguide__swatch-hex">${escapeHtml(c.hex)}</span>
              </div>`
              })
              .join('')}
          </div>
          <div class="styleguide__fonts">
            ${block.fonts
              .map(
                (f) => `
              <div class="styleguide__font">
                <p class="styleguide__font-name" style="font-family: '${f.family}', sans-serif; font-weight: ${f.weight}">${escapeHtml(f.name)}</p>
                <p class="styleguide__font-sample" style="font-family: '${f.family}', sans-serif; font-weight: ${f.weight}">Aa Bb Cc 0123456789</p>
                <p class="styleguide__font-role">${escapeHtml(f.role)}</p>
              </div>`,
              )
              .join('')}
          </div>
        </div>`
    case 'phones':
      return `
        <figure class="narrative__phones${block.bare ? ' narrative__phones--bare' : ''}">
          <div class="narrative__phones-row" style="--n: ${block.phones.length}">
            ${block.phones
              .map(
                (phone) =>
                  `<img src="${phone.src}" alt="${escapeHtml(phone.alt)}" loading="lazy" />`,
              )
              .join('')}
          </div>
          <figcaption>${escapeHtml(block.caption)}</figcaption>
        </figure>`
    case 'stats':
      return `
        <div class="narrative__stats">
          ${block.stats
            .map(
              (s) => `
            <div>
              <p class="narrative__stat-value">${escapeHtml(s.value)}</p>
              <p class="narrative__stat-label">${escapeHtml(s.label)}</p>
            </div>`,
            )
            .join('')}
        </div>`
    case 'quote':
      return `
        <figure class="narrative__quote">
          <blockquote><p>${escapeHtml(block.text)}</p></blockquote>
          <figcaption>${escapeHtml(block.attribution)}</figcaption>
        </figure>`
    case 'compare':
      return renderCompare(block)
  }
}

function renderNarrativeSections(sections: StorySection[]) {
  return sections
    .map(
      (section, i) => `
      <section class="project-section" id="${section.id}" data-reveal>
        <hr class="hairline" />
        <div class="project-section__head">
          <span class="project-section__num">${pad(i + 1)}</span>
          <h2 class="project-section__title">${escapeHtml(section.title)}</h2>
        </div>
        <div class="narrative">
          ${section.blocks.map(renderBlock).join('')}
        </div>
      </section>
    `,
    )
    .join('')
}

/** Original Overview / Experience / Build / Takeaways layout, used by stories without `sections`. */
function renderLegacySections(project: Project, story: CaseStory) {
  const experiencePoints = story.experience!.points
    .map(
      (p) => `
      <div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.body)}</p>
      </div>
    `,
    )
    .join('')

  const buildItems = story.build!
    .map(
      (b) => `
      <div>
        <p class="fact__label">${escapeHtml(b.label)}</p>
        <h3>${escapeHtml(b.title)}</h3>
        <p>${escapeHtml(b.body)}</p>
      </div>
    `,
    )
    .join('')

  const secondary = story.secondaryImage
    ? `
      <div class="experience-visual">
        <img src="${story.secondaryImage}" alt="" />
      </div>
    `
    : `<div class="experience-visual" style="background:${project.frame}"></div>`

  return `
          <section class="project-section" id="overview" data-reveal>
            <hr class="hairline" />
            <div class="project-section__head">
              <span class="project-section__num">01</span>
              <h2 class="project-section__title">Overview</h2>
            </div>
            <div class="split-2">
              <div>
                <h3>The challenge</h3>
                <p>${escapeHtml(story.overview!.challenge)}</p>
              </div>
              <div>
                <h3>The direction</h3>
                <p>${escapeHtml(story.overview!.direction)}</p>
              </div>
            </div>
          </section>

          <section class="project-section" id="experience" data-reveal>
            <hr class="hairline" />
            <div class="project-section__head">
              <span class="project-section__num">02</span>
              <h2 class="project-section__title">Experience</h2>
            </div>
            <div class="experience-row">
              ${secondary}
              <div class="experience-copy">${experiencePoints}</div>
            </div>
            <p class="experience-caption">${escapeHtml(story.experience!.caption)}</p>
          </section>

          <section class="project-section" id="build" data-reveal>
            <hr class="hairline" />
            <div class="project-section__head">
              <span class="project-section__num">03</span>
              <h2 class="project-section__title">Build</h2>
            </div>
            <div class="build-grid">${buildItems}</div>
          </section>

          <section class="project-section" id="takeaways" data-reveal>
            <hr class="hairline" />
            <div class="project-section__head">
              <span class="project-section__num">04</span>
              <h2 class="project-section__title">Takeaways</h2>
            </div>
            <div class="takeaway">
              <h3>${escapeHtml(story.takeaway!.title)}</h3>
              <p>${escapeHtml(story.takeaway!.body)}</p>
            </div>
          </section>
  `
}

function renderStory(project: Project) {
  const story = project.story!
  const next = story.nextId ? getProject(story.nextId) : getNextProject(project.id)

  const toc = story.sections
    ? story.sections.map((s) => ({ id: s.id, label: s.title }))
    : [
        { id: 'overview', label: 'Overview' },
        { id: 'experience', label: 'Experience' },
        { id: 'build', label: 'Build' },
        { id: 'takeaways', label: 'Takeaways' },
      ]

  const tocHtml = toc
    .map(
      (item, i) => `
      <a class="toc__item${i === 0 ? ' is-active' : ''}" href="#${item.id}">
        <span class="toc__num">${pad(i + 1)}</span>
        <span>${escapeHtml(item.label)}</span>
      </a>
    `,
    )
    .join('')

  const body = story.sections
    ? renderNarrativeSections(story.sections)
    : renderLegacySections(project, story)

  const heroDemo = story.heroDemo === 'gather'
  const heroInner = `<img src="${story.heroImage}" alt="${escapeHtml(project.name)}" />`
  const liveLink = story.heroEmbed
    ? `<p class="showcase__live"><a class="arrow-link" href="${escapeHtml(story.heroEmbed)}" target="_blank" rel="noopener">View live site <span class="arrow-link__glyph" aria-hidden="true">↗</span></a></p>`
    : ''

  return `
    <div class="site site--project">
      ${navMarkup({ talkLabel: 'Let’s talk' })}
      <div class="project-layout">
        <aside class="project-side" aria-label="Project navigation">
          <a class="project-back" href="${import.meta.env.BASE_URL}#work">← All work</a>
          <div class="project-identity">
            <p class="project-identity__label">${escapeHtml(story.indexLabel)}</p>
            <h1 class="project-identity__name">${escapeHtml(project.name)}</h1>
            <p class="project-identity__tagline">${escapeHtml(story.tagline)}</p>
          </div>
          <nav class="toc" aria-label="On this page">${tocHtml}</nav>
          <hr class="hairline" />
          <div class="project-facts">
            <div>
              <p class="fact__label">Role</p>
              <p class="fact__value">${escapeHtml(story.roleLines.join('\n'))}</p>
            </div>
            <div>
              <p class="fact__label">Stack</p>
              <p class="fact__value">${escapeHtml(story.stackLines.join('\n'))}</p>
            </div>
          </div>
          ${floralMarkup('project-side__floral')}
        </aside>

        <article class="project-main">
          <header class="project-header" data-reveal>
            <p class="project-header__kicker">${escapeHtml(story.kicker)}</p>
            <h2 class="project-header__title">
              <span>${escapeHtml(story.headline[0])}</span>
              <span>${escapeHtml(story.headline[1])}</span>
            </h2>
            <p class="project-header__summary">${escapeHtml(story.summary)}</p>
          </header>

          <div class="showcase" data-reveal style="--reveal-delay: 80ms">
            ${
              heroDemo
                ? `<div class="showcase__frame showcase__frame--demo">${gatherDemoMarkup()}</div>`
                : `<div class="showcase__frame" style="--frame: ${project.frame}">
              <div class="showcase__media">${heroInner}</div>
            </div>`
            }
            <div class="showcase__caption">
              <span>${escapeHtml(story.heroCaption)}</span>
              <span>01 / Visual</span>
            </div>
            ${liveLink}
          </div>

          ${body}

          ${
            next
              ? `<a class="next-project" href="${import.meta.env.BASE_URL}project.html?id=${encodeURIComponent(next.id)}" data-reveal>
                  <div>
                    <p class="next-project__label">Next project</p>
                    <p class="next-project__name">${escapeHtml(next.name)}</p>
                  </div>
                  <span class="next-project__cta arrow-link">
                    Explore project <span class="arrow-link__glyph" aria-hidden="true">↗</span>
                  </span>
                </a>`
              : ''
          }
        </article>
      </div>
      ${projectFooterMarkup()}
    </div>
  `
}

/** Drives each compare block's wipe and step text from the block's own scroll progress. */
function initCompare() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const narrow = window.matchMedia('(max-width: 900px)').matches

  document.querySelectorAll<HTMLElement>('[data-compare]').forEach((root) => {
    if (reduce || narrow) {
      // No pinned scroll: show the finished v1 with all steps stacked.
      root.classList.add('is-static')
      root.style.setProperty('--p', '1')
      return
    }

    const steps = [...root.querySelectorAll<HTMLElement>('.compare__step')]
    const setProgress = (p: number) => {
      root.style.setProperty('--p', p.toFixed(4))
      const idx = Math.min(steps.length - 1, Math.floor(p * steps.length))
      steps.forEach((el, i) => el.classList.toggle('is-active', i === idx))
    }

    const stage = root.querySelector<HTMLElement>('.compare__stage')!
    let pinTop = 0
    let stageH = 0

    // Size the pinned run to the content (not the viewport) so the section
    // sits flush with its neighbours, and keep the scroll distance short.
    const layout = () => {
      stageH = stage.offsetHeight
      pinTop = Math.max(84, Math.round((window.innerHeight - stageH) / 2))
      const run = Math.round(Math.min(window.innerHeight * 0.75, 620))
      stage.style.top = `${pinTop}px`
      root.style.height = `${stageH + run}px`
    }
    layout()

    setProgress(0)
    ScrollTrigger.create({
      trigger: root,
      start: () => `top top+=${pinTop}`,
      end: () => `bottom top+=${pinTop + stageH}`,
      invalidateOnRefresh: true,
      onRefreshInit: layout,
      onUpdate: (self) => setProgress(self.progress),
    })
  })

  // Images can finish loading after first layout; re-measure once they do.
  window.addEventListener('load', () => ScrollTrigger.refresh())
}

const params = new URLSearchParams(window.location.search)
const id = params.get('id') || 'capys-journey'
const project = getProject(id) ?? getProject('capys-journey')!

document.title = `${project.name} · ${SITE.name}`

const root = document.getElementById('app')
if (root) {
  root.innerHTML = project.story ? renderStory(project) : renderSimple(project)
}

window.scrollTo(0, 0)
initPageTransitions()
initReveals()
initFloralParallax()
initCursor()
initLightbox([
  { selector: '.showcase__media img' },
  { selector: '.narrative__figure img' },
  { selector: '.narrative__phones img' },
  { selector: '.experience-visual img' },
  { selector: '.project-simple__hero img' },
  {
    // Slider: expand whichever side is mostly showing.
    selector: '.compare__media',
    pick: (el) => {
      const p = parseFloat(el.closest<HTMLElement>('.compare')?.style.getPropertyValue('--p') || '0')
      return el.querySelector<HTMLImageElement>(p >= 0.5 ? '.compare__img--after' : '.compare__img--before')
    },
  },
])
if (project.story) {
  initCompare()
  initScrollSpy('.toc__item', '.project-section')
  document.querySelectorAll<HTMLAnchorElement>('.toc__item[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href')?.slice(1)
      const target = id ? document.getElementById(id) : null
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    })
  })
}
// Keep the top nav pinned: publish its height for the sidebar offset, and draw
// a hairline under it once content scrolls beneath.
const stickyNav = document.querySelector<HTMLElement>('.site--project .site-nav')
if (stickyNav) {
  const syncNav = () =>
    document.documentElement.style.setProperty('--nav-h', `${stickyNav.offsetHeight}px`)
  const syncStuck = () => stickyNav.classList.toggle('is-stuck', window.scrollY > 4)
  syncNav()
  syncStuck()
  new ResizeObserver(syncNav).observe(stickyNav)
  window.addEventListener('scroll', syncStuck, { passive: true })
}
initGatherDemo()
initFooterMark()
markPageReady()
