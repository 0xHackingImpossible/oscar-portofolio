/* ────────────────────────────────────────────────────────────────
   Single source of truth for every word on the site.
   Edit here — the components read from this file.
   ──────────────────────────────────────────────────────────────── */

export const profile = {
  name: 'Oscar Yang',
  role: 'Full-Stack Web Developer',
  // Rotating words in the hero headline
  roles: ['MERN Stack', 'T3 Stack', 'React & Node', 'MVPs in days'],
  tagline:
    'I build web applications that save businesses hundreds of hours — and keep them running for the people who use them every day.',
  location: 'Remote — I work in your timezone',
  availability: 'Available for new projects',

  // TODO: replace these placeholders with your real links before publishing
  email: 'you@yourdomain.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle' },
    { label: 'Upwork', href: '#' },
  ],
}

export const stats = [
  { value: 300, suffix: '+', label: 'employees using my apps daily' },
  { value: 6, suffix: '+', label: 'years of full-stack experience' },
  { value: 2, suffix: ' days', label: 'fastest MVP delivered' },
  { value: 100, suffix: '%', label: 'clients who would recommend me' },
]

export const about = {
  heading: 'About me',
  paragraphs: [
    "I've built lots of websites and applications used by over 300 employees every day, with over 6 years of experience across the MERN Stack, the T3 Stack, and the tools that keep showing up at the top of the trend list.",
    "My aim is always the same: help clients use my web applications to save time and money, and run their business more efficiently. Software that quietly does its job is worth more than software that looks busy.",
  ],
  highlights: [
    'Shipped an OpenAI-based social app MVP in 2 days',
    'Weekly code reviews — improved API call performance',
    'Marketing sites delivered with creative work included',
    'Clear, continuous communication in your timezone',
  ],
}

export const services = [
  {
    id: 'build',
    title: 'Build a web application for your business',
    body: 'Save hundreds of hours and cut the repetitive tasks your team does by hand. Custom tooling built around how your business actually works.',
    icon: 'layers',
  },
  {
    id: 'improve',
    title: 'Improve your ongoing project',
    body: 'New features and functionality, bug fixes, performance work — I can step into an existing codebase and be useful in it quickly.',
    icon: 'spark',
  },
  {
    id: 'mvp',
    title: 'Build an MVP to prove your idea',
    body: 'One to two weeks to a working product with the core functionality you want, so you can test the concept with real users instead of slides.',
    icon: 'rocket',
  },
  {
    id: 'comms',
    title: 'High-quality communication',
    body: 'A clear vision for your business and steady updates throughout. I work in your timezone so we stay on the same page from start to finish.',
    icon: 'chat',
  },
]

export const testimonials = [
  {
    quote:
      "Oscar is excellent and extremely knowledgeable. He's fast and always communicating throughout the project.",
    outcome: 'Built an MVP for a social app based on OpenAI in 2 days.',
    meta: 'MVP · OpenAI · 2 days',
  },
  {
    quote:
      'You were a great collaborator. You worked well with our team members and other stakeholders involved in the project, and were open to feedback and suggestions.',
    outcome:
      'Participated in weekly code review and suggested solutions to improve the performance of API calls.',
    meta: 'Team collaboration · Code review',
  },
  {
    quote:
      'We would recommend you to others. You exceeded our expectations and were a pleasure to work with.',
    outcome:
      'Delivered a marketing website for company goods and added creative elements myself.',
    meta: 'Marketing site · Creative direction',
  },
]

export const skills = [
  {
    group: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Node.js', 'Python'],
  },
  {
    group: 'Front-end Development',
    items: [
      'React.js',
      'Vue.js',
      'React-Redux',
      'React-Query',
      'Material-UI',
      'Bootstrap',
      'Progressive Web Apps',
    ],
  },
  {
    group: 'Back-end Development',
    items: ['Node.js', 'Python', 'Django', 'GraphQL', 'Laravel'],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    group: 'Cloud Platforms',
    items: ['Amazon Web Services', 'Google Cloud Platform'],
  },
  {
    group: 'Version Control & Project Management',
    items: ['Git', 'Jira Pipelines', 'Bitbucket', 'GitHub'],
  },
]

// Scrolling strip under the hero
export const marquee = [
  'React',
  'TypeScript',
  'Node.js',
  'Next.js',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
  'Python',
  'Django',
  'AWS',
  'Google Cloud',
  'Firebase',
  'Vue.js',
  'Laravel',
  'MySQL',
  'Git',
]

export const process = [
  {
    step: '01',
    title: 'Understand the business',
    body: 'What the team does by hand today, what it costs, and where software actually removes work.',
  },
  {
    step: '02',
    title: 'Scope something shippable',
    body: 'A version that is small enough to build fast and complete enough to be genuinely useful.',
  },
  {
    step: '03',
    title: 'Build in the open',
    body: 'Regular check-ins and working builds you can click through, so nothing is a surprise at the end.',
  },
  {
    step: '04',
    title: 'Hand over and support',
    body: 'Deployed, documented, and maintained — including new features and performance work as you grow.',
  },
]

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Testimonials' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]
