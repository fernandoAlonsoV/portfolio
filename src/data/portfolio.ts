import type {
  BlogPost,
  ExperienceItem,
  LabeledIcon,
  NavLink,
  PersonalProject,
  ProcessStep,
  ProjectItem,
  SkillGroup,
  SocialLink,
} from '../types'

const base = import.meta.env.BASE_URL

export const profile = {
  initials: 'LF',
  firstName: 'Luis Fernando',
  lastName: 'Alonso Velazquez',
  role: 'Software Engineer',
  headline: ['I build digital experiences that ', 'drive impact', ' at scale.'] as const,
  summary:
    'Software Engineer with expertise in Adobe Experience Manager (AEM), Veeva Publishing, Digital Content Operations, and Quality Engineering in regulated pharmaceutical environments.',
  tagline: 'Building enterprise digital experiences with quality, scalability and impact.',
  photo: `${base}profile.webp`,
  photoFallback: `${base}profile.jpg`,
  email: 'lfernando.alonsov@gmail.com',
  cvUrl: 'https://fernandoalonsov.github.io/resume/',
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'How I Work', href: '#how-i-work' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#about' },
]

export const socials: SocialLink[] = [
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/lfernando-av/' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/fernandoAlonsoV' },
  { icon: 'mail', label: 'Email', href: 'mailto:lfernando.alonsov@gmail.com' },
]

export const heroHighlights: LabeledIcon[] = [
  { name: 'AEM', icon: 'aem' },
  { name: 'Veeva', icon: 'veeva' },
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'node' },
  { name: 'QA & Testing', icon: 'shield' },
]

export const experience: ExperienceItem[] = [
  {
    role: 'Software Engineer – OSP (CAWebSupport)',
    company: 'Page Consulting / AstraZeneca',
    start: '2026',
    end: 'Present',
    description:
      'Driving digital content operations and publishing through AEM and Veeva platforms for global pharmaceutical brands.',
    tags: ['AEM', 'Veeva Vault', 'Veeva CRM', 'Digital Operations', 'QA', 'Stakeholder Management'],
  },
  {
    role: 'QA Analyst – Digital Wealth (Investment & Retirement Platforms)',
    company: 'IDS Comercial TI',
    start: 'Feb 2025',
    end: 'Feb 2026',
    description:
      'Functional, integration and API testing for enterprise investment and retirement platforms using Postman, Charles Proxy, Jira and ALM.',
    tags: ['Postman', 'Charles Proxy', 'ALM', 'Jira', 'API Testing', 'Agile'],
  },
  {
    role: 'Front-End Developer',
    company: 'OCC Mundial',
    start: 'Jul 2023',
    end: 'Feb 2024',
    description:
      'Enterprise web applications with React, TypeScript and Node.js, building reusable components for recruitment and payment flows.',
    tags: ['React', 'TypeScript', 'Node.js', 'SASS', 'Redux', 'Next.js'],
  },
  {
    role: 'Jr JavaScript Engineer',
    company: 'EPAM Systems',
    start: 'Dec 2021',
    end: 'Oct 2022',
    description:
      'Modern interfaces for international clients with React, Angular and Node.js, applying SOLID principles and testing best practices.',
    tags: ['React', 'Angular', 'JavaScript', 'Node.js', 'Jest', 'MongoDB'],
  },
  {
    role: 'Jr FullStack Engineer',
    company: 'DESITEG',
    start: 'Apr 2020',
    end: 'Dec 2021',
    description:
      'ERP modules for sales, inventory, payroll, accounting and point of sale built with Laravel, PHP, React and MySQL.',
    tags: ['Laravel', 'PHP', 'React', 'MySQL', 'API', 'ERP'],
  },
  {
    role: 'QA Analyst',
    company: 'Deloitte',
    start: 'Aug 2019',
    end: 'Mar 2020',
    description:
      "Functional, regression and cross-platform testing for Disney's global digital ecosystem across browsers and devices.",
    tags: ['Manual Testing', 'Regression Testing', 'Cross-browser Testing', 'Jira', 'Agile'],
  },
]

export const industries: string[] = [
  'Pharmaceutical',
  'Financial Services',
  'Travel',
  'ERP / Business Systems',
  'Recruitment',
]

export const platforms: LabeledIcon[] = [
  { name: 'AEM', icon: 'aem' },
  { name: 'Veeva', icon: 'veeva' },
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'node' },
  { name: 'Postman', icon: 'postman' },
  { name: 'Charles Proxy', icon: 'charles' },
  { name: 'Jira', icon: 'jira' },
  { name: 'ALM', icon: 'alm' },
]

export const skills: SkillGroup[] = [
  {
    icon: 'code',
    title: 'Development',
    items: ['React / Next.js', 'TypeScript / JavaScript', 'Node.js / Express', 'HTML5 / CSS3 / SASS', 'Laravel / PHP'],
  },
  {
    icon: 'layers',
    title: 'Enterprise Platforms',
    items: [
      'Adobe Experience Manager',
      'Veeva Vault',
      'Veeva CRM',
      'Content Publishing',
      'Digital Asset Management',
    ],
  },
  {
    icon: 'shield',
    title: 'QA & Testing',
    items: ['Manual Testing', 'API Testing (Postman)', 'Charles Proxy', 'Selenium', 'ALM / Jira'],
  },
  {
    icon: 'users',
    title: 'Digital Operations',
    items: [
      'Content Validation',
      'Metadata & URL Validation',
      'Accessibility',
      'Compliance Workflows',
      'Change Request Management',
    ],
  },
  {
    icon: 'star',
    title: 'Other Skills',
    items: [
      'Stakeholder Management',
      'Process Improvement',
      'Documentation',
      'Microsoft Excel',
      'Microsoft PowerPoint',
    ],
  },
]

export const professionalProjects: ProjectItem[] = [
  {
    title: 'AEM Publishing Workflow',
    description: 'End-to-end content lifecycle from authoring to live.',
    icons: ['aem', 'settings'],
  },
  {
    title: 'Veeva Content Deployment',
    description: 'Content deployment and validation using Veeva Vault & CRM.',
    icons: ['veeva'],
  },
  {
    title: 'Digital Asset QA',
    description: 'Quality assurance process for digital assets and metadata.',
    icons: ['clipboard'],
  },
  {
    title: 'Content Change Management',
    description: 'Stakeholder requests, approvals and accurate implementation.',
    icons: ['users'],
  },
]

export const personalProjects: PersonalProject[] = [
  {
    title: 'Restaurant QR Menu',
    description: 'PWA for digital menus with QR, admin panel and analytics.',
    image: `${base}projects/qr-menu.webp`,
    href: 'https://github.com/fernandoAlonsoV/antojos-cafe-y-mas',
  },
  {
    title: 'AI Assistant with Voice',
    description: 'AI assistant integrated with voice commands and NLP.',
    image: '',
  },
]

export const processSteps: ProcessStep[] = [
  { step: '01', title: 'Requirement', icon: 'document' },
  { step: '02', title: 'Analysis', icon: 'search' },
  { step: '03', title: 'Development', icon: 'code' },
  { step: '04', title: 'Testing', icon: 'clipboard' },
  { step: '05', title: 'Deployment', icon: 'cloud' },
  { step: '06', title: 'Monitoring', icon: 'gauge' },
]

export const blogPosts: BlogPost[] = [
  {
    title: 'Working with Adobe Experience Manager in Enterprise Projects',
    excerpt: 'Architecture, components, and best practices.',
    date: 'May 5, 2024',
    icon: 'document',
  },
  {
    title: 'Quality Assurance in Digital Content Operations',
    excerpt: 'How QA ensures compliance and great user experiences.',
    date: 'Apr 18, 2024',
    icon: 'shield',
  },
  {
    title: 'Debugging APIs Like a Pro with Charles Proxy',
    excerpt: 'Tips, filters and real-world examples.',
    date: 'Mar 30, 2024',
    icon: 'charles',
  },
]
