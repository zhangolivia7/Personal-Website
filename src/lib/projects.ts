const BASE = import.meta.env.BASE_URL

export type CaseExperiencePoint = {
  title: string
  body: string
}

export type CaseBuildItem = {
  label: string
  title: string
  body: string
}

export type StoryItem = {
  label: string
  title: string
  body: string
}

export type StoryFigure = {
  src: string
  alt: string
  caption: string
}

export type StoryBlock =
  | { type: 'text'; text: string }
  | { type: 'items'; items: StoryItem[] }
  | { type: 'figure'; src: string; alt: string; caption: string }
  | { type: 'stats'; stats: { value: string; label: string }[] }
  | { type: 'quote'; text: string; attribution: string }
  | {
      type: 'compare'
      before: StoryFigure
      after: StoryFigure
      steps: { title: string; body: string }[]
    }

export type StorySection = {
  id: string
  title: string
  blocks: StoryBlock[]
}

export type CaseStory = {
  indexLabel: string
  tagline: string
  kicker: string
  headline: [string, string]
  summary: string
  roleLines: string[]
  stackLines: string[]
  heroImage: string
  heroCaption: string
  heroEmbed?: string
  secondaryImage?: string
  secondaryCaption?: string
  /** Narrative layout. When set, the page renders these sections instead of the legacy blocks. */
  sections?: StorySection[]
  overview?: { challenge: string; direction: string }
  experience?: {
    points: CaseExperiencePoint[]
    caption: string
  }
  build?: CaseBuildItem[]
  takeaway?: { title: string; body: string }
  nextId?: string
}

export type Project = {
  id: string
  name: string
  timeline: string
  /** Short display year for lists, e.g. "2024" or "2024–25" */
  year: string
  role: string
  hook: string
  disciplines: string
  cardImage: string
  accent: string
  frame: string
  featured?: boolean
  story?: CaseStory
}

export const SITE = {
  name: 'Olivia Zhang',
  nameLower: 'olivia zhang',
  email: 'mailto:zhangolivia7@gmail.com',
  resume: `${BASE}resume/`,
  resumePdf: `${BASE}assets/resume.pdf`,
  github: 'https://github.com/zhangolivia7',
  linkedin: 'https://www.linkedin.com/in/oliviaszhang',
  year: 2026,
}

export const PROJECTS: Project[] = [
  {
    id: 'capys-journey',
    name: "Capy's Journey",
    timeline: 'Summer 2025 – Present',
    year: '2025',
    role: 'Co-founder & CPTO',
    hook: 'Building better screen time for kids. Gamified mindfulness backed by Rocket Money, working with schools and clinics.',
    disciplines: 'Product design · Full-stack',
    cardImage: `${BASE}redesign/work-capy-card.png`,
    accent: '#526448',
    frame: '#e8ecdf',
    featured: true,
    story: {
      indexLabel: 'PERSONAL PROJECT / 01',
      tagline: 'Better screen time,\nbuilt with care.',
      kicker: 'PRODUCT DESIGN × ENGINEERING',
      headline: ['Mindfulness for kids,', 'built like a game.'],
      summary:
        'A mindfulness app for kids that rewards practice over grinding. From a cold DM to the App Store, and now expanding into clinics and classrooms.',
      roleLines: ['Co-founder & CPTO', 'Product · Engineering'],
      stackLines: ['Unity / C#', 'Firebase · Next.js'],
      heroImage: `${BASE}redesign/case-capy/hero.png`,
      heroCaption: 'The world map',
      secondaryImage: `${BASE}redesign/case-capy/carousel-world.png`,
      secondaryCaption: 'Regions, lessons, and carrot rewards — synced through Firestore.',
      sections: [
        {
          id: 'origin',
          title: 'Origin',
          blocks: [
            {
              type: 'text',
              text: 'It started with a cold DM on LinkedIn from a neuroscience student at UMD who was building a mindfulness app for kids. At the time, I didn’t even know what mindfulness was. But I quickly realized how important it is for people as a whole, especially the younger generation. There were plenty of mental health and mindfulness resources for adults, but almost nothing for kids. So why not start early?',
            },
          ],
        },
        {
          id: 'design',
          title: 'From sketch to v1',
          blocks: [
            {
              type: 'compare',
              before: {
                src: `${BASE}redesign/case-capy/journey-sketches.png`,
                alt: 'Hand-drawn sketches of the Capy’s Journey screens',
                caption: 'Sketch',
              },
              after: {
                src: `${BASE}redesign/case-capy/journey-v1.png`,
                alt: 'High-fidelity v1 screens for Capy’s Journey',
                caption: 'V1',
              },
              steps: [
                {
                  title: 'The idea',
                  body: 'A mindfulness app where kids move through bite-sized meditations level by level to earn carrots, then spend them customizing their own capybara. Daily activities like breathwork and gratitude help the skills stick.',
                },
                {
                  title: 'Inspired by games',
                  body: 'The learning style borrows from Duolingo and mobile games. Most competitor apps were built for adults, so we designed for kids from the start. After a couple of weeks of design iterations, the layouts tightened up.',
                },
                {
                  title: 'Reaching v1',
                  body: 'That became our v1 design, and our developer built it into a working prototype in Unity.',
                },
              ],
            },
          ],
        },
        {
          id: 'launch',
          title: 'Launch',
          blocks: [
            {
              type: 'text',
              text: 'The Unity prototype was enough to get us into The Mokhtarzada Hatchery, the startup accelerator at UMD, where we were mentored by the founders of Rocket Money. Their two main critiques were:',
            },
            {
              type: 'items',
              items: [
                {
                  label: 'Critique 01',
                  title: 'Target younger kids',
                  body: 'Our market was originally under 18. They suggested targeting younger kids so we could market to parents.',
                },
                {
                  label: 'Critique 02',
                  title: 'Launch as soon as possible',
                  body: 'Get on the App Store quickly and iterate on real customer feedback.',
                },
              ],
            },
            {
              type: 'text',
              text: 'So we went all in. We narrowed the age brackets to focus on kids aged 4–13 and pushed through the remaining dev work. Around this time, our CTO had to step down, so I picked up the slack and built both the design and development as CPTO. Early in 2026, we beta tested with more than 120 kids at Sinai Hospital & Horizon Day Camp, which gave us the final updates before launch. In April, we were finally approved and launched on the App Store.',
            },
            {
              type: 'figure',
              src: `${BASE}redesign/case-capy/app-store.png`,
              alt: 'Capy’s Journey App Store listing',
              caption: 'Capy’s Journey on the App Store',
            },
          ],
        },
        {
          id: 'impact',
          title: 'Impact',
          blocks: [
            {
              type: 'text',
              text: 'Since launch, we’ve grown to 125+ guided meditations, with over 3,000 minutes of content and hundreds of downloads. User data has driven major changes to the app.',
            },
            {
              type: 'stats',
              stats: [
                { value: '125+', label: 'guided meditations' },
                { value: '3,000+', label: 'minutes of content' },
                { value: 'Hundreds', label: 'of downloads' },
                { value: '120+', label: 'kids in beta' },
              ],
            },
            {
              type: 'text',
              text: 'Testimonials like this are what keep me motivated to build.',
            },
            {
              type: 'quote',
              text: 'My daughter, who is 9 years old, is struggling with chronic pain, and we’ve been using Capy’s Journey to help her calm her mind and get some relief. Thank you for making this. It’s wonderful, and she loves it so much. She can’t wait to earn carrots every day.',
              attribution: 'Parent of a Capy’s Journey user',
            },
          ],
        },
        {
          id: 'next',
          title: 'What’s next',
          blocks: [
            {
              type: 'text',
              text: 'We’ve found gaps in child clinics and elementary schools that Capy’s Journey can fill. That led us to expand into two more products:',
            },
            {
              type: 'items',
              items: [
                {
                  label: 'For clinicians',
                  title: 'Capy Care',
                  body: 'A dashboard service that lets clinicians assign at-home mindfulness practice that shows up in the app.',
                },
                {
                  label: 'For classrooms',
                  title: 'Capy’s Classroom',
                  body: 'A simpler web version of the app that helps teachers bring bite-sized mindfulness into their curriculum.',
                },
              ],
            },
          ],
        },
      ],
      nextId: 'bitcamp',
    },
  },
  {
    id: 'bitcamp',
    name: 'Bitcamp 2026',
    timeline: 'Oct 2024 – Present',
    year: '2026',
    role: 'Design Director',
    hook: 'Directed design for Bitcamp 2026 — sending hackers to explore the unknown.',
    disciplines: 'Design direction · Brand',
    cardImage: `${BASE}redesign/work-bitcamp-card.png`,
    accent: '#6b4f63',
    frame: '#f1e5eb',
    featured: true,
    story: {
      indexLabel: 'ORGANIZATION / 02',
      tagline: 'Sending hackers\nto the moon.',
      kicker: 'DESIGN DIRECTION × BRAND',
      headline: ['Explore the', 'unknown.'],
      summary:
        'Visual identity and web direction for Bitcamp 2026 — a space-themed story that scales from first visit through registration weekend.',
      roleLines: ['Design Director', 'Brand · Web'],
      stackLines: ['Figma · Webflow', 'Adobe Creative Suite'],
      heroImage: `${BASE}redesign/case-bitcamp/hero-poster.png`,
      heroCaption: 'Campaign poster',
      heroEmbed: 'https://2026.bit.camp/',
      secondaryImage: `${BASE}redesign/flyer-bitcamp.png`,
      secondaryCaption: 'Print and web touchpoints under one narrative.',
      overview: {
        challenge:
          'Bitcamp needed a cohesive space-themed identity and web experience that could scale across marketing, registration, and the weekend-of experience without losing playful hacker energy.',
        direction:
          'Lead illustration, typography, and UI so every surface — from hero to campfire games — feels like one expedition.',
      },
      experience: {
        points: [
          {
            title: 'Directed visual identity',
            body: 'Illustration, type, and UI direction for the 2026 “explore the unknown” theme.',
          },
          {
            title: 'Designed key web surfaces',
            body: 'Hero and marketing layouts that carry the story from first visit through registration.',
          },
          {
            title: 'Aligned the weekend',
            body: 'Campfire Games and registration flows stay inside the same space narrative.',
          },
        ],
        caption: 'A cohesive expedition — web, print, and weekend-of.',
      },
      build: [
        {
          label: 'SYSTEM',
          title: 'Figma',
          body: 'Components and art direction shared across marketing and production teams.',
        },
        {
          label: 'WEB',
          title: 'Webflow',
          body: 'Shipped marketing surfaces that could iterate quickly with organizers.',
        },
        {
          label: 'CRAFT',
          title: 'Adobe suite',
          body: 'Poster and print assets that match the digital identity.',
        },
      ],
      takeaway: {
        title: 'One story, many surfaces.',
        body: 'When brand and product design share a single narrative, every touchpoint reinforces the feeling of exploration — without reinventing the look for each channel.',
      },
      nextId: 'trachsense',
    },
  },
  {
    id: 'trachsense',
    name: 'TrachSense',
    timeline: 'Sep 2024 – May 2025',
    year: '2024–25',
    role: 'Frontend Engineer',
    hook: 'Remote CO₂ monitoring for tracheostomy patients with Children’s National Hospital.',
    disciplines: 'Frontend · Healthtech',
    cardImage: `${BASE}assets/TrachSense.png`,
    accent: '#4a6a8a',
    frame: '#e4ebf2',
  },
  {
    id: 'den',
    name: 'Den',
    timeline: 'Jun 2024 – Aug 2024',
    year: '2024',
    role: 'Solo builder',
    hook: 'A panic-attack companion app — breathing, meditation, and fidget tools.',
    disciplines: 'Product · Mobile',
    cardImage: `${BASE}assets/Den.png`,
    accent: '#8a5a42',
    frame: '#f3e6df',
  },
  {
    id: 'ctrl-see',
    name: 'Ctrl-See',
    timeline: '2024',
    year: '2024',
    role: 'Builder',
    hook: 'Experimenting with playful web interactions and visual systems.',
    disciplines: 'Interaction · Web',
    cardImage: `${BASE}assets/ctrl-see.jpeg`,
    accent: '#6a6558',
    frame: '#ece9e0',
  },
  {
    id: 'shellseek',
    name: 'ShellSeek',
    timeline: '2024',
    year: '2024',
    role: 'Builder',
    hook: 'A coastal discovery experience built for exploration.',
    disciplines: 'Product · Design',
    cardImage: `${BASE}assets/ShellSeek.png`,
    accent: '#4a7088',
    frame: '#e2eef4',
  },
]

export function getProject(id: string) {
  return PROJECTS.find((p) => p.id === id)
}

export function getFeatured() {
  return PROJECTS.filter((p) => p.featured)
}

export function getMoreWorks() {
  return PROJECTS.filter((p) => !p.featured)
}

export function getNextProject(id: string) {
  const i = PROJECTS.findIndex((p) => p.id === id)
  if (i < 0) return undefined
  return PROJECTS[(i + 1) % PROJECTS.length]
}
