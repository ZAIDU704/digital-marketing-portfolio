/**
 * Single source of truth for portfolio content and assets.
 *
 * To add work later: drop the file into /public/portfolio (keep its filename)
 * and append an entry to the relevant category's `gallery` array, or set `video`.
 * Categories without a `video` never render a player.
 */

export type GalleryItem = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

export type CategoryVariant =
  | 'marketing'
  | 'design'
  | 'video'
  | 'web'
  | 'security'
  | 'ai'
  | 'operations'

export type Category = {
  id: string
  navLabel: string
  index: string
  label: string
  title: string
  summary: string
  /** Honest framing of the work shown in this chapter */
  workType: 'Skill Demonstration' | 'Creative Showcase' | 'Technical Exploration' | 'Personal Practice' | 'Learning Project'
  skills: string[]
  variant: CategoryVariant
  cover: GalleryItem
  video?: { src: string; title: string; width: number; height: number }
  gallery: GalleryItem[]
}

const COVER = { width: 2720, height: 1530 }

export const profile = {
  name: 'Bilal Ahmad Dar',
  firstName: 'Bilal',
  headline: 'Digital Creative & Technology Professional',
  intro:
    'I combine digital creativity, marketing knowledge and technical skills to create meaningful digital experiences, visual content and practical technology solutions.',
  portrait: {
    // Supplied profile photograph (original filename preserved)
    src: '/digital-marketing-portfolio/portfolio/Zaid2.png',
    alt: 'Portrait of Bilal Ahmad Dar wearing tinted glasses and a quilted vest, looking to the side',
    width: 1024,
    height: 1280,
  },
  links: {
    // Email intentionally omitted until one is supplied
    linkedin: 'https://in.linkedin.com/in/bilal-dar-032310290',
    github: 'https://github.com/ZAIDU704',
  },
}

export const categories: Category[] = [
  {
    id: 'digital-marketing',
    navLabel: 'Digital Marketing',
    index: '01',
    label: 'Performance & Growth',
    title: 'Digital Marketing',
    summary:
      'Planning campaigns, understanding audiences and using ad platforms to turn attention into enquiries. Practical familiarity with how paid and organic channels work together.',
    workType: 'Skill Demonstration',
    skills: [
      'Google Ads',
      'Meta Ads',
      'SEO fundamentals',
      'Social media management',
      'Lead generation',
      'Audience targeting',
      'Campaign planning',
      'Performance marketing concepts',
    ],
    variant: 'marketing',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/digital-marketing-cover.png',
      alt: 'Digital Marketing cover: Bilal beside holographic Google Ads and Meta Ads dashboards with a conversion funnel',
      ...COVER,
    },
    video: {
      src: '/digital-marketing-portfolio/portfolio/digital-marketing-video.mp4',
      title: 'Digital marketing showcase',
      width: 1280,
      height: 720,
    },
    gallery: [],
  },
  {
    id: 'creative-design',
    navLabel: 'Creative Design',
    index: '02',
    label: 'Visual Communication',
    title: 'Graphic Design & Creative Work',
    summary:
      'Designing visuals that communicate clearly — social creatives, thumbnails, posters and edited photography, built with an eye for layout, colour and hierarchy.',
    workType: 'Creative Showcase',
    skills: [
      'Visual communication',
      'Graphic design',
      'Creative layouts',
      'Social media creatives',
      'Thumbnail design',
      'Photo editing',
      'Canva workflows',
    ],
    variant: 'design',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/graphic-design-cover.png',
      alt: 'Graphic & Creative Design cover: Bilal in a hood surrounded by posters, branding mockups and photo-editing panels',
      ...COVER,
    },
    gallery: [],
  },
  {
    id: 'video-editing',
    navLabel: 'Video Editing',
    index: '03',
    label: 'Motion & Story',
    title: 'Video Editing & Content Creation',
    summary:
      'Cutting short-form videos and reels with pacing, rhythm and story in mind — from raw footage to finished social content, increasingly with AI-assisted workflows.',
    workType: 'Creative Showcase',
    skills: [
      'Video editing',
      'Short-form content',
      'Reels & social videos',
      'Content creation',
      'CapCut',
      'Premiere Pro familiarity',
      'AI-assisted workflows',
    ],
    variant: 'video',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/video-editing-cover.png',
      alt: 'Video Editing & Content Creation cover: Bilal in a green hoodie in front of dual editing monitors',
      ...COVER,
    },
    video: {
      src: '/digital-marketing-portfolio/portfolio/video-editing-video.mp4',
      title: 'Video editing showcase',
      width: 1280,
      height: 720,
    },
    gallery: [],
  },
  {
    id: 'web-tech',
    navLabel: 'Web & Tech',
    index: '04',
    label: 'Build & Ship',
    title: 'Web Development & Technical Skills',
    summary:
      'Building responsive websites with HTML, CSS and foundational JavaScript, versioning them with Git and publishing through GitHub Pages.',
    workType: 'Learning Project',
    skills: [
      'HTML',
      'CSS',
      'Basic JavaScript',
      'Responsive websites',
      'Git & GitHub',
      'GitHub Pages',
      'Deployment fundamentals',
    ],
    variant: 'web',
    cover: {
      // Supplied as "Create_web_development_portfolio…_a1253112.png"; saved under the expected category filename
      src: '/digital-marketing-portfolio/portfolio/web-development-cover.png',
      alt: 'Web Development & Technical Skills cover: browser windows, code snippets and a GitHub contribution graph beside Bilal',
      ...COVER,
    },
    gallery: [],
  },
  {
    id: 'cybersecurity',
    navLabel: 'Cybersecurity',
    index: '05',
    label: 'Defend & Understand',
    title: 'Cybersecurity Fundamentals',
    summary:
      'Exploring how systems and networks work — and how they are protected. Hands-on familiarity with Linux and Kali Linux environments, grounded in security awareness.',
    workType: 'Technical Exploration',
    skills: [
      'Security fundamentals',
      'Kali Linux familiarity',
      'Linux environment',
      'Networking basics',
      'System troubleshooting',
      'Security awareness',
    ],
    variant: 'security',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/cybersecurity-cover.png',
      alt: 'Cybersecurity Fundamentals cover: Bilal standing in a security operations room with wall-mounted monitors',
      ...COVER,
    },
    gallery: [],
  },
  {
    id: 'ai-automation',
    navLabel: 'AI & Automation',
    index: '06',
    label: 'Augmented Workflows',
    title: 'AI & Automation',
    summary:
      'Using generative AI as a practical creative and productivity partner — drafting, ideating, producing visuals and streamlining repetitive steps. An active learning area.',
    workType: 'Personal Practice',
    skills: [
      'ChatGPT',
      'Gemini',
      'AI-assisted content',
      'Generative AI workflows',
      'Productivity tools',
      'Automation concepts',
    ],
    variant: 'ai',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/ai-automation-cover.png',
      alt: 'AI & Automation cover: Bilal surrounded by a glowing neural network, generative image panels and workflow diagrams',
      ...COVER,
    },
    gallery: [],
  },
  {
    id: 'computer-operations',
    navLabel: 'Computer Ops',
    index: '07',
    label: 'Reliable Foundations',
    title: 'Computer & Office Operations',
    summary:
      'The dependable groundwork: accurate data entry, organised documents, teaching computer skills and keeping hardware and software running smoothly.',
    workType: 'Skill Demonstration',
    skills: [
      'Computer operations',
      'Data entry',
      'Computer instruction',
      'Microsoft Office',
      'Document management',
      'Basic troubleshooting',
      'Hardware & software',
    ],
    variant: 'operations',
    cover: {
      src: '/digital-marketing-portfolio/portfolio/computer-operations-cover.png',
      alt: 'Computer & Office Operations cover: Bilal typing at a workstation with spreadsheet and system dashboards',
      ...COVER,
    },
    gallery: [],
  },
]

/** Nav order follows the brief; Computer Ops is reachable from the category index */
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
  { id: 'creative-design', label: 'Creative Design' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'web-tech', label: 'Web & Tech' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'ai-automation', label: 'AI & Automation' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const background = {
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'University of Kashmir',
  },
  practical: [
    { title: 'Data entry', note: 'Accurate, organised record keeping' },
    { title: 'Computer instruction', note: 'Teaching foundational computer skills' },
    { title: 'Computer operations', note: 'Day-to-day system and office work' },
    { title: 'Social media & advertising', note: 'Managing pages and running ads' },
  ],
  demonstrated: [
    { title: 'Creative design', note: 'Posters, social creatives, thumbnails' },
    { title: 'Photo editing', note: 'Retouching and colour work' },
    { title: 'Video editing', note: 'Short-form reels and edits' },
    { title: 'Website creation', note: 'Responsive sites on GitHub Pages' },
  ],
  foundational: [
    { title: 'Technical troubleshooting', note: 'Hardware and software issues' },
    { title: 'Cybersecurity basics', note: 'Linux, Kali Linux, networking' },
    { title: 'AI tools & productivity', note: 'ChatGPT, Gemini, automation' },
  ],
}
