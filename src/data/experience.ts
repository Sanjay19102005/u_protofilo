export interface ExperienceItem {
  id: string
  title: string
  organization: string
  period: string
  description: string
  highlights: string[]
  type: 'mentorship' | 'internship' | 'freelance'
}

export const experiences: ExperienceItem[] = [
  {
    id: 'freelance-trainer',
    title: 'Freelance Trainer & Project Mentor',
    organization: 'Independent',
    period: '2023 — Present',
    description:
      'Hands-on guidance to students in project development, Python/C/Web Dev programming workshops, and large-scale technical event management.',
    highlights: [
      'Mentored 100+ students through end-to-end project development',
      'Conducted Python, C, and Web Development workshops',
      'Managed large-scale technical events and hackathons',
    ],
    type: 'freelance',
  },
  {
    id: 'vulture-lines',
    title: 'Software Development Intern',
    organization: 'Vulture Lines Tech Management',
    period: '2024',
    description:
      'Developed "EmotiCare", an NLP-powered conversational mental health app using GenAI, React, Flask, and Socket programming for real-time interaction.',
    highlights: [
      'Built EmotiCare — NLP-powered mental health conversational app',
      'Implemented real-time chat with Socket programming',
      'Stack: React, Flask, GenAI, NLP',
    ],
    type: 'internship',
  },
  {
    id: 'internpe',
    title: 'Python Development Intern',
    organization: 'InternPe',
    period: '2023',
    description:
      'Python GUI interactive application development and algorithmic logic construction.',
    highlights: [
      'Developed interactive Python GUI applications',
      'Designed and implemented algorithmic logic modules',
      'Strengthened core programming fundamentals',
    ],
    type: 'internship',
  },
]
