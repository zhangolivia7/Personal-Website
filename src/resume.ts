import { SITE } from './lib/projects'
import { initFooterMark, navMarkup, projectFooterMarkup } from './lib/site-chrome'
import { initCursor, initReveals } from './lib/motion'
import { initPageTransitions, markPageReady } from './lib/page-transition'
import './styles/resume.css'

function renderResume() {
  const root = document.getElementById('app')
  if (!root) return

  const pdf = SITE.resumePdf

  root.innerHTML = `
    <div class="site">
      ${navMarkup({ active: 'resume' })}
      <main class="resume-page">
        <header class="resume-page__head" data-reveal>
          <div>
            <p class="section-label">Résumé</p>
            <h1 class="resume-page__title">Olivia Zhang</h1>
          </div>
          <a class="resume-page__download" href="${pdf}" download="Olivia-Zhang-Resume.pdf">
            Download PDF
            <span aria-hidden="true">↓</span>
          </a>
        </header>

        <div class="resume-page__frame" data-reveal style="--reveal-delay: 80ms">
          <iframe
            class="resume-page__embed"
            src="${pdf}#view=FitH&toolbar=0&navpanes=0"
            title="Olivia Zhang résumé"
          ></iframe>
          <p class="resume-page__fallback">
            Can’t see the preview?
            <a href="${pdf}" target="_blank" rel="noopener">Open the PDF</a>
            or
            <a href="${pdf}" download="Olivia-Zhang-Resume.pdf">download it</a>.
          </p>
        </div>
      </main>
      ${projectFooterMarkup()}
    </div>
  `

  document.title = `Résumé · ${SITE.name}`
}

renderResume()
initPageTransitions()
initReveals()
initCursor()
initFooterMark()
markPageReady()
