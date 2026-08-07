export type IconName =
  | 'phone'
  | 'mail'
  | 'pin'
  | 'linkedin'
  | 'github'
  | 'graduation'
  | 'globe'
  | 'code'
  | 'layers'
  | 'shield'
  | 'users'
  | 'star'
  | 'briefcase'
  | 'check'
  | 'certificate'
  | 'award'
  | 'badge'
  | 'aem'
  | 'veeva'
  | 'react'
  | 'node'
  | 'typescript'
  | 'postman'
  | 'jira'
  | 'git'
  | 'charles'
  | 'selenium'
  | 'alm'
  | 'nextjs'
  | 'guitar'
  | 'music'
  | 'japanese'
  | 'chip'
  | 'robot'
  | 'travel'
  | 'download'
  | 'arrow-right'
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'search'
  | 'document'
  | 'clipboard'
  | 'cloud'
  | 'gauge'
  | 'settings'
  | 'target'

export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  icon: IconName
  label: string
  href: string
}

export interface ExperienceItem {
  role: string
  company: string
  start: string
  end: string
  description: string
  tags: string[]
}

export interface SkillGroup {
  icon: IconName
  title: string
  items: string[]
}

export interface LabeledIcon {
  name: string
  icon: IconName
}

export interface ProjectItem {
  title: string
  description: string
  icons: IconName[]
}

export interface PersonalProject {
  title: string
  description: string
  image: string
  href?: string
}

export interface ProcessStep {
  step: string
  title: string
  icon: IconName
}

export interface BlogPost {
  title: string
  excerpt: string
  date: string
  icon: IconName
  href?: string
}
