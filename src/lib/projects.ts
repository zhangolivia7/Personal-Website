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
  | { type: 'figure'; src: string; alt: string; caption: string; framed?: boolean }
  | {
      type: 'phones'
      phones: { src: string; alt: string }[]
      caption: string
      /** Transparent phone cutouts: no white card, radius, or shadow behind each image. */
      bare?: boolean
    }
  | {
      type: 'styleguide'
      colors: { name: string; hex: string }[]
      fonts: { name: string; role: string; family: string; weight: number }[]
    }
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
  /** Replace the hero image with a coded demo inside a dotted gray frame. */
  heroDemo?: 'gather'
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
    disciplines: 'CPTO',
    cardImage: `${BASE}redesign/work-capy-card.png`,
    accent: '#526448',
    frame: '#e8ecdf',
    featured: true,
    story: {
      indexLabel: 'STARTUP / 01',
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
    disciplines: 'Design team',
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
      nextId: 'gather',
    },
  },
  {
    id: 'gather',
    name: 'Gather',
    timeline: '2025',
    year: '2025',
    role: 'Design engineer',
    hook: 'A matching system with a group chat built in, so matches turn into plans.',
    disciplines: 'Design engineering · Mobile',
    cardImage: `${BASE}redesign/work-gather-card.png`,
    accent: '#2f6bff',
    frame: '#e4eeff',
    featured: true,
    story: {
      indexLabel: 'STARTUP / 03',
      tagline: 'Matching people,\nthen getting plans moving.',
      kicker: 'DESIGN × ENGINEERING',
      headline: ['Gather: where the plans', 'make it out of the group chat.'],
      summary:
        'Gather was a startup building a matching system with a group chat on top, so a match could turn into a plan. I was the design engineer, and I designed and built the app, including the agent in the thread and the matching system. The company has since pivoted to a different product.',
      roleLines: ['Design engineer', 'Design · Engineering'],
      stackLines: ['Figma', 'Mobile UI'],
      heroImage: `${BASE}redesign/case-gather/hero.png`,
      heroDemo: 'gather',
      heroCaption: 'Planning a hangout with Concierge',
      sections: [
        {
          id: 'problem',
          title: 'The problem',
          blocks: [
            {
              type: 'text',
              text: 'Hinge and Tinder are built around a single match. You swipe, you match, and then you start a chat. Those chats often never go anywhere. Nobody suggests a plan, nobody knows what is nearby, and the conversation fades out. The apps help people meet, but they stop right before anything actually happens.',
            },
          ],
        },
        {
          id: 'approach',
          title: 'Why plans, not just matches',
          blocks: [
            {
              type: 'text',
              text: 'The goal was for a match to end in a plan. Each decision below came from that.',
            },
            {
              type: 'items',
              items: [
                {
                  label: 'Decision 01',
                  title: 'Group chat next to the matches',
                  body: 'Matching alone does not get anyone out the door. Plans already happen in group chats, and they also stall there. So the group chat sits right beside the matches, and a match can become a hangout without leaving the app.',
                },
                {
                  label: 'Decision 02',
                  title: 'An agent in the thread',
                  body: 'Concierge was meant to feel like another member of the group. It is easy to reach, so anyone can ask it something, and it joins the conversation when it has something useful to add. The plan gets made in the same place people are already talking.',
                },
              ],
            },
          ],
        },
        {
          id: 'concierge',
          title: 'Meet Concierge',
          blocks: [
            {
              type: 'text',
              text: 'Concierge listens for what people actually want, like a craving, a dietary note, or the mood of the group, and suggests a spot. The group can vote on it, or ask Concierge directly to set up the plan: the place, the deal, the time.',
            },
            {
              type: 'phones',
              caption: 'Concierge joins the thread, offers a poll, and drops in a place.',
              phones: [
                {
                  src: `${BASE}redesign/case-gather/onboarding-plans.png`,
                  alt: 'Gather onboarding: plan a hangout in minutes, with Concierge offering a poll',
                },
                {
                  src: `${BASE}redesign/case-gather/poll.png`,
                  alt: 'Group chat where Concierge notes preferences and suggests a poll for Saturday dinner',
                },
                {
                  src: `${BASE}redesign/case-gather/onboarding-concierge.png`,
                  alt: 'Gather onboarding introducing Concierge, a personal planning agent',
                },
              ],
            },
          ],
        },
        {
          id: 'matching',
          title: 'The matching system',
          blocks: [
            {
              type: 'text',
              text: 'The hardest part of the project was the matching system. It had to connect people nearby who were looking for the same kind of plan, whether that was friends or dating, and keep those connections useful. A match only matters if you can act on it, so location shaped the whole system: the matches and the map of nearby places sit next to the chat, and a suggestion is somewhere you can actually walk to.',
            },
            {
              type: 'phones',
              caption: 'A map of nearby places and a match card for someone close by.',
              phones: [
                {
                  src: `${BASE}redesign/case-gather/map.png`,
                  alt: 'Gather map of nearby places, with a ramen spot half a mile away',
                },
                {
                  src: `${BASE}redesign/case-gather/matches.png`,
                  alt: 'Gather match card for someone nearby, here for friends and dating',
                },
              ],
            },
          ],
        },
        {
          id: 'after',
          title: 'From match to plan to review',
          blocks: [
            {
              type: 'text',
              text: 'After the hangout, people rate how it went. That closes the loop from match to plan to review, and it is the signal that tells the app whether the suggestion was worth making.',
            },
            {
              type: 'phones',
              caption: 'The review after a hangout at the place Concierge suggested.',
              phones: [
                {
                  src: `${BASE}redesign/case-gather/review.png`,
                  alt: 'Post-hangout review after the group visited the place Concierge suggested',
                },
              ],
            },
          ],
        },
        {
          id: 'outcome',
          title: 'Where it went',
          blocks: [
            {
              type: 'text',
              text: 'Gather has since pivoted to a different product. The work on this version got me into several YC interviews and drew interest from investors. I wrapped up my time at Gather when the semester started.',
            },
          ],
        },
      ],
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
    role: 'UI/UX',
    hook: 'Redesign of UMD’s map application; IDEA258U: Introduction to UI/UX Design.',
    disciplines: 'UI/UX · Design',
    cardImage: `${BASE}assets/ShellSeek.png`,
    accent: '#4a7088',
    frame: '#e2eef4',
    story: {
      indexLabel: 'CLASS PROJECT / 04',
      tagline: 'Finding your classroom,\nwithout the guesswork.',
      kicker: 'UI/UX DESIGN × RESEARCH',
      headline: ['A campus map that', 'goes inside the building.'],
      summary:
        'A prototype redesign of the UMD campus map app for students who get lost once they are inside a building. It won the class design competition in IDEA 258U: Introduction to UI/UX Design.',
      roleLines: ['UI/UX', 'Team of two with Christie'],
      stackLines: ['Figma', 'Montserrat · Nunito Sans'],
      heroImage: `${BASE}assets/ShellSeek.png`,
      heroCaption: 'The ShellSeek map',
      sections: [
        {
          id: 'about',
          title: 'About ShellSeek',
          blocks: [
            {
              type: 'text',
              text: 'ShellSeek is a prototype of a redesigned, re-imagined campus navigation app that helps University of Maryland (UMD) students find classrooms and facilities inside campus buildings. It is built for students, and it addresses the confusion and delays caused by inconsistent building layouts and an outdated campus map. My teammate Christie and I completed the project in under 13 weeks, and we received the highest number of peer investments during our final showcase.',
            },
            {
              type: 'figure',
              src: `${BASE}redesign/case-shellseek/intro-hand.webp`,
              alt: 'A student holding a phone with the ShellSeek map on screen',
              caption: 'Checking the map between classes.',
            },
          ],
        },
        {
          id: 'problem',
          title: 'The problem',
          blocks: [
            {
              type: 'text',
              text: 'Undergraduate students at UMD often have trouble finding their classes inside buildings. They are unfamiliar with campus and with specific buildings, and each building lays out its hallways and rooms differently. Time spent searching for a classroom can make students late and add unnecessary stress, which gets in the way of their education.',
            },
          ],
        },
        {
          id: 'solution',
          title: 'Proposed solution',
          blocks: [
            {
              type: 'text',
              text: 'Using our own experiences and the experiences of classmates we interviewed, we looked at every struggle we had and redesigned the old app to make the UMD map more user friendly and useful. We focused on four areas.',
            },
            {
              type: 'items',
              items: [
                {
                  label: 'Focus 01',
                  title: 'Indoor navigation for buildings',
                  body: 'Directions that continue inside the building, so you can find the room itself.',
                },
                {
                  label: 'Focus 02',
                  title: 'Real-time construction, crime, and traffic updates',
                  body: 'Routes that reflect what is happening on campus right now.',
                },
                {
                  label: 'Focus 03',
                  title: 'Accessibility options',
                  body: 'Settings such as wheelchair-accessible routes and avoiding busy roads.',
                },
                {
                  label: 'Focus 04',
                  title: 'An interface built by students, for students',
                  body: 'Designed around the first-week confusion we heard about in our interviews.',
                },
              ],
            },
          ],
        },
        {
          id: 'research',
          title: 'Research',
          blocks: [
            {
              type: 'text',
              text: 'Many campus navigation signs are hard to find or read, especially for freshmen. To cope, students often rely on Google Maps, which only gets them to a building and not to a specific classroom, or they use the campus map or ask someone for help. The official campus map has key flaws. It lacks building interiors, it does not show your current location, and it has no real-time updates on construction, crime, or foot traffic. The main issues were a lack of indoor mapping, poor mobile integration, and an outdated UI.',
            },
            {
              type: 'figure',
              src: `${BASE}redesign/case-shellseek/research-umd-site.webp`,
              alt: 'The official UMD campus map',
              caption: 'The official UMD campus map.',
            },
            {
              type: 'phones',
              bare: true,
              caption: 'The UMD Campus Map app on a phone.',
              phones: [
                {
                  src: `${BASE}redesign/case-shellseek/research-umd-app.webp`,
                  alt: 'The UMD Campus Map app on a phone',
                },
              ],
            },
            {
              type: 'text',
              text: 'We interviewed two UMD students from different years and majors about their first-week experiences and navigation pain points. The common themes were getting lost in confusing buildings like ESJ and the Atlantic Building, confusion with the app’s interface, and a lack of accessible routes for students with mobility needs. These insights shaped our feature priorities and UI decisions.',
            },
            {
              type: 'figure',
              src: `${BASE}redesign/case-shellseek/research-esj.webp`,
              alt: 'The Edward St. John Learning and Teaching Center at UMD',
              caption: 'Edward St. John Learning & Teaching Center, one of the buildings students said they got lost in.',
            },
            {
              type: 'text',
              text: 'The core user flow goes from a splash screen to the map, then search, routes, and navigation. From there, students either use AR navigation or indoor navigation, and the flow ends on an arrival screen. Preferences sit alongside the flow as a separate screen.',
            },
          ],
        },
        {
          id: 'persona',
          title: 'User persona',
          blocks: [
            {
              type: 'quote',
              text: 'As an underclassman who doesn’t know the ins-and-outs of campus yet, I want to be able to find what I need quickly and easily.',
              attribution: 'Emily, our user persona',
            },
            {
              type: 'figure',
              src: `${BASE}redesign/case-shellseek/persona.webp`,
              alt: 'Emily, our user persona',
              caption: 'Emily, the student we designed for.',
              framed: true,
            },
            {
              type: 'stats',
              stats: [
                { value: '18', label: 'Age' },
                { value: 'Student', label: 'Work' },
                { value: 'INFJ', label: 'Character (Advocate)' },
                { value: 'College Park', label: 'Location' },
              ],
            },
            {
              type: 'text',
              text: 'Emily is an underclassman at the University of Maryland, College Park. She has used the UMD map or another navigation tool on campus, and she is not satisfied with what is available. She lives in campus housing and attends classes and events on campus. She has a good sense of the campus layout, but inside buildings things get confusing.',
            },
            {
              type: 'text',
              text: 'Emily wants to get around campus more efficiently, especially inside classrooms. Her long-term goals are to graduate from UMD and find a good career in her field. She wants the new tool to give her ease of mind and a sense of satisfaction.',
            },
            {
              type: 'text',
              text: 'Her frustrations are that the UMD map does not help once she is inside a building, signage can be unclear, and construction, crime, and foot and car traffic are not reflected on the map. Being late because of navigation confusion causes her stress.',
            },
            {
              type: 'text',
              text: 'She enjoys things that are easy to use, looks around for help when she is confused, and likes to double-check that she is on the right track. She likes it when elevators and bathrooms are easy to find, prefers customizable tools, and likes big displays and signs.',
            },
          ],
        },
        {
          id: 'guidelines',
          title: 'Design guidelines',
          blocks: [
            {
              type: 'text',
              text: 'We chose a turtle head on a pin because it combines both parts of the project, UMD and navigation. It is a simple design that is recognizable anywhere.',
            },
            {
              type: 'styleguide',
              colors: [
                { name: 'Maryland Red', hex: '#E21833' },
                { name: 'Dark Red', hex: '#A50016' },
                { name: 'Green', hex: '#235418' },
                { name: 'Dark Gray', hex: '#595959' },
                { name: 'Light Gray', hex: '#727272' },
                { name: 'Black', hex: '#000000' },
                { name: 'White', hex: '#FFFFFF' },
              ],
              fonts: [
                { name: 'Montserrat', role: 'Headers', family: 'Montserrat', weight: 700 },
                { name: 'Nunito Sans', role: 'Body and subtext', family: 'Nunito Sans', weight: 400 },
              ],
            },
            {
              type: 'text',
              text: 'We chose Nunito Sans for body text because it is sleek and readable, and it pairs well with Montserrat for headers. We also chose simple, recognizable icons so navigation stays intuitive, which supports accessibility and efficiency.',
            },
          ],
        },
        {
          id: 'lofi',
          title: 'Lo-fi prototype',
          blocks: [
            {
              type: 'text',
              text: 'Our lo-fi prototype outlines the flow and design of the main screens.',
            },
            {
              type: 'phones',
              caption: 'Search, preference, navigation, and incident screens.',
              phones: [
                {
                  src: `${BASE}redesign/case-shellseek/lofi-2.webp`,
                  alt: 'Lo-fi search screen with start and destination fields',
                },
                {
                  src: `${BASE}redesign/case-shellseek/lofi-1.webp`,
                  alt: 'Lo-fi preferences screen with accessibility and transportation settings',
                },
                {
                  src: `${BASE}redesign/case-shellseek/lofi-3.webp`,
                  alt: 'Lo-fi walking directions toward a building',
                },
                {
                  src: `${BASE}redesign/case-shellseek/lofi-4.webp`,
                  alt: 'Lo-fi incident warning with an option to take an alternate route',
                },
              ],
            },
            {
              type: 'phones',
              caption: 'Indoor navigation and arrival screens.',
              phones: [
                {
                  src: `${BASE}redesign/case-shellseek/lofi-5.webp`,
                  alt: 'Lo-fi prompt to switch to indoor navigation',
                },
                {
                  src: `${BASE}redesign/case-shellseek/lofi-6.webp`,
                  alt: 'Lo-fi indoor navigation view with a next-direction arrow',
                },
                {
                  src: `${BASE}redesign/case-shellseek/lofi-7.webp`,
                  alt: 'Lo-fi arrival screen',
                },
              ],
            },
          ],
        },
        {
          id: 'hifi',
          title: 'Hi-fi prototype',
          blocks: [
            {
              type: 'text',
              text: 'In the hi-fi prototype, users choose a start location, a destination, and optionally a specific room, along with their method of transportation. They then compare route options and follow directions on the map.',
            },
            {
              type: 'phones',
              caption: 'From search, to route options, to directions.',
              phones: [
                {
                  src: `${BASE}redesign/case-shellseek/hifi-6.webp`,
                  alt: 'Hi-fi search screen with suggested campus buildings',
                },
                {
                  src: `${BASE}redesign/case-shellseek/hifi-2.webp`,
                  alt: 'Hi-fi route options with travel time, distance, and elevation',
                },
                {
                  src: `${BASE}redesign/case-shellseek/hifi-7.webp`,
                  alt: 'Hi-fi directions from the current location to a building',
                },
              ],
            },
            {
              type: 'phones',
              caption: 'Inside the building, a floor map shows the way to the room.',
              phones: [
                {
                  src: `${BASE}redesign/case-shellseek/hifi-11.webp`,
                  alt: 'Hi-fi floor map showing the way to a room inside a building',
                },
              ],
            },
          ],
        },
        {
          id: 'impact',
          title: 'Impact',
          blocks: [
            {
              type: 'text',
              text: 'ShellSeek was a prototype, but it won the class design competition. Users were able to move through the app intuitively and easily, and they gave positive feedback on our palette, logo, and font choices.',
            },
          ],
        },
      ],
    },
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
