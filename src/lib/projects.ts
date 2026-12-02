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
  overview: { challenge: string; direction: string }
  experience: {
    points: CaseExperiencePoint[]
    caption: string
  }
  build: CaseBuildItem[]
  takeaway: { title: string; body: string }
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
      headline: ['Designed against', 'addiction loops.'],
      summary:
        'A mindfulness app for kids that rewards practice over grinding — shipping on mobile, in classrooms, and with clinicians.',
      roleLines: ['Co-founder & CPTO', 'Product · Engineering'],
      stackLines: ['Unity / C#', 'Firebase · Next.js'],
      heroImage: `${BASE}redesign/case-capy/hero.png`,
      heroCaption: 'The world map',
      secondaryImage: `${BASE}redesign/case-capy/carousel-world.png`,
      secondaryCaption: 'Regions, lessons, and carrot rewards — synced through Firestore.',
      overview: {
        challenge:
          "Kids' apps drive retention with streak guilt and loot loops, which undermines a mindfulness product. Selling into schools adds a second problem: children's data means consent and privacy reviews that stall pilots.",
        direction:
          'Design against addiction, keep Classroom free of child accounts, and ship three products on one shared backend.',
      },
      experience: {
        points: [
          {
            title: 'Designed against addiction',
            body: 'Capy never regresses, rewards practice over grinding, and missed days carry no penalty.',
          },
          {
            title: 'Classroom with zero child data',
            body: 'Teachers project lessons to the whole class with no student accounts — removing COPPA complexity.',
          },
          {
            title: 'Three products, one backend',
            body: 'App, Classroom, and Clinician Dashboard ship independently on a shared Firebase project.',
          },
        ],
        caption: 'Practice that feels kind — progress without punishment.',
      },
      build: [
        {
          label: 'CLIENT',
          title: 'Unity / C#',
          body: 'Six themed regions and ~45 lessons, with progress and rewards synced through Firestore.',
        },
        {
          label: 'DATA',
          title: 'Firebase',
          body: 'Campaigns and quests evaluated in Cloud Functions, feeding a separate Clinician Dashboard.',
        },
        {
          label: 'WEB',
          title: 'Next.js / Vercel',
          body: 'Marketing and classroom surfaces that share the same product story.',
        },
      ],
      takeaway: {
        title: 'Keep v1 honest.',
        body: 'Manual solutions now where they unblock pilots — Stripe invoicing, console content entry — with automation documented for later. The next step is listening to schools and clinics.',
      },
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
