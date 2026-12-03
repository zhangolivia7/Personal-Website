import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

gsap.registerPlugin(ScrollTrigger)

let smoothScroll: Lenis | null = null

/** Winston-style smooth wheel; keeps ScrollTrigger in sync. */
export function initSmoothScroll() {
  if (reduce) return null

  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  smoothScroll = lenis
  return lenis
}

/**
 * Name shrinks into the nav. Hero bg stays pinned while the work
 * section rises over it until it meets “works”; description exits
 * during that rise. After they meet, the page free-scrolls with
 * works docked as the section header.
 */
export function initSectionHandoff(root: ParentNode = document) {
  const site = root.querySelector<HTMLElement>('.site')
  const screen = root.querySelector<HTMLElement>('.home-screen')
  const work = root.querySelector<HTMLElement>('.home-work')
  const nav = root.querySelector<HTMLElement>('.site-nav')
  if (!screen || !work || !nav) return

  site?.classList.add('site--home')

  const brand = root.querySelector<HTMLElement>('.site-nav__brand')
  const title = root.querySelector<HTMLElement>('.home-hero__title')
  const identity = root.querySelector<HTMLElement>('.home-hero__identity')
  const about = root.querySelector<HTMLElement>('.hero-about')
  const heroLead = root.querySelector<HTMLElement>('.hero-lead')
  const works = root.querySelector<HTMLElement>('.hero-works')
  const worksAnchor = root.querySelector<HTMLElement>('.hero-works-anchor')
  const worksHead = work.querySelector<HTMLElement>('.home-work__head')
  const worksSlot = work.querySelector<HTMLElement>('.home-work__works-slot')
  const backdrop = root.querySelector<HTMLElement>('.site-nav__backdrop')
  const aboutLines = [...(about?.querySelectorAll<HTMLElement>('.hero-about__line') ?? [])]
  const aboutToggle = about?.querySelector<HTMLElement>('.hero-about__toggle')
  const cards = [...work.querySelectorAll<HTMLElement>('.work-card')]
  const workCount = work.querySelector<HTMLElement>('.section-count')

  if (reduce) {
    work.classList.add('is-in')
    if (brand) gsap.set(brand, { opacity: 1 })
    return
  }

  // Lift the name into the fixed nav stacking context
  if (title && title.parentElement !== nav) {
    nav.appendChild(title)
  }

  if (brand) gsap.set(brand, { opacity: 0 })
  if (backdrop) gsap.set(backdrop, { opacity: 0 })

  let nameAnchor = { left: 0, top: 0 }
  let nameStart = 96
  let nameEnd = 19
  let nameEndLineHeight = 1.45
  let leadHome: HTMLElement | null = null
  let leadPh: HTMLElement | null = null
  let leadStart = { top: 0, left: 0, width: 0 }
  let leadFloating = false
  let handoffDone = false
  let handoffST: ScrollTrigger | null = null
  let settleRaf = 0
  let snapping = false
  let hasSnappedDown = false

  /** Sticky line just under the shrunk nav name — where works locks. */
  const stickyTop = () => {
    const navH = nav.getBoundingClientRect().height
    return Math.max(64, Math.round(navH + 4))
  }

  const ensureTitlePh = () => {
    if (!identity) return null
    let ph = identity.querySelector<HTMLElement>('.home-hero__title-ph')
    if (!ph) {
      ph = document.createElement('div')
      ph.className = 'home-hero__title-ph'
      ph.setAttribute('aria-hidden', 'true')
      identity.appendChild(ph)
    }
    return ph
  }

  const captureName = () => {
    if (!title || !brand) return
    const ph = ensureTitlePh()
    const navRect = nav.getBoundingClientRect()
    const b = brand.getBoundingClientRect()
    const brandStyle = getComputedStyle(brand)
    nameAnchor = { left: b.left - navRect.left, top: b.top - navRect.top }
    nameEnd = parseFloat(brandStyle.fontSize) || 19
    const brandLh = parseFloat(brandStyle.lineHeight)
    nameEndLineHeight = Number.isFinite(brandLh) ? brandLh / nameEnd : 1.45

    gsap.set(title, {
      clearProps:
        'transform,left,top,position,width,margin,zIndex,scale,fontSize,letterSpacing,lineHeight,filter',
    })
    gsap.set(title, { fontSize: '' })
    let size = parseFloat(getComputedStyle(title).fontSize) || 96
    if (size < 40) size = 96
    gsap.set(title, { fontSize: size })
    nameStart = parseFloat(getComputedStyle(title).fontSize) || size

    gsap.set(title, {
      position: 'absolute',
      left: nameAnchor.left,
      top: nameAnchor.top,
      width: 'auto',
      maxWidth: 'min(92vw, 920px)',
      margin: 0,
      zIndex: 5,
      fontWeight: 500,
      transformOrigin: '0% 0%',
      pointerEvents: 'none',
      fontSize: nameStart,
    })

    if (ph && identity) {
      // Compare in document space (at scrollY = 0) so refreshing while scrolled
      // never inflates the placeholder by window.scrollY.
      const nameBottomAtTop =
        navRect.top + nameAnchor.top + title.getBoundingClientRect().height
      const identityDocTop = identity.getBoundingClientRect().top + window.scrollY
      ph.style.height = `${Math.max(8, Math.round(nameBottomAtTop - identityDocTop + 6))}px`
      ph.style.width = '100%'
    }
  }

  const dockWorks = () => {
    if (!works || !worksSlot || works.classList.contains('is-docked')) return
    // FLIP so reparenting into the section head doesn’t hitch
    const from = works.getBoundingClientRect()
    works.classList.add('is-docked')
    worksSlot.appendChild(works)
    gsap.set(works, {
      clearProps: 'left,top,zIndex,position,margin',
      position: 'relative',
      x: 0,
      y: 0,
    })
    const to = works.getBoundingClientRect()
    const dx = from.left - to.left
    const dy = from.top - to.top
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      gsap.fromTo(
        works,
        { x: dx, y: dy },
        { x: 0, y: 0, duration: 0.4, ease: 'power3.out', overwrite: true },
      )
    }
    if (workCount) gsap.to(workCount, { opacity: 1, duration: 0.35, ease: 'power2.out' })
    worksSlot.classList.remove('is-vacant')
  }

  const undockWorks = () => {
    if (!works || !worksAnchor || !works.classList.contains('is-docked')) return
    const from = works.getBoundingClientRect()
    works.classList.remove('is-docked')
    worksAnchor.appendChild(works)
    gsap.set(works, { clearProps: 'left,top,x,y,transform,position,margin,zIndex' })
    const to = works.getBoundingClientRect()
    const dx = from.left - to.left
    const dy = from.top - to.top
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      gsap.fromTo(
        works,
        { x: dx, y: dy },
        { x: 0, y: 0, duration: 0.3, ease: 'power2.out', overwrite: true },
      )
    }
    worksSlot?.classList.add('is-vacant')
  }

  const syncSlot = () => {
    if (!works || !worksSlot) return
    const h = works.getBoundingClientRect().height
    worksSlot.style.minHeight = `${Math.round(h)}px`
    // Match State B's exact worksTop -> work-grid distance (heroLead height + 26px)
    // so transitioning at the end of the snap has 0px jump on works or the cards.
    if (worksHead && heroLead && !handoffDone) {
      const leadH = heroLead.getBoundingClientRect().height
      if (leadH > 0) {
        worksHead.style.minHeight = `${Math.round(leadH + 26)}px`
        worksHead.style.marginBottom = '0px'
      }
    }
    if (worksAnchor && !works.classList.contains('is-docked')) {
      const r = works.getBoundingClientRect()
      worksAnchor.style.width = `${Math.round(r.width)}px`
      worksAnchor.style.height = `${Math.round(r.height)}px`
    }
  }

  captureName()
  syncSlot()
  if (heroLead) {
    const r = heroLead.getBoundingClientRect()
    leadStart = {
      top: Math.round(r.top),
      left: Math.round(r.left),
      width: Math.round(r.width),
    }
  }
  window.setTimeout(() => {
    if (window.scrollY < 12) {
      captureName()
      syncSlot()
      if (heroLead) {
        // Intro layout settled — re-float so works sits tight under the typed name
        if (leadFloating) settleLead()
        captureName()
        const r = heroLead.getBoundingClientRect()
        leadStart = {
          top: Math.round(r.top),
          left: Math.round(r.left),
          width: Math.round(r.width),
        }
        // Re-float at the tightened position if the hero pin is already active
        if (screen.getBoundingClientRect().top <= 0) floatLead()
      }
      ScrollTrigger.refresh()
    }
  }, 1850)

  ScrollTrigger.addEventListener('refreshInit', () => {
    if (window.scrollY < 40 && !works?.classList.contains('is-docked')) undockWorks()
    captureName()
  })

  if (workCount) gsap.set(workCount, { opacity: 0 })

  // ——— Hero bg stays put; work section rises over it until it hits works ———
  // Lift the lead onto the body so it paints above the rising section
  // (without a second ScrollTrigger pin fighting the hero pin).
  const ensureLeadPh = () => {
    if (!heroLead || leadPh) return leadPh
    leadPh = document.createElement('div')
    leadPh.className = 'hero-lead-ph'
    leadPh.setAttribute('aria-hidden', 'true')
    heroLead.parentElement?.insertBefore(leadPh, heroLead)
    return leadPh
  }

  const floatLead = () => {
    if (!heroLead || leadFloating || works?.classList.contains('is-docked')) return
    const r = heroLead.getBoundingClientRect()
    leadStart = {
      top: Math.round(r.top),
      left: Math.round(r.left),
      width: Math.round(r.width),
    }
    const ph = ensureLeadPh()
    if (ph) {
      ph.style.height = `${Math.round(r.height)}px`
      ph.style.width = `${leadStart.width}px`
    }
    leadHome = heroLead.parentElement
    document.body.appendChild(heroLead)
    gsap.set(heroLead, {
      position: 'fixed',
      top: leadStart.top,
      left: leadStart.left,
      width: leadStart.width,
      zIndex: 40,
      margin: 0,
    })
    leadFloating = true
  }

  const settleLead = () => {
    if (!heroLead || !leadFloating) return
    if (leadHome) leadHome.insertBefore(heroLead, leadPh)
    if (leadPh) {
      leadPh.remove()
      leadPh = null
    }
    gsap.set(heroLead, {
      clearProps: 'position,top,left,width,zIndex,margin,transform',
    })
    leadFloating = false
  }

  /** Scroll Y where the works slot meets the floated “works” label. */
  const dockY = () => {
    const el = worksSlot || work
    const top = el.getBoundingClientRect().top + window.scrollY
    return Math.max(0, Math.round(top - stickyTop()))
  }

  const showHeroLead = () => {
    if (worksAnchor) {
      gsap.set(worksAnchor, { visibility: 'visible', pointerEvents: 'auto' })
    }
    if (about) {
      gsap.set(about, { visibility: 'visible' })
    }
  }

  const hideHeroLeadChrome = () => {
    if (worksAnchor) {
      gsap.set(worksAnchor, { visibility: 'hidden', pointerEvents: 'none' })
    }
    if (about) gsap.set(about, { visibility: 'hidden' })
  }

  const syncSlotVisibility = () => {
    if (!worksSlot) return
    worksSlot.classList.toggle('is-vacant', !worksSlot.childElementCount)
  }

  /**
   * After the first snap completes:
   * - Remove the full-screen cover pin so `.home-screen` collapses to just the
   *   header (name + works + description) with `.home-work` (cards + More works)
   *   sitting right underneath.
   * - Keep `works` inside `.hero-lead` and hide the duplicate `.home-work__head`.
   * - Wire a single smooth scrubbed timeline over `0 -> parkY` so:
   *   - Right now (at `parkY`): small name in nav, description faded, works + cards in view.
   *   - Scrolling back up to `0`: name grows, description fades back in, and the
   *     cards sit right underneath works + description.
   */
  const markHandoffSeen = () => {
    if (handoffDone) return
    handoffDone = true
    snapping = false

    const prevScrollY = window.scrollY
    const prevDockY = dockY()

    // Tear down the full-viewport cover pin
    handoffST?.kill(false)
    handoffST = null
    handoffTl.kill()

    const spacer = screen.parentElement
    if (spacer?.classList.contains('pin-spacer')) {
      spacer.parentElement?.insertBefore(screen, spacer)
      spacer.remove()
    }
    gsap.set(screen, {
      clearProps: 'transform,top,left,width,height,minHeight,overflow,position,margin,padding,zIndex',
    })

    // Return works & lead cleanly into the hero flow (no FLIP jump)
    settleLead()
    if (works && worksAnchor && works.classList.contains('is-docked')) {
      works.classList.remove('is-docked')
      worksAnchor.appendChild(works)
      gsap.set(works, { clearProps: 'left,top,x,y,transform,position,margin,zIndex' })
    }
    showHeroLead()
    if (work) work.style.marginTop = ''
    if (workCount) gsap.set(workCount, { opacity: 0 })

    // Switch layout: hero is now content-sized, cards sit right below hero-lead
    site?.classList.add('site--handoff-seen')
    syncSlotVisibility()

    // Measure where hero-lead sits at scrollY=0 so we park works at the
    // exact same stickyTop() pixel with 0px shift.
    const leadDocTop = heroLead
      ? heroLead.getBoundingClientRect().top + window.scrollY
      : 150
    const parkY = Math.max(1, Math.round(leadDocTop - stickyTop()))

    // Single smooth scrubbed timeline for revisiting top <-> works
    const revisitTl = gsap.timeline({
      scrollTrigger: {
        start: 0,
        end: () => {
          const t = heroLead
            ? heroLead.getBoundingClientRect().top + window.scrollY
            : leadDocTop
          return Math.max(1, Math.round(t - stickyTop()))
        },
        scrub: true,
        invalidateOnRefresh: true,
      },
    })

    if (title) {
      revisitTl.fromTo(
        title,
        {
          left: () => nameAnchor.left,
          top: () => nameAnchor.top,
          fontSize: () => nameStart,
          letterSpacing: '-0.07em',
          lineHeight: 0.9,
        },
        {
          left: () => nameAnchor.left,
          top: () => nameAnchor.top,
          fontSize: () => nameEnd,
          letterSpacing: '-0.02em',
          lineHeight: () => nameEndLineHeight,
          ease: 'none',
          duration: 1,
        },
        0,
      )
    }

    if (backdrop) {
      revisitTl.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, ease: 'none', duration: 0.7 },
        0,
      )
    }

    if (aboutLines.length) {
      aboutLines.forEach((line, i) => {
        revisitTl.fromTo(
          line,
          { opacity: 1, y: 0, x: 0, filter: 'blur(0px)' },
          {
            opacity: 0,
            y: -14 - i * 6,
            x: 4 + i * 4,
            filter: 'blur(10px)',
            ease: 'none',
            duration: 0.85,
          },
          0.05 + i * 0.04,
        )
      })
    } else if (about) {
      revisitTl.fromTo(
        about,
        { opacity: 1, y: 0, filter: 'blur(0px)' },
        { opacity: 0, y: -16, filter: 'blur(10px)', ease: 'none', duration: 0.85 },
        0.05,
      )
    }

    if (aboutToggle) {
      revisitTl.fromTo(
        aboutToggle,
        { opacity: 1, scale: 1, rotate: 0 },
        { opacity: 0, scale: 0.5, rotate: 60, ease: 'none', duration: 0.65 },
        0.08,
      )
    }

    // Park at revisitTl's exact end (+ any overshoot past the dock) so the
    // title is always fully at nav size (19px) with zero jump.
    const overshoot = Math.max(0, Math.round(prevScrollY - prevDockY))
    ScrollTrigger.refresh()
    const finalParkY = Math.round(revisitTl.scrollTrigger?.end ?? parkY)
    const targetY = finalParkY + overshoot
    if (smoothScroll) {
      smoothScroll.scrollTo(targetY, { immediate: true, force: true })
    } else {
      window.scrollTo(0, targetY)
    }
    ScrollTrigger.update()
  }

  const restoreHeroFromDock = () => {
    if (settleRaf) cancelAnimationFrame(settleRaf)
    if (handoffDone) return
    showHeroLead()
    undockWorks()
    syncSlotVisibility()
    if (workCount) gsap.set(workCount, { opacity: 0 })
    floatLead()
    syncSlot()
  }

  const snapToDock = () => {
    if (snapping || hasSnappedDown || works?.classList.contains('is-docked')) return
    const y = dockY()
    if (window.scrollY >= y - 2) {
      hasSnappedDown = true
      dockWorks()
      hideHeroLeadChrome()
      settleLead()
      syncSlotVisibility()
      markHandoffSeen()
      return
    }
    snapping = true
    hasSnappedDown = true
    const done = () => {
      snapping = false
      markHandoffSeen()
    }
    // One continuous scroll drives name + description + section rise together.
    // `lock: true` prevents trackpad momentum from cancelling the snap before onComplete.
    if (smoothScroll) {
      smoothScroll.scrollTo(y, {
        duration: 1.0,
        lock: true,
        // Soft settle into the dock — avoid a hard stop at the end
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        onComplete: done,
      })
    } else {
      const start = window.scrollY
      const delta = y - start
      gsap.to(
        { t: 0 },
        {
          t: 1,
          duration: 1.0,
          ease: 'power4.out',
          onUpdate() {
            const v = (this.targets()[0] as { t: number }).t
            window.scrollTo(0, start + delta * v)
          },
          onComplete: done,
        },
      )
    }
    // Safety net: if anything ever interrupts the snap, still finish the transition
    window.setTimeout(() => {
      if (!handoffDone && window.scrollY >= dockY() - 24) {
        done()
      } else {
        snapping = false
      }
    }, 1250)
  }

  // First downward intent from the (full) hero → one snap for the whole handoff.
  // After handoff-seen, the distance is short so normal scrub is enough.
  const onSnapIntent = (deltaY: number) => {
    if (handoffDone) return
    if (deltaY <= 0) return
    if (hasSnappedDown || snapping) return
    if (window.scrollY > dockY() - 8) {
      hasSnappedDown = true
      dockWorks()
      hideHeroLeadChrome()
      settleLead()
      syncSlotVisibility()
      markHandoffSeen()
      return
    }
    snapToDock()
  }

  window.addEventListener(
    'wheel',
    (e) => {
      onSnapIntent(e.deltaY)
    },
    { passive: true },
  )

  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        onSnapIntent(1)
      }
    },
    { passive: true },
  )

  let touchY = 0
  window.addEventListener(
    'touchstart',
    (e) => {
      touchY = e.touches[0]?.clientY ?? 0
    },
    { passive: true },
  )
  window.addEventListener(
    'touchmove',
    (e) => {
      const y = e.touches[0]?.clientY ?? touchY
      onSnapIntent(touchY - y)
      touchY = y
    },
    { passive: true },
  )

  // One scrubbed timeline: name shrink + description exit + lead rise
  // all share the same scroll range as the pinned hero → dock.
  // End when the works *slot* meets the floated label so reparenting doesn’t jump.
  // After first visit, hero becomes content-sized so scrolling back up restores
  // name + works + description with the cards sitting right underneath.
  const handoffTl = gsap.timeline({
    scrollTrigger: {
      trigger: screen,
      start: 'top top',
      endTrigger: worksSlot || work,
      end: () => `top top+=${stickyTop()}`,
      // Exact 1:1 lockstep with Lenis’s ease-out so nothing lags or snaps at settle
      scrub: true,
      pin: true,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => {
        if (handoffDone) return
        if (self.isActive) {
          showHeroLead()
          if (!works?.classList.contains('is-docked')) floatLead()
        } else if (self.direction === -1) {
          settleLead()
        }
      },
      onEnterBack: () => {
        if (handoffDone) return
        hasSnappedDown = false
        restoreHeroFromDock()
      },
      onUpdate: (self) => {
        if (handoffDone || !self.isActive) return
        if (works?.classList.contains('is-docked')) return
        if (!leadFloating) floatLead()
        if (!leadFloating || !heroLead) return
        const top = gsap.utils.interpolate(leadStart.top, stickyTop(), self.progress)
        gsap.set(heroLead, { top })
      },
      onLeave: () => {
        if (handoffDone) return
        hasSnappedDown = true
        // During a snap, keep works floated at stickyTop() with no FLIP jump;
        // onComplete calls markHandoffSeen() to settle seamlessly at the exact pixel.
        if (snapping) {
          if (heroLead && leadFloating) gsap.set(heroLead, { top: stickyTop() })
          return
        }
        markHandoffSeen()
      },
      onRefresh: (self) => {
        if (handoffDone) return
        syncSlot()
        syncSlotVisibility()
        if (self.isActive && !works?.classList.contains('is-docked')) {
          showHeroLead()
          floatLead()
        } else if (window.scrollY < 40 && !works?.classList.contains('is-docked')) {
          showHeroLead()
        }
      },
    },
  })

  handoffST = handoffTl.scrollTrigger ?? null

  if (title) {
    handoffTl.fromTo(
      title,
      {
        left: () => nameAnchor.left,
        top: () => nameAnchor.top,
        fontSize: () => nameStart,
        letterSpacing: '-0.07em',
        lineHeight: 0.9,
      },
      {
        left: () => nameAnchor.left,
        top: () => nameAnchor.top,
        fontSize: () => nameEnd,
        letterSpacing: '-0.02em',
        lineHeight: () => nameEndLineHeight,
        ease: 'none',
        duration: 1,
      },
      0,
    )
  }

  if (backdrop) {
    handoffTl.fromTo(
      backdrop,
      { opacity: 0 },
      { opacity: 1, ease: 'none', duration: 0.55 },
      0,
    )
  }

  if (aboutLines.length) {
    aboutLines.forEach((line, i) => {
      handoffTl.fromTo(
        line,
        { opacity: 1, y: 0, filter: 'blur(0px)', x: 0 },
        {
          opacity: 0,
          y: -20 - i * 10,
          x: 6 + i * 6,
          filter: 'blur(14px)',
          ease: 'none',
          duration: 0.7,
          immediateRender: false,
        },
        0.05 + i * 0.04,
      )
    })
  } else if (about) {
    handoffTl.fromTo(
      about,
      { opacity: 1, filter: 'blur(0px)', y: 0 },
      {
        opacity: 0,
        filter: 'blur(14px)',
        y: -24,
        ease: 'none',
        duration: 0.75,
        immediateRender: false,
      },
      0.05,
    )
  }

  if (aboutToggle) {
    handoffTl.fromTo(
      aboutToggle,
      { opacity: 1, scale: 1, rotate: 0 },
      {
        opacity: 0,
        scale: 0.45,
        rotate: 80,
        ease: 'none',
        duration: 0.55,
        immediateRender: false,
      },
      0.08,
    )
  }

  // Keep card reveal subtle so it doesn't fight the smooth rise into place
  gsap.set(cards, { opacity: 0, y: 18 })

  const enter = () => {
    if (work.classList.contains('is-in')) return
    work.classList.add('is-in')

    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: 'power2.out',
    })
  }

  // Cards fade in right as the section enters the bottom of the viewport
  ScrollTrigger.create({
    trigger: work,
    start: 'top 98%',
    once: true,
    onEnter: enter,
  })

  requestAnimationFrame(() => {
    if (work.getBoundingClientRect().top < window.innerHeight * 0.92) enter()
  })
}

export function initReveals(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  if (!nodes.length) return

  if (reduce) {
    nodes.forEach((el) => el.classList.add('is-in'))
    return
  }

  const reveal = (el: Element) => el.classList.add('is-in')

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        reveal(entry.target)
        io.unobserve(entry.target)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
  )

  nodes.forEach((el, i) => {
    if (!el.style.getPropertyValue('--reveal-delay')) {
      el.style.setProperty('--reveal-delay', `${Math.min(i * 60, 240)}ms`)
    }

    // Above-the-fold content should not wait on a later IO tick.
    const rect = el.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (inView) {
      requestAnimationFrame(() => reveal(el))
    } else {
      io.observe(el)
    }
  })
}

export function initFloralParallax(selector = '.floral') {
  if (reduce) return
  const florals = [...document.querySelectorAll<HTMLElement>(selector)]
  if (!florals.length) return

  let mx = 0
  let my = 0
  let sx = 0
  let sy = 0
  let scrollY = window.scrollY
  let raf = 0

  const tick = () => {
    sx += (mx - sx) * 0.08
    sy += (my - sy) * 0.08
    const drift = (window.scrollY - scrollY) * 0.02
    florals.forEach((el, i) => {
      const depth = 10 + i * 6
      el.style.transform = `translate3d(${sx * depth}px, ${sy * depth + drift}px, 0)`
    })
    raf = requestAnimationFrame(tick)
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    },
    { passive: true },
  )

  window.addEventListener(
    'scroll',
    () => {
      scrollY = window.scrollY
    },
    { passive: true },
  )

  raf = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(raf)
}

export function initCursor() {
  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const HOVER_SEL = 'a, button, [role="button"], .work-card, .more-row, .toc__item, .next-project, [data-zoom]'
  const dot = document.createElement('div')
  dot.className = 'cursor-dot'
  document.body.appendChild(dot)
  document.documentElement.classList.add('has-custom-cursor')

  const updateHover = (target: EventTarget | null) => {
    const el = target instanceof Element ? target : null
    dot.classList.toggle('is-hover', Boolean(el?.closest(HOVER_SEL)))
  }

  const onMove = (e: PointerEvent) => {
    dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    if (!dot.classList.contains('is-on')) dot.classList.add('is-on')
    updateHover(e.target)
  }

  const onDown = () => dot.classList.add('is-down')
  const onUp = () => dot.classList.remove('is-down')
  const onLeave = () => {
    dot.classList.remove('is-on', 'is-hover', 'is-down')
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown, { passive: true })
  window.addEventListener('pointerup', onUp, { passive: true })
  document.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)

  return () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('blur', onLeave)
    document.documentElement.classList.remove('has-custom-cursor')
    dot.remove()
  }
}

export function initScrollSpy(navSelector: string, sectionSelector: string) {
  const links = [...document.querySelectorAll<HTMLAnchorElement>(navSelector)]
  const sections = [...document.querySelectorAll<HTMLElement>(sectionSelector)]
  if (!links.length || !sections.length) return

  const map = new Map(
    links.map((a) => [a.getAttribute('href')?.replace('#', '') ?? '', a]),
  )

  const setActive = (id: string) => {
    links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`))
  }

  // Track every section currently in the band, not just the ones that changed
  // in this batch, so the active link follows the section still on screen.
  const visibleRatios = new Map<string, number>()

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) visibleRatios.set(e.target.id, e.intersectionRatio)
        else visibleRatios.delete(e.target.id)
      })
      let bestId = ''
      let bestRatio = -1
      visibleRatios.forEach((ratio, id) => {
        if (ratio > bestRatio && map.has(id)) {
          bestId = id
          bestRatio = ratio
        }
      })
      if (bestId) setActive(bestId)
    },
    // Include 0 so very tall sections (e.g. the pinned before/after) still register
    { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.35, 0.6] },
  )

  sections.forEach((s) => io.observe(s))
}
