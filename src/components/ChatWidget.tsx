import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles, Mail, CheckCircle, Eye } from 'lucide-react'
import { getQuickReplyResponse, type ChatResponse, type ChatAction } from '../data/aiResponses'
import { getSmartResponse, updateContext, initialContext, type ChatContext } from '../data/chatEngine'
import { scrollToSection } from '../hooks/useScrollSpy'
import { useOpenCVScan } from '../hooks/useOpenCVScan'
import ProfileAvatar from './ProfileAvatar'
import { PROFILE_NAME } from '../constants/profile'

type ChatMode = 'ai' | 'direct'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  response?: ChatResponse
  isTyping?: boolean
}

const starterReplies = [
  { label: '👋 Hi', text: 'Hi' },
  { label: '🛡️ Cryptora', text: 'Tell me about Cryptora' },
  { label: '🚀 Hire', text: 'Hire Sanjay' },
  { label: '📄 Resume', text: 'Download resume' },
  { label: '🙏 Thanks', text: 'Thank you' },
]

function TypewriterText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setDone(true)
        onComplete?.()
      }
    }, 10)
    return () => clearInterval(interval)
  }, [text, onComplete])

  return (
    <span>
      {displayed.split('\n').map((line, idx, arr) => (
        <span key={idx}>
          {line.split(/(\*\*[^*]+\*\*)/).map((part, pi) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={pi} className="text-white">{part.slice(2, -2)}</strong>
              : <span key={pi}>{part}</span>,
          )}
          {idx < arr.length - 1 && <br />}
        </span>
      ))}
      {!done && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-cyan-electric" />}
    </span>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-cyan-electric to-purple-500" animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  )
}

function renderContent(content: string) {
  return content.split('\n').map((line, i, arr) => (
    <span key={i}>
      {line.split(/(\*\*[^*]+\*\*)/).map((part, pi) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={pi} className="text-white">{part.slice(2, -2)}</strong>
          : <span key={pi}>{part}</span>,
      )}
      {i < arr.length - 1 && <br />}
    </span>
  ))
}

function handleAction(action: ChatAction) {
  switch (action.type) {
    case 'scroll': scrollToSection(action.value); break
    case 'download': window.open(action.value, '_blank'); break
    case 'mailto': window.location.href = action.value; break
    case 'external': window.open(action.value, '_blank'); break
  }
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<ChatMode>('ai')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [chatContext, setChatContext] = useState<ChatContext>(initialContext)
  const [directForm, setDirectForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [directSent, setDirectSent] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { status: cvStatus, isScanning } = useOpenCVScan(isOpen)

  const initAI = useCallback(() => {
    const greeting = getQuickReplyResponse('greeting')
    setMessages([{
      id: 'welcome',
      role: 'assistant',
      content: `Hi! 👋 I'm ${PROFILE_NAME}'s AI assistant with **OpenCV** face recognition.\n\nI can walk you through his M.Tech journey, projects, patents, training work, and more. Try saying **Hi**, ask about his roles, or type **Thank you** when you're done!\n\nWhat would you like to know?`,
      response: greeting,
      isTyping: true,
    }])
    setChatContext(initialContext)
  }, [])

  useEffect(() => {
    if (isOpen && mode === 'ai' && messages.length === 0) initAI()
  }, [isOpen, mode, messages.length, initAI])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300)
  }, [isOpen, mode])

  function addAIResponse(response: ChatResponse) {
    setIsThinking(true)
    const thinkTime = 500 + Math.random() * 700
    setTimeout(() => {
      setIsThinking(false)
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: response.text, response, isTyping: true },
      ])
    }, thinkTime)
  }

  function handleSend(text?: string) {
    const userText = (text ?? input).trim()
    if (!userText) return

    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', content: userText }])
    setInput('')
    setChatContext((ctx) => updateContext(userText, ctx))
    addAIResponse(getSmartResponse(userText, chatContext))
  }

  function handleDirectSend(type: 'email' | 'whatsapp') {
    if (!directForm.name || !directForm.email || !directForm.phone || !directForm.message) return
    if (type === 'email') {
      const subject = encodeURIComponent(`Portfolio Message from ${directForm.name}`)
      const body = encodeURIComponent(`Name: ${directForm.name}\nEmail: ${directForm.email}\nPhone: ${directForm.phone}\n\n${directForm.message}`)
      window.open(`mailto:sanjayraj19.2005@gmail.com?subject=${subject}&body=${body}`, '_blank')
    } else if (type === 'whatsapp') {
      const text = encodeURIComponent(`*New Portfolio Message*\n\n*Name:* ${directForm.name}\n*Email:* ${directForm.email}\n*Phone:* ${directForm.phone}\n*Message:* ${directForm.message}`)
      window.open(`https://wa.me/919944547321?text=${text}`, '_blank')
    }
    setDirectSent(true)
    setDirectForm({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setDirectSent(false), 5000)
  }

  function markTyped(id: string) {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isTyping: false } : m)))
  }

  const cvLabel = cvStatus === 'detected' ? 'OpenCV · Face Detected' : cvStatus === 'loading' ? 'OpenCV · Scanning...' : 'OpenCV · Active'

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="fixed bottom-28 right-4 z-50 flex h-[min(640px,calc(100vh-9rem))] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-purple-500/10 sm:right-6"
            style={{ background: 'linear-gradient(165deg, rgba(15,15,25,0.97) 0%, rgba(9,9,11,0.98) 100%)' }}
          >
            <div className="relative overflow-hidden px-5 py-4">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-electric/20 via-purple-500/20 to-pink-500/20" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {mode === 'ai' ? (
                    <ProfileAvatar size="md" showRing showScan={isScanning} />
                  ) : (
                    <ProfileAvatar size="md" showRing />
                  )}
                  <div>
                    <p className="text-sm font-bold text-white">{mode === 'ai' ? `${PROFILE_NAME} AI` : `Chat with ${PROFILE_NAME}`}</p>
                    <p className="flex items-center gap-1 text-xs text-emerald-neon">
                      <Sparkles className="h-3 w-3" />
                      {mode === 'ai' ? cvLabel : 'Direct message · Real human'}
                    </p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {mode === 'ai' && cvStatus === 'detected' && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="relative mt-3 flex items-center gap-2 rounded-xl border border-cyan-electric/20 bg-cyan-electric/5 px-3 py-2">
                  <Eye className="h-3.5 w-3.5 text-cyan-electric" />
                  <p className="text-[10px] font-medium text-cyan-electric">OpenCV face detection locked on Sanjay's profile</p>
                </motion.div>
              )}

              <div className="relative mt-4 flex rounded-xl bg-black/30 p-1">
                {(['ai', 'direct'] as const).map((m) => (
                  <button key={m} onClick={() => setMode(m)} className={`relative flex-1 rounded-lg py-2 text-xs font-bold ${mode === m ? 'text-white' : 'text-zinc-500'}`}>
                    {mode === m && (
                      <motion.div layoutId="chat-tab" className="absolute inset-0 rounded-lg border border-white/10 bg-gradient-to-r from-cyan-electric/30 to-purple-500/30" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                    )}
                    <span className="relative z-10">{m === 'ai' ? '🤖 AI Clone' : '💬 Chat with Me'}</span>
                  </button>
                ))}
              </div>
            </div>

            {mode === 'ai' && (
              <>
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                  {messages.map((msg) => (
                    <motion.div key={msg.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.role === 'assistant' && (
                        <div className="mr-2 mt-1 shrink-0">
                          <ProfileAvatar size="sm" showRing={false} />
                        </div>
                      )}

                      <div className="max-w-[80%]">
                        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-gradient-to-r from-cyan-electric to-purple-500 font-medium text-white' : 'border border-white/8 bg-white/[0.04] text-zinc-300'}`}>
                          {msg.role === 'assistant' && msg.isTyping
                            ? <TypewriterText text={msg.content} onComplete={() => markTyped(msg.id)} />
                            : renderContent(msg.content)}
                        </div>
                        {msg.role === 'assistant' && msg.response && !msg.isTyping && (
                          <div className="mt-2 space-y-2">
                            {msg.response.actions && (
                              <div className="flex flex-wrap gap-1.5">
                                {msg.response.actions.map((action) => (
                                  <button key={action.label} onClick={() => handleAction(action)} className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-[11px] font-semibold text-purple-300 hover:scale-105 hover:bg-purple-500/20">
                                    {action.label}
                                  </button>
                                ))}
                              </div>
                            )}
                            {msg.response.followUps && (
                              <div className="flex flex-wrap gap-1.5">
                                {msg.response.followUps.map((fu) => (
                                  <button key={fu} onClick={() => handleSend(fu)} className="rounded-full border border-cyan-electric/20 bg-cyan-electric/5 px-2.5 py-1 text-[10px] font-medium text-cyan-electric hover:bg-cyan-electric/15">
                                    {fu}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {isThinking && (
                    <div className="flex justify-start">
                      <div className="mr-2 mt-1 shrink-0"><ProfileAvatar size="sm" showRing={false} /></div>
                      <div className="rounded-2xl border border-white/8 bg-white/[0.04]"><TypingIndicator /></div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="flex gap-2 overflow-x-auto border-t border-white/5 px-4 py-2.5 scrollbar-none">
                  {starterReplies.map((sr) => (
                    <button key={sr.label} onClick={() => handleSend(sr.text)} className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-zinc-400 hover:border-purple-500/30 hover:text-purple-300">
                      {sr.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 border-t border-white/5 px-4 py-3">
                  <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Say Hi, ask anything, or Thank you..." className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-purple-500/40" />
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleSend()} disabled={!input.trim()} className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 text-white disabled:opacity-40">
                    <Send className="h-4 w-4" />
                  </motion.button>
                </div>
              </>
            )}

            {mode === 'direct' && (
              <div className="flex flex-1 flex-col px-5 py-4 overflow-y-auto">
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-pink-500/20 bg-pink-500/5 p-4 shrink-0">
                  <ProfileAvatar size="md" showRing />
                  <div>
                    <p className="text-sm font-semibold text-pink-300">Message {PROFILE_NAME} directly</p>
                    <p className="text-xs text-zinc-400">Send an email or WhatsApp message directly.</p>
                  </div>
                </div>
                {directSent ? (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                    <CheckCircle className="h-12 w-12 text-emerald-neon" />
                    <p className="text-lg font-bold text-white">Message Ready!</p>
                  </motion.div>
                ) : (
                  <div className="flex flex-1 flex-col gap-4">
                    <input type="text" placeholder="Your Name" value={directForm.name} onChange={(e) => setDirectForm({ ...directForm, name: e.target.value })} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-pink-500/40 shrink-0" />
                    <input type="email" placeholder="Your Email" value={directForm.email} onChange={(e) => setDirectForm({ ...directForm, email: e.target.value })} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-pink-500/40 shrink-0" />
                    <input type="tel" placeholder="Your Phone Number" value={directForm.phone} onChange={(e) => setDirectForm({ ...directForm, phone: e.target.value })} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-pink-500/40 shrink-0" />
                    <textarea placeholder={`Your message to ${PROFILE_NAME}...`} rows={4} value={directForm.message} onChange={(e) => setDirectForm({ ...directForm, message: e.target.value })} className="flex-1 min-h-[80px] resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-pink-500/40" />
                    <div className="flex gap-2 shrink-0">
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleDirectSend('email')} disabled={!directForm.name || !directForm.email || !directForm.phone || !directForm.message} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 py-3 text-xs font-bold text-white disabled:opacity-40 cursor-pointer">
                        <Mail className="h-3.5 w-3.5" />
                        Email
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleDirectSend('whatsapp')} disabled={!directForm.name || !directForm.email || !directForm.phone || !directForm.message} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-3 text-xs font-bold text-white disabled:opacity-40 cursor-pointer">
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={isOpen ? {} : { y: [0, -6, 0] }}
        transition={isOpen ? {} : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed bottom-24 right-4 z-50 sm:bottom-6 sm:right-6"
        aria-label="Open chat"
      >
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full shadow-2xl" style={{ background: 'linear-gradient(135deg, #06b6d4, #a855f7, #ec4899)' }}>
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X className="h-7 w-7 text-white" />
                </motion.div>
              ) : (
                <motion.div key="msg" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <MessageCircle className="h-7 w-7 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {!isOpen && (
            <div className="absolute -right-1 -top-1 h-5 w-5 overflow-hidden rounded-full border-2 border-obsidian">
              <img src="/dp.jpeg" alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </motion.button>
    </>
  )
}
