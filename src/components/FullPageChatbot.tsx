import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Send, X, ChevronUp, Minus, Sparkles } from 'lucide-react';
import { getSmartResponse, updateContext, initialContext, type ChatContext } from '../data/chatEngine';
import ProfileAvatar from './ProfileAvatar';
import { PROFILE_NAME } from '../constants/profile';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isTyping?: boolean;
}

const starterReplies = [
  { label: '👋 Hi', text: 'Hi' },
  { label: '🛡️ Cryptora', text: 'Tell me about Cryptora' },
  { label: '🚀 Hire', text: 'Hire Sanjay' },
  { label: '📄 Resume', text: 'Download resume' },
];

function TypewriterText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setDone(true);
        onComplete?.();
      }
    }, 10);
    return () => clearInterval(interval);
  }, [text, onComplete]);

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
      {!done && <span className="ml-0.5 inline-block h-1 w-0.5 animate-pulse bg-cyan-electric" />}
    </span>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-electric to-purple-500"
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

const FullPageChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [chatContext, setChatContext] = useState<ChatContext>(initialContext);
  const [scrollProgress, setScrollProgress] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();

  // Track scroll progress for visual indicator
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v: number) => {
      setScrollProgress(v);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize chat with greeting
  useEffect(() => {
    if (messages.length === 0) {
      const response = getSmartResponse('hi', chatContext);
      setMessages([
        {
          id: '1',
          role: 'assistant',
          content: response.text,
        }
      ]);
    }
  }, []);

  const handleDrag = useCallback((e: MouseEvent) => {
    if (!isDragging || !trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const progress = Math.max(0, Math.min(1, y / rect.height));

    const targetScroll = progress * (document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: targetScroll, behavior: 'auto' });
  }, [isDragging]);

  const stopDragging = useCallback(() => {
    setIsDragging(false);
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
  }, []);

  const startDragging = (e: React.MouseEvent) => {
    setIsDragging(true);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'ns-resize';

    const rect = trackRef.current?.getBoundingClientRect();
    if (rect) {
      const y = e.clientY - rect.top;
      const progress = Math.max(0, Math.min(1, y / rect.height));
      const targetScroll = progress * (document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: targetScroll, behavior: 'auto' });
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDrag);
      window.addEventListener('mouseup', stopDragging);
    } else {
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', stopDragging);
    }
    return () => {
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', stopDragging);
    };
  }, [isDragging, handleDrag, stopDragging]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate response delay
    setTimeout(() => {
      const response = getSmartResponse(text.toLowerCase(), chatContext);
      const updatedContext = updateContext(text, chatContext);
      setChatContext(updatedContext);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, x: 400 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 400 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`fixed right-0 top-0 z-40 flex flex-col bg-gradient-to-b from-obsidian via-obsidian/95 to-obsidian border-l border-white/5 shadow-2xl ${isMinimized ? 'h-16 w-full sm:w-96' : 'h-screen w-full sm:w-96'}`}
        >
          {/* Header with Scroll Track */}
          <div className="relative flex-shrink-0 p-4 border-b border-white/5 bg-obsidian/80 backdrop-blur-sm flex items-center justify-between group">
            {/* Scroll Track on Header */}
            <div
              ref={trackRef}
              className="absolute left-0 top-0 w-full h-full cursor-ns-resize opacity-0"
              onMouseDown={startDragging}
            />

            {/* Visual Track */}
            <div className="absolute left-0 top-0 h-full w-full pointer-events-none">
              <div className="absolute left-0 top-0 h-full w-[1px] bg-white/5">
                <div
                  style={{ height: `${scrollProgress * 100}%` }}
                  className="w-full bg-gradient-to-b from-cyan-electric via-purple-vivid to-pink-vivid shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-100"
                />
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2 flex-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-electric to-purple-vivid p-[2px]">
                <ProfileAvatar size="sm" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{PROFILE_NAME}</h3>
                <p className="text-xs text-cyan-electric">AI Assistant</p>
              </div>
              <Sparkles className="w-4 h-4 text-cyan-electric animate-pulse ml-auto" />
            </div>

            <div className="relative z-10 flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(prev => !prev)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
              >
                {isMinimized ? <ChevronUp className="w-4 h-4 text-white/60 hover:text-white" /> : <Minus className="w-4 h-4 text-white/60 hover:text-white" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-white/60 hover:text-white" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-obsidian/50 scrollbar-thumb-cyan-electric/30 hover:scrollbar-thumb-cyan-electric/50">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-2 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-cyan-electric/30 to-purple-vivid/30 text-white border border-cyan-electric/50'
                          : 'bg-white/5 text-white/90 border border-white/10'
                      }`}
                    >
                      {message.isTyping ? (
                        <TypingIndicator />
                      ) : (
                        <p className="text-sm leading-relaxed">
                          {message.role === 'assistant' ? (
                            <TypewriterText text={message.content} />
                          ) : (
                            message.content
                          )}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/5 rounded-lg px-4 py-2 border border-white/10">
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies */}
              {messages.length <= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex-shrink-0 px-4 py-3 space-y-2 border-t border-white/5 bg-white/[0.02]"
                >
                  <p className="text-xs text-white/50 font-medium">Quick replies:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {starterReplies.map((reply) => (
                      <button
                        key={reply.text}
                        onClick={() => handleQuickReply(reply.text)}
                        disabled={isLoading}
                        className="px-3 py-2 text-xs rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all border border-white/10 hover:border-cyan-electric/50 disabled:opacity-50"
                      >
                        {reply.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </>
          )}

          {/* Input Area */}
          <div className="flex-shrink-0 p-4 border-t border-white/5 bg-obsidian/80 backdrop-blur-sm">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-electric/50 focus:bg-white/[0.08] transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-lg bg-gradient-to-r from-cyan-electric to-purple-vivid hover:shadow-lg hover:shadow-cyan-electric/50 text-white disabled:opacity-50 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            <p className="text-xs text-white/30 mt-2 text-center">Powered by AI</p>
          </div>

          {/* Scroll Position Indicator */}
          <motion.div
            style={{
              top: `calc(${scrollProgress * 100}% - 12px)`,
            }}
            className="absolute right-0 w-1 h-6 pointer-events-none"
          >
            <div className="w-full h-full bg-gradient-to-b from-cyan-electric to-purple-vivid rounded-full shadow-lg" />
          </motion.div>
        </motion.div>
      )}

      {/* Minimized Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed right-6 bottom-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-electric to-purple-vivid p-[2px] shadow-lg hover:shadow-xl hover:shadow-cyan-electric/50 transition-all"
        >
          <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-cyan-electric animate-pulse" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default FullPageChatbot;
