// ─────────────────────────────────────────────────────────────
//  EDIT ME — skill groups. No percentages on purpose: levels are honest labels.
//  level must be one of the keys in `levels` below.
// ─────────────────────────────────────────────────────────────
export const levels = {
  foundational: { label: 'Foundational Knowledge', tone: 'blue' },
  developing: { label: 'Developing Skills', tone: 'blue' },
  learning: { label: 'Currently Learning', tone: 'purple' },
  creative: { label: 'Practical Creative Skills', tone: 'white' },
}

export const skillGroups = [
  {
    id: 'paid',
    icon: 'megaphone',
    title: 'Paid Advertising',
    level: 'foundational',
    blurb: 'Understanding how paid campaigns are planned, targeted and structured across Meta and Google.',
    skills: ['Meta Ads', 'Facebook Advertising', 'Instagram Advertising', 'Google Ads', 'Campaign Planning', 'Audience Targeting', 'Advertising Concepts'],
  },
  {
    id: 'seo',
    icon: 'search',
    title: 'Search Engine Optimization',
    level: 'developing',
    blurb: 'Learning how people search and how websites can be structured to be found.',
    skills: ['SEO Fundamentals', 'Keyword Research', 'On-Page SEO', 'Off-Page SEO Fundamentals', 'Search Intent Research', 'Competitor Research', 'Website Optimization Concepts'],
  },
  {
    id: 'social',
    icon: 'share',
    title: 'Social Media Marketing',
    level: 'developing',
    blurb: 'Planning content and engagement for Instagram and Facebook audiences.',
    skills: ['Social Media Management', 'Instagram Marketing', 'Facebook Marketing', 'Content Planning', 'Engagement Strategies', 'Social Media Growth Concepts'],
  },
  {
    id: 'leads',
    icon: 'target',
    title: 'Lead Generation',
    level: 'foundational',
    blurb: 'Studying how businesses find and attract potential customers.',
    skills: ['Lead Generation Strategies', 'Audience Research', 'Potential Customer Identification', 'Inquiry Generation', 'Marketing Funnel Concepts', 'Customer Acquisition Concepts'],
  },
  {
    id: 'content',
    icon: 'film',
    title: 'Content Creation',
    level: 'creative',
    blurb: 'Practical, foundational creative skills for everyday social media content.',
    skills: ['Basic Video Editing', 'Instagram Reels Editing', 'Thumbnail Creation', 'Caption Writing', 'Hashtag Research', 'Content Research', 'Content Ideas', 'Basic Creative Design', 'Social Media Content Preparation', 'Short-Form Video Concepts'],
  },
  {
    id: 'automation',
    icon: 'bolt',
    title: 'Marketing Automation',
    level: 'learning',
    badge: 'CURRENTLY LEARNING',
    blurb: 'Early-stage exploration of how automation and AI can streamline marketing work. Not claiming mastery of advanced platforms.',
    skills: ['Marketing Automation Fundamentals', 'AI-Powered Marketing Workflows', 'Automated Content Workflows', 'Digital Workflow Automation', 'Automation Tools Exploration'],
  },
]

export const learningInterests = [
  { icon: 'sparkles', title: 'AI Tools and Applications', text: 'Testing how AI assistants can speed up research, content ideas and workflows.' },
  { icon: 'shield', title: 'Cybersecurity Fundamentals', text: 'An additional personal interest — learning the basics of staying safe online. Not a professional service.' },
  { icon: 'chip', title: 'Digital Technology', text: 'Following how new platforms and technology change the way businesses reach people.' },
  { icon: 'flow', title: 'Workflow Automation', text: 'Exploring ways to remove repetitive digital tasks and keep processes organised.' },
  { icon: 'rocket', title: 'Online Business & Digital Entrepreneurship', text: 'Understanding how online businesses start, present themselves and grow.' },
]
