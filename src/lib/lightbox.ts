/**
 * Click-to-expand image viewer. The page behind is dimmed and blurred; a click
 * anywhere (or the close button, or Esc) dismisses it.
 *
 * Targets are plain elements. If the target is an <img> it is shown directly;
 * otherwise `pick` (or the first <img> inside) decides which image to show.
 */

type Target = {
  selector: string
  pick?: (el: HTMLElement) => HTMLImageElement | null
}

export function initLightbox(targets: Target[]) {
  let overlay: HTMLDivElement | null = null
  let lastFocus: HTMLElement | null = null
  let closing = false

  const close = () => {
    if (!overlay || closing) return
    closing = true
    const el = overlay
    el.classList.remove('is-open')
    document.documentElement.classList.remove('lightbox-open')
    window.removeEventListener('keydown', onKey)
    window.setTimeout(() => {
      el.remove()
      if (overlay === el) overlay = null
      closing = false
      lastFocus?.focus({ preventScroll: true })
    }, 320)
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close()
  }

  const open = (img: HTMLImageElement, trigger: HTMLElement) => {
    if (overlay) return
    lastFocus = trigger
    overlay = document.createElement('div')
    overlay.className = 'lightbox'
    overlay.setAttribute('role', 'dialog')
    overlay.setAttribute('aria-modal', 'true')
    overlay.setAttribute('aria-label', img.alt || 'Expanded image')
    overlay.innerHTML = `
      <button class="lightbox__close" type="button" aria-label="Close expanded image">
        <span>Close</span>
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      </button>
      <img class="lightbox__img" alt="${img.alt.replace(/"/g, '&quot;')}" />
    `
    const big = overlay.querySelector<HTMLImageElement>('.lightbox__img')!
    big.src = img.currentSrc || img.src

    // Click anywhere, including the image itself, closes.
    overlay.addEventListener('click', close)
    document.body.appendChild(overlay)
    document.documentElement.classList.add('lightbox-open')
    window.addEventListener('keydown', onKey)
    overlay.querySelector<HTMLButtonElement>('.lightbox__close')!.focus({ preventScroll: true })
    // next frame so the transition runs
    requestAnimationFrame(() => requestAnimationFrame(() => overlay?.classList.add('is-open')))
  }

  targets.forEach(({ selector, pick }) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const resolve = () =>
        pick ? pick(el) : el instanceof HTMLImageElement ? el : el.querySelector<HTMLImageElement>('img')

      el.setAttribute('data-zoom', '')
      if (!(el instanceof HTMLImageElement) && !el.matches('a, button')) {
        el.setAttribute('role', 'button')
        el.tabIndex = 0
        el.setAttribute('aria-label', 'Expand image')
      }
      el.addEventListener('click', (e) => {
        const img = resolve()
        if (!img) return
        e.preventDefault()
        open(img, el)
      })
      el.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        const img = resolve()
        if (!img) return
        e.preventDefault()
        open(img, el)
      })
    })
  })
}
