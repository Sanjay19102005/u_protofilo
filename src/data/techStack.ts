export interface TechItem {
  name: string
  logo: string
  color: string
}

export interface TechCategory {
  id: string
  label: string
  items: TechItem[]
}

const devicon = (name: string, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`

export const techCategories: TechCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: [
      { name: 'Python', logo: devicon('python'), color: '#3776AB' },
      { name: 'C', logo: devicon('c'), color: '#A8B9CC' },
      { name: 'Java', logo: devicon('java'), color: '#ED8B00' },
      { name: 'JavaScript', logo: devicon('javascript'), color: '#F7DF1E' },
      { name: 'HTML', logo: devicon('html5'), color: '#E34F26' },
      { name: 'CSS', logo: devicon('css3'), color: '#1572B6' },
    ],
  },
  {
    id: 'specialized',
    label: 'Specialized',
    items: [
      { name: 'UI/UX (Figma)', logo: devicon('figma'), color: '#F24E1E' },
      { name: 'AI / Prompt Engineering', logo: 'https://cdn.simpleicons.org/openai/06b6d4', color: '#06b6d4' },
      { name: 'Technical Training', logo: 'https://cdn.simpleicons.org/googleclassroom/10b981', color: '#10b981' },
    ],
  },
]

export const stats = [
  { value: '6+', label: 'Advanced Projects', accent: 'cyan' as const },
  { value: '2', label: 'Patent-Filed Innovations', accent: 'emerald' as const },
  { value: '100+', label: 'Students Mentored', accent: 'cyan' as const },
  { value: '3+', label: 'Years Engineering', accent: 'emerald' as const },
]

export const typingRoles = [
  'Full Stack Developer',
  'Technical Trainer',
  'Cyber Security Enthusiast',
]
