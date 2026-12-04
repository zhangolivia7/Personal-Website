/**
 * Gather product demo — rebuilt from the Figma frame "Moge Tee · Product demo"
 * (file 1qPCTGIB4meLADnPi3tt97, node 5006:2). Four chat stages cross-fade on an
 * 11s loop while the header and stages zoom in on the interesting bits.
 * Motion values live in `styles/gather-demo.css` (verbatim from Figma).
 */

const ASSETS = `${import.meta.env.BASE_URL}redesign/case-gather/demo/`

const PHONE_W = 390
const PHONE_H = 700
const FRAME_PAD = 40

const asset = (name: string) => `${ASSETS}${name}`

const glow = (name: string) =>
  `<img class="gd-av__glow" src="${asset(name)}" alt="" />`

const fill = (name: string) =>
  `<img class="gd-av__fill" src="${asset(name)}" alt="" />`

type Message = {
  name: string
  avatar: string
  text: string
  width: number
  lineHeight: number
  tail: 'a' | 'b'
  cls?: string
  tailLeft?: number
}

function message(m: Message) {
  return `
    <div class="gd-msg${m.cls ? ` ${m.cls}` : ''}">
      <p class="gd-msg__name">${m.name}</p>
      <div class="gd-msg__row">
        <div class="gd-av gd-av--abs">${m.avatar}</div>
        <p class="gd-msg__bubble" style="width:${m.width}px;line-height:${m.lineHeight}px">${m.text}</p>
        <span class="gd-msg__tail"><img src="${asset(`tail-${m.tail}.svg`)}" alt="" /></span>
      </div>
    </div>`
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function calendar() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1)
  const weeks: number[][] = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))

  const week = (row: number[]) =>
    `<div class="gd-cal__row">${row
      .map((d) =>
        d === 5
          ? `<span class="gd-cal__cell gd-cal__cell--picked"><span class="gd-cal__day">${d}</span></span>`
          : `<span class="gd-cal__cell"><span class="gd-cal__day">${d}</span></span>`,
      )
      .join('')}</div>`

  return `
    <div class="gd-cal">
      <div class="gd-cal__inner">
        <div class="gd-cal__head">
          <span class="gd-cal__nav"><img src="${asset('chevron-left.svg')}" alt="" /></span>
          <p class="gd-cal__title">June 2025</p>
          <span class="gd-cal__nav"><img src="${asset('chevron-right.svg')}" alt="" /></span>
        </div>
        <div class="gd-cal__grid">
          <div class="gd-cal__row">${WEEKDAYS.map((d) => `<span class="gd-cal__cell gd-cal__cell--dow">${d}</span>`).join('')}</div>
          ${weeks.map(week).join('')}
        </div>
      </div>
    </div>`
}

const photo = (cls: string) => `
  <div class="gd-photo ${cls}">
    <img class="gd-photo__bg" src="${asset('deal-bg.jpg')}" alt="" />
    <img class="gd-photo__img" src="${asset('deal-photo.jpg')}" alt="" />
  </div>`

export function gatherDemoMarkup({ pad = FRAME_PAD }: { pad?: number } = {}) {
  const minji = message({
    name: 'Minji',
    avatar: glow('avatar-minji.png'),
    text: 'Me too! Suggestions?',
    width: 194,
    lineHeight: 24,
    tail: 'a',
  })

  const brian = message({
    name: 'Brian',
    avatar: glow('avatar-minji.png') + glow('avatar-brian.png'),
    text: 'I’m up for wtv, as long as it’s yummy!',
    width: 297,
    lineHeight: 23,
    tail: 'a',
    cls: 'gd-msg--brian',
  })

  const poll = message({
    name: 'Concierge',
    avatar: glow('ring-concierge.svg') + glow('avatar-concierge.png'),
    text: 'How about a quick poll to decide?',
    width: 285,
    lineHeight: 23,
    tail: 'a',
    cls: 'gd-msg--poll',
  })

  return `
    <div class="gd" data-pad="${pad}" role="img" aria-label="Animated Gather demo: friends plan a group hangout, Concierge suggests Moge Tee with a 20% group offer, the group picks a date and time, and the plan is confirmed.">
      <div class="gd__scale" aria-hidden="true">
        <div class="gd-phone">
          <div class="gd-head">
            <p class="gd-head__title">Saturday Dinner Squad</p>
            <p class="gd-head__sub">3 members • Today</p>
          </div>

          <div class="gd-stages">
            <div class="gd-stage gd-stage--1">
              ${minji}
              ${brian}
              ${poll}
            </div>

            <div class="gd-stage gd-stage--2">
              <div class="gd-msg gd-msg--wide">
                <p class="gd-msg__name">Concierge</p>
                <div class="gd-concierge">
                  <div class="gd-av">
                    <img class="gd-av__glow" src="${asset('ring-concierge-b.svg')}" alt="" />
                    ${fill('avatar-concierge-mark.png')}
                  </div>
                  <div class="gd-chat">
                    <span class="gd-chat__bubble"></span>
                    <span class="gd-msg__tail gd-chat__tail"><img src="${asset('tail-b.svg')}" alt="" /></span>
                    <p class="gd-chat__text">Moge Tee it is! I’ve found a great offer for us!</p>
                  </div>
                </div>
              </div>

              <div class="gd-deal">
                ${photo('gd-photo--deal')}
                <div class="gd-deal__body">
                  <p class="gd-deal__title">20% off group order at Moge Tee</p>
                  <div class="gd-deal__row">
                    <div class="gd-deal__copy">
                      <p>Enjoy a delicious bubble tea with a special discount for groups.</p>
                      <p class="gd-deal__expires">Expires in 2h 30m</p>
                    </div>
                    <span class="gd-deal__cta">Accept Plan</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="gd-stage gd-stage--3">
              <p class="gd-eyebrow">Saturday Dinner Squad is going to...</p>
              <p class="gd-place">Moge Tee</p>
              ${calendar()}
              <div class="gd-time">
                <p class="gd-time__label">Time</p>
                <p class="gd-time__value">Thursday, June 5th · 7:15 pm</p>
              </div>
              <span class="gd-btn gd-btn--confirm">Confirm</span>
            </div>

            <div class="gd-stage gd-stage--4">
              <div class="gd-confirm">
                ${photo('gd-photo--confirm')}
                <p class="gd-eyebrow">Saturday Dinner Squad is going to...</p>
                <p class="gd-place">Moge Tee</p>
                <div class="gd-when">
                  <p>Thursday, June 5th</p>
                  <p>7:15 pm</p>
                </div>
                <p class="gd-address">8150 Baltimore Ave, College Park, MD</p>
                <p class="gd-perk">Group discount activated!</p>
                <span class="gd-btn gd-btn--ok">OK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`
}

/** Fit the fixed-size phone inside its frame, and only run while on screen. */
export function initGatherDemo(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.gd').forEach((el) => {
    const pad = Number(el.dataset.pad ?? FRAME_PAD)
    const fit = () => {
      const scale = Math.min(
        1,
        (el.clientWidth - pad * 2) / PHONE_W,
        (el.clientHeight - pad * 2) / PHONE_H,
      )
      el.style.setProperty('--gd-scale', String(Math.max(0.15, scale)))
    }
    fit()
    new ResizeObserver(fit).observe(el)

    new IntersectionObserver((entries) => {
      el.classList.toggle('is-live', entries.some((e) => e.isIntersecting))
    }).observe(el)
  })
}
