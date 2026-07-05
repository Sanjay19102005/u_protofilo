interface MessageComposerProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  loading: boolean
  disabled?: boolean
}

export default function MessageComposer({ value, onChange, onSend, loading, disabled = false }: MessageComposerProps) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      onSend()
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-2">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        className="flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500"
        disabled={disabled || loading}
      />
      <button
        onClick={onSend}
        disabled={disabled || loading || value.trim().length === 0}
        className="rounded-xl bg-gradient-to-r from-cyan-electric to-purple-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
    </div>
  )
}
