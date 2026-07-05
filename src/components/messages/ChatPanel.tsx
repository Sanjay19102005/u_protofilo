import { useEffect, useState } from 'react'
import MessageBubble from './MessageBubble'
import MessageComposer from './MessageComposer'
import type { ChatMessage } from './types'

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const starterMessage: ChatMessage = {
      id: crypto.randomUUID(),
      text: 'Hello! This chat works fully on the frontend.',
      sender: 'assistant',
      createdAt: new Date().toISOString(),
    }

    setMessages([starterMessage])
  }, [])

  const handleSend = () => {
    const trimmed = draft.trim()
    if (!trimmed) return

    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      text: trimmed,
      sender: 'user',
      createdAt: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, newMessage])
    setDraft('')
    setError('')
    setLoading(true)

    window.setTimeout(() => {
      const autoReply: ChatMessage = {
        id: crypto.randomUUID(),
        text: 'Thanks for your message! This is a local demo reply.',
        sender: 'assistant',
        createdAt: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, autoReply])
      setLoading(false)
    }, 700)
  }

  return (
    <div className="mx-auto flex min-h-[560px] max-w-4xl flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-obsidian via-zinc-950 to-black shadow-2xl shadow-cyan-500/10">
      <header className="border-b border-white/10 bg-white/5 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Messaging Center</h2>
            <p className="text-sm text-zinc-400">Send a message and see it appear instantly.</p>
          </div>
          <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            Live chat
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-3 overflow-y-auto bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.16),transparent_30%)] p-4">
        {loading && messages.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
            Loading messages...
          </div>
        ) : null}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </div>
        ) : null}
      </main>

      <footer className="border-t border-white/10 bg-black/20 p-4">
        <MessageComposer value={draft} onChange={setDraft} onSend={handleSend} loading={loading} />
      </footer>
    </div>
  )
}
