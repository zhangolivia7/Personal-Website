import '../styles/page-transition.css'

function absoluteUrl(href: string) {
  return new URL(href, location.href).href
}

function injectSpeculation(urls: string[]) {
  if (!urls.length) return

  if (!HTMLScriptElement.supports?.('speculationrules')) {
    urls.forEach((href) => {
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.as = 'document'
      link.href = href
      document.head.appendChild(link)
    })
    return
  }

  document.getElementById('tab-speculation')?.remove()

  const script = document.createElement('script')
  script.id = 'tab-speculation'
  script.type = 'speculationrules'
  script.textContent = JSON.stringify({
    prerender: [{ source: 'list', urls, eagerness: 'eager' }],
    prefetch: [{ source: 'list', urls, eagerness: 'eager' }],
  })
  document.head.appendChild(script)
}

function coverNow() {
  document.documentElement.classList.add('is-booting')
}

function reveal() {
  document.documentElement.classList.remove('is-booting')
}

/** Call once the page’s first layout/init is done. */
export function markPageReady() {
  requestAnimationFrame(() => {
    requestAnimationFrame(reveal)
  })
  window.setTimeout(reveal, 400)
}

function isModifiedClick(e: MouseEvent) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0
}

function shouldHandleInternal(a: HTMLAnchorElement) {
  if (!a.href) return false
  if (a.hasAttribute('download') || a.target === '_blank') return false
  if (a.getAttribute('aria-disabled') === 'true') return false

  let url: URL
  try {
    url = new URL(a.href, location.href)
  } catch {
    return false
  }
  if (url.origin !== location.origin) return false

  const samePath =
    url.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '') &&
    url.search === location.search
  // In-page hash only — let the browser handle it.
  if (samePath && url.hash) return false
  if (samePath && !url.hash) return false

  return true
}

const PROJECT_LINK_SELECTOR = 'a.work-card[href], a.more-row[href], a.next-project[href]'
const NAV_LINK_SELECTOR =
  'a.site-nav__brand[href], a.nav-link[href], a.project-back[href], a.project-simple__back[href]'

/**
 * Soft same-origin cover on internal navigations.
 * Project links use explicit assign so the case-study page always loads.
 */
export function initPageTransitions() {
  if (!document.documentElement.classList.contains('is-booting')) {
    coverNow()
  }

  const featured = [
    absoluteUrl('./'),
    absoluteUrl('./project.html?id=capys-journey'),
    absoluteUrl('./project.html?id=bitcamp'),
    absoluteUrl('./project.html?id=gather'),
  ].filter((href) => {
    const a = href.replace(/\/index\.html$/, '/').replace(/\/$/, '')
    const b = location.href.replace(/\/index\.html$/, '/').replace(/\/$/, '')
    return a !== b
  })

  injectSpeculation(featured)

  const warm = (href: string) => {
    try {
      const url = absoluteUrl(href)
      if (!document.querySelector(`link[data-warm="${url}"]`)) {
        const link = document.createElement('link')
        link.rel = 'prefetch'
        link.as = 'document'
        link.href = url
        link.dataset.warm = url
        document.head.appendChild(link)
      }
    } catch {
      /* ignore */
    }
  }

  document
    .querySelectorAll<HTMLAnchorElement>(`${PROJECT_LINK_SELECTOR}, ${NAV_LINK_SELECTOR}`)
    .forEach((a) => {
      if (!shouldHandleInternal(a)) return
      a.addEventListener('pointerenter', () => warm(a.href), { once: true })
      a.addEventListener('focus', () => warm(a.href), { once: true })
    })

  // Selected / listed work → always open the project case-study page.
  document.querySelectorAll<HTMLAnchorElement>(PROJECT_LINK_SELECTOR).forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.defaultPrevented || isModifiedClick(e)) return
      if (!shouldHandleInternal(a)) return

      e.preventDefault()
      coverNow()
      window.location.assign(a.href)
    })
  })

  document.addEventListener(
    'click',
    (e) => {
      if (e.defaultPrevented || isModifiedClick(e)) return
      const a = (e.target as Element | null)?.closest?.(NAV_LINK_SELECTOR) as HTMLAnchorElement | null
      if (!a || !shouldHandleInternal(a)) return
      coverNow()
    },
    true,
  )

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) reveal()
  })
}
