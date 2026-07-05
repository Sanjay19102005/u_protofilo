import { typingRoles } from './techStack'
import type { ChatResponse } from './aiResponses'
import { getAIResponse as baseGetAIResponse } from './aiResponses'

export type ConversationStage = 'greeting' | 'chatting' | 'thanked'

export interface ChatContext {
  stage: ConversationStage
  messageCount: number
  lastTopic?: string
}

const roleResponses: Record<string, ChatResponse> = {
  'full stack developer': {
    text: "💻 **Full Stack Developer** — that's Sanjay's core identity!\n\nHe builds end-to-end: React frontends, Flask/Python backends, real-time Socket apps, and AI-integrated dashboards. From Cryptora's security UI to EmotiCare's mental health platform — he ships the full pipeline.",
    followUps: ['Tell me about Cryptora', 'Skills', 'Projects'],
    actions: [{ label: 'View Projects', type: 'scroll', value: 'projects' }],
  },
  'technical trainer': {
    text: "🎓 **Technical Trainer** — Sanjay has mentored **100+ students**!\n\nHe runs hands-on workshops in Python, C, and Web Development, guides full project lifecycles, and manages large-scale tech events. He teaches by building alongside you — not just slides.",
    followUps: ['Training programs', 'Hire as trainer', 'Education'],
    actions: [{ label: 'Get in Touch', type: 'scroll', value: 'connect' }],
  },
  'cyber security enthusiast': {
    text: "🛡️ **Cyber Security Enthusiast** — Sanjay lives in the threat landscape!\n\nHe built **Cryptora** (AI threat intelligence) and **Shadow Trace** (dark web forensics). His approach: proactive defense, OSINT pipelines, and real-world digital investigation tools.",
    followUps: ['Cryptora', 'Shadow Trace', 'Cyber skills'],
    actions: [{ label: 'Explore Projects', type: 'scroll', value: 'projects' }],
  },
}

const flowResponses: Record<string, ChatResponse> = {
  hi: {
    text: "Hi! 👋 Welcome to Sanjay's portfolio.\n\nI'm his AI assistant — powered with **OpenCV** face recognition on his profile and deep knowledge of his work.\n\nAsk me anything: projects, skills, training, or how to collaborate. Where should we start?",
    followUps: ['Who is Sanjay?', 'Projects', 'Hire Sanjay', 'Download resume'],
  },

  'how are you': {
    text: "I'm running great — all systems green! ⚡\n\nSanjay's portfolio is live, OpenCV is scanning, and I'm ready to walk you through his M.Tech journey, patent-filed projects, and training work.\n\nWhat would you like to explore?",
    followUps: ['Projects', 'Education', 'Training'],
  },

  'who are you': {
    text: "I'm **Sanjay's AI Clone** 🤖 — a conversational guide built into this portfolio.\n\nI answer questions about Sanjay's:\n• Projects & patents\n• Skills & tech stack\n• Training & mentorship\n• Education at Sri Sairam Engineering College\n• How to hire or collaborate\n\nThink of me as his 24/7 digital twin!",
    followUps: ['Who is Sanjay?', 'What can you do?', 'Projects'],
  },

  'who is sanjay': {
    text: "👨‍💻 **Sanjay S** — Integrated M.Tech CS student, Full Stack Developer, Technical Trainer & Cyber Security Enthusiast.\n\n📍 Sri Sairam Engineering College, Chennai (4th Year)\n🏆 2 Patent-Filed Innovations\n🛡️ 6+ Advanced Projects\n👨‍🏫 100+ Students Mentored\n\nHe engineers secure, intelligent systems and mentors the next generation of developers.",
    followUps: ['Projects', 'Resume', 'Hire Sanjay', 'Training'],
    actions: [
      { label: 'Download Resume', type: 'download', value: '/Sanjay_S_Resume.pdf' },
      { label: 'LinkedIn', type: 'external', value: 'https://www.linkedin.com/in/sanjay-s-3116a8296' },
    ],
  },

  'what can you do': {
    text: "Here's what I can help with:\n\n✅ Explain all 6+ projects in detail\n✅ Share Sanjay's skills & tech stack\n✅ Talk about training & mentorship\n✅ Education & M.Tech journey\n✅ How to hire or collaborate\n✅ Download his resume\n✅ Connect you directly via **Chat with Me** tab\n\nJust type naturally — I understand conversational questions!",
    followUps: ['Projects', 'Skills', 'Contact', 'Resume'],
  },

  'good morning': {
    text: "Good morning! ☀️ Great time to explore what Sanjay has been building.\n\nWhether you're a recruiter, student, or collaborator — I'm here to help. What brings you here today?",
    followUps: ['Projects', 'Hire Sanjay', 'Training'],
  },

  'good evening': {
    text: "Good evening! 🌙 Thanks for stopping by Sanjay's portfolio.\n\nReady to dive into his cyber security projects, patent innovations, or training programs?",
    followUps: ['Cryptora', 'Projects', 'Contact'],
  },

  'good night': {
    text: "Good night! 🌙 Feel free to bookmark this portfolio and come back anytime.\n\nBefore you go — want a quick summary of Sanjay's top projects or resume?",
    followUps: ['Resume', 'Projects', 'Thank you'],
  },

  'thank you': {
    text: "You're very welcome! 🙏\n\nIt was great chatting with you. Sanjay loves connecting with people who are passionate about technology.\n\nFeel free to download his resume, explore projects, or message him directly. Wishing you an amazing day! ✨",
    followUps: ['Download resume', 'Contact'],
    actions: [
      { label: 'Download Resume', type: 'download', value: '/Sanjay_S_Resume.pdf' },
      { label: 'Connect', type: 'scroll', value: 'connect' },
    ],
  },

  'thanks': {
    text: "My pleasure! 😊 Happy to help anytime.\n\nIf Sanjay's work resonates with you, don't hesitate to reach out — he's always open to meaningful collaborations.",
    followUps: ['Hire Sanjay', 'Contact'],
  },

  help: {
    text: "🆘 **Quick Help Menu:**\n\nType any of these naturally:\n• \"Tell me about Cryptora\"\n• \"Is Sanjay available for hire?\"\n• \"What tech stack does he use?\"\n• \"Training programs\"\n• \"Download resume\"\n• \"Thank you\" / \"Bye\"\n\nOr tap the quick-reply chips below!",
    followUps: typingRoles.map((r) => `Are you a ${r}?`),
  },

  'nice to meet you': {
    text: "Nice to meet you too! 🤝\n\nI'm glad you're here. Sanjay's portfolio showcases some seriously impressive work — patent-filed innovations, cyber security platforms, and real mentorship impact.\n\nWhat would you like to know first?",
    followUps: ['Who is Sanjay?', 'Projects', 'Skills'],
  },

  'are you real': {
    text: "I'm Sanjay's **AI assistant** — not the real Sanjay, but I know his work inside out! 😄\n\nFor a direct conversation with Sanjay himself, switch to the **💬 Chat with Me** tab. He typically responds within 24 hours.",
    followUps: ['Chat with Sanjay', 'Projects', 'Hire Sanjay'],
    actions: [{ label: 'Connect', type: 'scroll', value: 'connect' }],
  },

  opencv: {
    text: "👁️ **OpenCV Integration Active!**\n\nThis chat uses OpenCV.js for real-time face detection on Sanjay's profile photo. When the camera scan runs, it detects facial landmarks and draws a cyan bounding box — the same computer vision tech Sanjay uses in projects like AgriNova and FluoTrack!",
    followUps: ['AgriNova', 'Projects', 'Skills'],
  },
}

function normalize(text: string) {
  return text.toLowerCase().trim().replace(/[?!.]+$/, '')
}

function matchTypingRole(input: string): ChatResponse | null {
  const lower = normalize(input)
  for (const role of typingRoles) {
    if (lower.includes(role.toLowerCase()) || lower.includes(role.split(' ')[0].toLowerCase())) {
      return roleResponses[role.toLowerCase()] ?? null
    }
  }
  if (/full\s*stack|fullstack/.test(lower)) return roleResponses['full stack developer']
  if (/trainer|training|teach/.test(lower) && /are you|is sanjay|you/.test(lower)) return roleResponses['technical trainer']
  if (/cyber|security|hacker/.test(lower) && /enthusiast|are you|into/.test(lower)) return roleResponses['cyber security enthusiast']
  return null
}

function matchFlow(input: string): ChatResponse | null {
  const lower = normalize(input)

  if (/^(hi|hello|hey|hola|namaste|vanakkam)\b/.test(lower)) return flowResponses.hi
  if (/how are you|how r u|how's it going|whats up|sup\b/.test(lower)) return flowResponses['how are you']
  if (/who are you|what are you/.test(lower)) return flowResponses['who are you']
  if (/who is sanjay|about sanjay|tell me about sanjay/.test(lower)) return flowResponses['who is sanjay']
  if (/what can you do|what do you do|help me|capabilities/.test(lower)) return flowResponses['what can you do']
  if (/good morning/.test(lower)) return flowResponses['good morning']
  if (/good evening/.test(lower)) return flowResponses['good evening']
  if (/good night/.test(lower)) return flowResponses['good night']
  if (/thank you|thanks a lot|much appreciated|appreciate it|thx/.test(lower)) return flowResponses['thank you']
  if (/^thanks\b/.test(lower)) return flowResponses.thanks
  if (/^help\b|need help/.test(lower)) return flowResponses.help
  if (/nice to meet you|pleased to meet/.test(lower)) return flowResponses['nice to meet you']
  if (/are you real|real sanjay|actual sanjay/.test(lower)) return flowResponses['are you real']
  if (/opencv|computer vision|face detect/.test(lower)) return flowResponses.opencv

  return null
}

function inferStage(input: string, ctx: ChatContext): ConversationStage {
  const lower = normalize(input)
  if (/thank|thanks|appreciate/.test(lower)) return 'thanked'
  if (ctx.messageCount <= 1) return 'greeting'
  return 'chatting'
}

export function getSmartResponse(input: string, ctx: ChatContext): ChatResponse {
  const flow = matchFlow(input)
  if (flow) return flow

  const role = matchTypingRole(input)
  if (role) return role

  // Natural question patterns
  const lower = normalize(input)
  if (/what (role|does he do|is his role)/.test(lower)) {
    return roleResponses['full stack developer']
  }
  if (/can (i|we) hire|available for work|looking for job/.test(lower)) {
    return baseGetAIResponse('hire')
  }
  if (/where.*college|which college|studying where/.test(lower)) {
    return baseGetAIResponse('education')
  }
  if (/how many project/.test(lower)) {
    return baseGetAIResponse('projects')
  }
  if (/patent/.test(lower)) {
    return baseGetAIResponse('patents')
  }

  const base = baseGetAIResponse(input)

  // Context-aware wrap-up nudge after several messages
  if (ctx.messageCount >= 5 && ctx.stage === 'chatting') {
    return {
      ...base,
      followUps: [...(base.followUps ?? []), 'Thank you', 'Contact Sanjay'],
    }
  }

  return base
}

export function updateContext(input: string, ctx: ChatContext): ChatContext {
  return {
    stage: inferStage(input, ctx),
    messageCount: ctx.messageCount + 1,
    lastTopic: normalize(input).slice(0, 40),
  }
}

export const initialContext: ChatContext = { stage: 'greeting', messageCount: 0 }
