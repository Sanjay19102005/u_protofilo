export interface ChatAction {
  label: string
  type: 'scroll' | 'download' | 'mailto' | 'external'
  value: string
}

export interface ChatResponse {
  text: string
  followUps?: string[]
  actions?: ChatAction[]
}

export interface QuickReply {
  id: string
  label: string
  emoji: string
  trigger: string
}

export const quickReplies: QuickReply[] = [
  { id: 'cryptora', label: 'Cryptora', emoji: '🛡️', trigger: 'cryptora' },
  { id: 'hire', label: 'Hire Me', emoji: '🚀', trigger: 'hire' },
  { id: 'resume', label: 'Resume', emoji: '📄', trigger: 'resume' },
  { id: 'training', label: 'Training', emoji: '🎓', trigger: 'training' },
  { id: 'projects', label: 'All Projects', emoji: '💡', trigger: 'projects' },
  { id: 'contact', label: 'Contact', emoji: '✉️', trigger: 'contact' },
]

const responses: Record<string, ChatResponse> = {
  greeting: {
    text: "Hey there! 👋 I'm Sanjay's AI — his digital engineering twin.\n\nI know everything about his projects, patents, training programs, and how he builds secure intelligent systems. Pick a quick topic below or just ask me anything!",
    followUps: ['Tell me about Cryptora', 'What makes Sanjay unique?', 'Download resume'],
    actions: [
      { label: 'View Projects', type: 'scroll', value: 'projects' },
      { label: 'Download Resume', type: 'download', value: '/Sanjay_S_Resume.pdf' },
    ],
  },

  cryptora: {
    text: "🛡️ **Cryptora** is Sanjay's flagship creation — an AI-powered cybersecurity & threat intelligence platform.\n\nIt doesn't just detect threats — it predicts them. Built with Python, ML pipelines, and a full-stack dashboard for real-time security monitoring.\n\nSanjay designed it with a hacker's mindset and an engineer's precision. Want to explore Shadow Trace next?",
    followUps: ['Shadow Trace', 'Cyber skills', 'Hire Sanjay'],
    actions: [{ label: 'See All Projects', type: 'scroll', value: 'projects' }],
  },

  'shadow-trace': {
    text: "🔍 **Shadow Trace** — advanced cyber investigation & dark web monitoring.\n\nBuilt for digital forensics teams who need actionable intelligence. OSINT pipelines, threat correlation, and forensic-grade reporting.\n\nPairs perfectly with Cryptora as Sanjay's cyber security duo.",
    followUps: ['Cryptora', 'More projects', 'Contact Sanjay'],
  },

  agrinova: {
    text: "🌾 **AgriNova** — Patent-Filed! 🏆\n\nAI + IoT smart agriculture platform for crop health monitoring & disease prediction. Computer vision, sensor fusion, and predictive ML models working in the field — literally.",
    followUps: ['NaviCarriere', 'IoT projects', 'Patents'],
  },

  navicarriere: {
    text: "🧭 **NaviCarriere** — Also Patent-Filed! 🏆\n\nNext-gen AI career navigation system. Skill mapping, intelligent recommendations, and personalized career paths powered by NLP and GenAI.",
    followUps: ['AgriNova', 'AcadMate', 'Education'],
  },

  acadmate: {
    text: "📚 **AcadMate** — AI academic assistant for personalized learning.\n\nBorn from Sanjay mentoring 100+ students. Smart study plans, productivity tools, and an AI tutor that actually understands student workflows.",
    followUps: ['Training programs', 'Hire as trainer', 'Skills'],
  },

  fluotrack: {
    text: "🔬 **FluoTrack** — Intelligent microplastics tracking with real-time IoT analytics.\n\nEnvironmental tech meets hardware engineering. Sensor networks + data pipelines for monitoring microplastic levels.",
    followUps: ['AgriNova', 'All projects'],
  },

  hire: {
    text: "🚀 **Let's build something incredible together!**\n\nSanjay brings:\n• Integrated M.Tech CS from Sri Sairam Engineering College\n• 6+ production-grade projects (2 patent-filed)\n• 100+ students mentored\n• Full Stack + AI + Cybersecurity expertise\n• Real internship experience (Vulture Lines, InternPe)\n\nHe's open to internships, freelance projects, training contracts, and full-time roles. Let's talk!",
    followUps: ['Send a message', 'View resume', 'LinkedIn'],
    actions: [
      { label: 'Chat with Sanjay', type: 'scroll', value: 'connect' },
      { label: 'Download Resume', type: 'download', value: '/Sanjay_S_Resume.pdf' },
      { label: 'LinkedIn', type: 'external', value: 'https://www.linkedin.com/in/sanjay-s-3116a8296' },
    ],
  },

  resume: {
    text: "📄 **Sanjay's Resume Highlights:**\n\n🎓 Master of Technology in Computer Science\n🏫 4th Year Integrated M.Tech CSE — Sri Sairam Engineering College, Chennai\n💼 Full Stack Developer & Technical Trainer\n🏆 2 Patent-Filed Innovations (AgriNova, NaviCarriere)\n🛡️ 6+ Advanced Projects\n👨‍🏫 100+ Students Mentored\n\nDownload the full PDF below!",
    actions: [
      { label: '⬇️ Download PDF', type: 'download', value: '/Sanjay_S_Resume.pdf' },
    ],
    followUps: ['Hire Sanjay', 'Projects', 'Training'],
  },

  training: {
    text: "🎓 **Sanjay the Trainer** — this is where he truly shines!\n\n• Hands-on Python, C & Web Dev workshops\n• End-to-end project mentorship for students\n• Large-scale technical event management\n• 100+ students guided from zero to shipped projects\n\nHe doesn't just teach theory — he engineers alongside you.",
    followUps: ['Hire as trainer', 'Education', 'Contact'],
    actions: [{ label: 'Get in Touch', type: 'scroll', value: 'connect' }],
  },

  education: {
    text: "🎓 Sanjay is pursuing **Master of Technology in Computer Science** — currently in his **4th Year of Integrated M.Tech in Computer Science and Engineering** at **Sri Sairam Engineering College, Chennai**.\n\nHis academics fuel his engineering — every semester produces real projects. Cryptora, AgriNova, patent filings — all born from learning by building.",
    followUps: ['Projects', 'Skills', 'Resume'],
  },

  skills: {
    text: "⚡ **Tech Arsenal:**\n\n**Languages:** Python, C, Java, JavaScript, HTML, CSS\n**Frameworks:** React, Flask\n**Specialized:** UI/UX (Figma), AI/Prompt Engineering, Technical Training\n**Domains:** Cybersecurity, IoT, Full Stack, EdTech, GenAI\n\nSanjay is a polyglot engineer who ships across the entire stack.",
    followUps: ['Projects', 'Training', 'Hire'],
    actions: [{ label: 'Tech Stack', type: 'scroll', value: 'home' }],
  },

  projects: {
    text: "💡 **Project Vault (6+ Advanced Builds):**\n\n🛡️ Cryptora — AI Cybersecurity\n🔍 Shadow Trace — Dark Web Forensics\n🔬 FluoTrack — Microplastics IoT\n🌾 AgriNova — Patent Smart Agriculture\n🧭 NaviCarriere — Patent Career AI\n📚 AcadMate — AI Academic Assistant\n\nScroll to the Projects section for the full interactive showcase!",
    actions: [{ label: 'Explore Projects', type: 'scroll', value: 'projects' }],
    followUps: ['Cryptora', 'Patents', 'Hire'],
  },

  experience: {
    text: "💼 **Experience Timeline:**\n\n1️⃣ **Freelance Trainer** — 100+ students mentored, workshops, events\n2️⃣ **Vulture Lines** — Built EmotiCare (NLP mental health app)\n3️⃣ **InternPe** — Python GUI & algorithms\n\nSanjay codes by day, mentors by passion.",
    actions: [{ label: 'View Timeline', type: 'scroll', value: 'experience' }],
    followUps: ['EmotiCare', 'Training', 'Resume'],
  },

  emoticare: {
    text: "💚 **EmotiCare** — NLP-powered mental health conversational app.\n\nBuilt at Vulture Lines Tech Management:\n• GenAI conversational support\n• React frontend + Flask backend\n• Real-time Socket.io interactions\n• Empathetic NLP responses\n\nOne of Sanjay's most impactful builds.",
    followUps: ['Experience', 'Skills', 'Hire'],
  },

  contact: {
    text: "✉️ **Let's connect!**\n\nSanjay is always excited to collaborate on meaningful tech.\n\n• Email: sanjayraj19.2005@gmail.com\n• WhatsApp/Phone: +91 9944547321\n• LinkedIn: sanjay-s-3116a8296\n• GitHub: github.com/Sanjay19102005\n\nSwitch to **Chat with Me** tab for a direct message or scroll to the Connect section!\n\nResponse time: Usually within 24 hours! ⚡",
    actions: [
      { label: 'Open Connect', type: 'scroll', value: 'connect' },
      { label: 'LinkedIn', type: 'external', value: 'https://www.linkedin.com/in/sanjay-s-3116a8296' },
      { label: 'GitHub', type: 'external', value: 'https://github.com/Sanjay19102005' },
    ],
    followUps: ['Hire Sanjay', 'Resume', 'Projects'],
  },

  unique: {
    text: "✨ **What makes Sanjay different?**\n\nHe's not just a developer — he's a builder, mentor, and innovator rolled into one.\n\n🏆 2 patent-filed projects before graduating\n🛡️ Deep cyber security + AI expertise\n👨‍🏫 100+ real students mentored\n🔧 Ships full-stack from IoT sensors to React dashboards\n🎯 Engineering mindset: solve real problems, not toy demos",
    followUps: ['Projects', 'Hire', 'Training'],
  },

  patents: {
    text: "🏆 **Patent-Filed Innovations:**\n\n1. **AgriNova** — AI + IoT smart agriculture with crop disease prediction\n2. **NaviCarriere** — AI-powered career navigation & skill mapping\n\nBoth combine cutting-edge AI with real-world problem solving. Sanjay doesn't just build — he innovates.",
    followUps: ['AgriNova', 'NaviCarriere', 'All projects'],
  },

  default: {
    text: "Hmm, great question! 🤔 I'm Sanjay's AI and I know a lot about his work.\n\nTry asking about:\n• His projects (Cryptora, AgriNova...)\n• Training & mentorship\n• Skills & tech stack\n• How to hire or collaborate\n\nOr tap a quick reply below!",
    followUps: ['Projects', 'Hire Sanjay', 'Resume', 'Training'],
  },
}

function matchKeyword(input: string): ChatResponse {
  const lower = input.toLowerCase()

  if (/hello|hi|hey|greetings|sup|yo/.test(lower)) return responses.greeting
  if (/cryptora|cyber.*platform|threat.*intel/.test(lower)) return responses.cryptora
  if (/shadow.*trace|dark.*web|forensic/.test(lower)) return responses['shadow-trace']
  if (/agrinova|agriculture|crop|farming/.test(lower)) return responses.agrinova
  if (/navicarriere|career.*nav/.test(lower)) return responses.navicarriere
  if (/acadmate|academic|edtech/.test(lower)) return responses.acadmate
  if (/fluotrack|microplastic/.test(lower)) return responses.fluotrack
  if (/hire|job|opportunit|collaborat|work.*with/.test(lower)) return responses.hire
  if (/resume|cv|curriculum|download.*pdf/.test(lower)) return responses.resume
  if (/train|mentor|workshop|teach/.test(lower)) return responses.training
  if (/education|m\.?tech|college|degree|sairam/.test(lower)) return responses.education
  if (/skill|tech.*stack|language|framework/.test(lower)) return responses.skills
  if (/project|portfolio|build/.test(lower)) return responses.projects
  if (/experience|intern|vulture|internpe/.test(lower)) return responses.experience
  if (/emoticare|mental.*health/.test(lower)) return responses.emoticare
  if (/contact|email|linkedin|github|reach|message/.test(lower)) return responses.contact
  if (/unique|different|special|why.*sanjay/.test(lower)) return responses.unique
  if (/patent/.test(lower)) return responses.patents

  return responses.default
}

export function getAIResponse(input: string): ChatResponse {
  return matchKeyword(input)
}

export function getQuickReplyResponse(trigger: string): ChatResponse {
  return responses[trigger.toLowerCase()] ?? responses.default
}
