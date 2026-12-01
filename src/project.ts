import {
  getNextProject,
  getProject,
  SITE,
  type Project,
} from './lib/projects'
import { floralMarkup, navMarkup, projectFooterMarkup } from './lib/site-chrome'
import {
  initCursor,
  initFloralParallax,
  initReveals,
  initScrollSpy,
} from './lib/motion'
import { initPageTransitions, markPageReady } from './lib/page-transition'
import './styles/project.css'

function escapeHtml(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderSimple(project: Project) {
  const next = getNextProject(project.id)
  return `
    <div class="site">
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

function renderStory(project: Project) {
  const story = project.story!
  const next = story.nextId ? getProject(story.nextId) : getNextProject(project.id)

  const toc = [
    { id: 'overview', label: 'Overview' },
    { id: 'experience', label: 'Experience' },
    { id: 'build', label: 'Build' },
    { id: 'takeaways', label: 'Takeaways' },
  ]

  const tocHtml = toc
    .map(
      (item, i) => `
      <a class="toc__item${i === 0 ? ' is-active' : ''}" href="#${item.id}">
        <span class="toc__num">${String(i + 1).padStart(2, '0')}</span>
        <span>${item.label}</span>
      </a>
    `,
    )
    .join('')

  const experiencePoints = story.experience.points
    .map(
      (p) => `
      <div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.body)}</p>
      </div>
    `,
    )
    .join('')

  const buildItems = story.build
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

  const heroInner = `<img src="${story.heroImage}" alt="${escapeHtml(project.name)}" />`
  const liveLink = story.heroEmbed
    ? `<p class="showcase__live"><a class="arrow-link" href="${escapeHtml(story.heroEmbed)}" target="_blank" rel="noopener">View live site <span class="arrow-link__glyph" aria-hidden="true">↗</span></a></p>`
    : ''

  const secondary = story.secondaryImage
    ? `
      <div class="experience-visual">
        <img src="${story.secondaryImage}" alt="" />
      </div>
    `
    : `<div class="experience-visual" style="background:${project.frame}"></div>`

  return `
    <div class="site">
      ${navMarkup({ talkLabel: 'Let’s talk' })}
      <div class="project-layout">
        <aside class="project-side" aria-label="Project navigation">
          <a class="project-back" href="${import.meta.env.BASE_URL}#work">← All work</a>
          <div class="project-identity">
            <p class="project-identity__label">${escapeHtml(story.indexLabel)}</p>
            <h1 class="project-identity__name">${escapeHtml(project.name)}</h1>
            <p class="project-identity__tagline">${escapeHtml(story.tagline)}</p>
          </div>
          <div>
            <p class="toc-label">In this project</p>
            <nav class="toc" aria-label="On this page">${tocHtml}</nav>
          </div>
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
            <div class="showcase__frame" style="--frame: ${project.frame}">
              <div class="showcase__media">${heroInner}</div>
            </div>
            <div class="showcase__caption">
              <span>${escapeHtml(story.heroCaption)}</span>
              <span>01 / Visual</span>
            </div>
            ${liveLink}
          </div>

          <section class="project-section" id="overview" data-reveal>
            <hr class="hairline" />
            <div class="project-section__head">
              <span class="project-section__num">01</span>
              <h2 class="project-section__title">Overview</h2>
            </div>
            <div class="split-2">
              <div>
                <h3>The challenge</h3>
                <p>${escapeHtml(story.overview.challenge)}</p>
              </div>
              <div>
                <h3>The direction</h3>
                <p>${escapeHtml(story.overview.direction)}</p>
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
            <p class="experience-caption">${escapeHtml(story.experience.caption)}</p>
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
              <h3>${escapeHtml(story.takeaway.title)}</h3>
              <p>${escapeHtml(story.takeaway.body)}</p>
            </div>
          </section>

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
if (project.story) {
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
markPageReady()
