export type ProjectCategory = 'all' | 'ai-cyber' | 'iot-hardware' | 'fullstack'

export interface Project {
  id: string
  title: string
  description: string
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  github?: string
  live?: string
  patentFiled?: boolean
}

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai-cyber', label: 'AI & Cyber' },
  { id: 'iot-hardware', label: 'IoT & Hardware' },
  { id: 'fullstack', label: 'Full Stack' },
]

export const projects: Project[] = [
  {
    id: 'cryptora',
    title: 'Cryptora',
    description:
      'AI-powered cybersecurity & threat intelligence platform for proactive digital security monitoring.',
    category: 'ai-cyber',
    tags: ['Python', 'AI/ML', 'Cybersecurity', 'Threat Intel'],
    github: '#',
    live: '#',
  },
  {
    id: 'shadow-trace',
    title: 'Shadow Trace',
    description:
      'Advanced cyber investigation and dark web monitoring system for threat detection and digital forensics.',
    category: 'ai-cyber',
    tags: ['Python', 'OSINT', 'Forensics', 'Dark Web'],
    github: '#',
    live: '#',
  },
  {
    id: 'fluotrack',
    title: 'FluoTrack',
    description:
      'Intelligent tracking and real-time analytics solution for Microplastics.',
    category: 'iot-hardware',
    tags: ['IoT', 'Analytics', 'Python', 'Sensors'],
    github: '#',
    live: '#',
  },
  {
    id: 'agrinova',
    title: 'AgriNova',
    description:
      'AI and IoT-powered smart agriculture platform for crop health monitoring and disease prediction.',
    category: 'iot-hardware',
    tags: ['AI', 'IoT', 'Computer Vision', 'Agriculture'],
    patentFiled: true,
    github: '#',
    live: '#',
  },
  {
    id: 'navicarriere',
    title: 'NaviCarriere',
    description:
      'Next-generation AI career navigation and guidance system.',
    category: 'ai-cyber',
    tags: ['AI', 'NLP', 'Career Tech', 'GenAI'],
    patentFiled: true,
    github: '#',
    live: '#',
  },
  {
    id: 'acadmate',
    title: 'AcadMate',
    description:
      'AI-powered academic assistant platform for personalized student learning and productivity.',
    category: 'fullstack',
    tags: ['React', 'Python', 'AI', 'EdTech'],
    github: '#',
    live: '#',
  },
]
