export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  tags: string[]
  techStack: string[]
  keyFeatures: string[]
  totalTech: number
  mainFeatures: number
  media: ProjectMedia[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  year: number
  category: string
  color: string
}

export interface ProjectMedia {
  type: 'image' | 'video'
  src: string
  alt?: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  bio: string
  bioExtra: string
  avatar: string | null
  skills: string[]
  stats: ProfileStat[]
  social: SocialLink[]
}

export interface ProfileStat {
  value: string
  label: string
  accent: string
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}
