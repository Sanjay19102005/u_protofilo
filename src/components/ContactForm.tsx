import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MessageCircle, AlertCircle, Loader, Mail, Phone } from 'lucide-react'
import { LinkedInIcon, GitHubIcon } from './icons/SocialIcons'
import { sendContactEmail } from '../data/emailService'

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sanjay-s-3116a8296',
    icon: LinkedInIcon,
    color: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:shadow-[#0A66C2]/10',
    gradient: 'from-[#0A66C2]/20 to-transparent',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Sanjay19102005',
    icon: GitHubIcon,
    color: 'hover:text-white hover:border-zinc-500/40',
    gradient: 'from-zinc-500/20 to-transparent',
  },
]

const contactDetails = [
  {
    label: 'Email',
    value: 'sanjayraj19.2005@gmail.com',
    href: 'mailto:sanjayraj19.2005@gmail.com',
    icon: Mail,
    color: 'hover:text-cyan-electric hover:border-cyan-electric/40 hover:shadow-cyan-electric/10',
    gradient: 'from-cyan-electric/20 to-transparent',
  },
  {
    label: 'Phone',
    value: '+91 99445 47321',
    href: 'tel:+919944547321',
    icon: Phone,
    color: 'hover:text-emerald-500 hover:border-emerald-500/40 hover:shadow-emerald-500/10',
    gradient: 'from-emerald-500/20 to-transparent',
  },
]

const inputColors = [
  'focus:border-cyan-electric/50 focus:shadow-cyan-electric/10',
  'focus:border-purple-500/50 focus:shadow-purple-500/10',
  'focus:border-emerald-500/50 focus:shadow-emerald-500/10',
  'focus:border-pink-500/50 focus:shadow-pink-500/10',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Validation function
  function validateForm() {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Invalid phone number'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    
    if (!validateForm()) return

    setLoading(true)
    setSubmitStatus('idle')
    setStatusMessage('')

    try {
      const result = await sendContactEmail(formData)

      if (result.success) {
        setSubmitStatus('success')
        setStatusMessage(result.message)
        setFormData({ name: '', email: '', phone: '', message: '' })
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setSubmitStatus('idle')
        }, 5000)
      } else {
        const phoneMessage = encodeURIComponent(`Hi, I'm ${formData.name}.\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`)
        window.open(`https://wa.me/919944547321?text=${phoneMessage}`, '_blank')
        setSubmitStatus('success')
        setStatusMessage('Opening your phone message app...')
        setFormData({ name: '', email: '', phone: '', message: '' })
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setSubmitStatus('idle')
        }, 4000)
      }
    } catch (error) {
      setSubmitStatus('error')
      setStatusMessage('An error occurred. Please try again.')
      console.error('Form submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-5">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-3"
      >
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-pink-500/20 bg-pink-500/5 p-4">
          <MessageCircle className="h-5 w-5 text-pink-400" />
          <p className="text-sm text-zinc-400">
            Send a normal message directly to <span className="font-bold text-pink-300">your phone number</span> from this form.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {(['name', 'email', 'phone'] as const).map((field, i) => (
            <motion.div
              key={field}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <input
                id={field}
                type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                required
                value={formData[field]}
                onChange={(e) => {
                  setFormData({ ...formData, [field]: e.target.value })
                  if (errors[field]) setErrors({ ...errors, [field]: '' })
                }}
                placeholder=" "
                className={`peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-3 pt-6 text-sm text-white outline-none transition-all hover:border-white/20 ${
                  errors[field] ? 'border-red-500/50 focus:border-red-500/70' : inputColors[i]
                }`}
              />
              <label
                htmlFor={field}
                className={`pointer-events-none absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs ${
                  field === 'name' ? 'peer-focus:text-cyan-400' : field === 'email' ? 'peer-focus:text-purple-400' : 'peer-focus:text-emerald-400'
                }`}
              >
                {field === 'name' ? 'Your Name' : field === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              {errors[field] && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors[field]}
                </motion.p>
              )}
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative"
          >
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value })
                if (errors.message) setErrors({ ...errors, message: '' })
              }}
              placeholder=" "
              className={`peer w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-3 pt-6 text-sm text-white outline-none transition-all hover:border-white/20 ${
                errors.message ? 'border-red-500/50 focus:border-red-500/70' : inputColors[3]
              }`}
            />
            <label
              htmlFor="message"
              className="pointer-events-none absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-focus:text-pink-400 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Your Message
            </label>
            {errors.message && (
              <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.message}
              </motion.p>
            )}
          </motion.div>

          {/* Status Message */}
          <AnimatePresence>
            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`rounded-2xl p-4 flex items-center gap-3 text-sm ${
                  submitStatus === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                    : 'bg-red-500/10 border border-red-500/30 text-red-300'
                }`}
              >
                {submitStatus === 'success' ? (
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                )}
                {statusMessage}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={!loading && !submitted ? { scale: 1.03, boxShadow: '0 0 30px rgba(6,182,212,0.3)' } : {}}
            whileTap={!loading && !submitted ? { scale: 0.97 } : {}}
            type="submit"
            disabled={loading || submitted}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-electric via-purple-500 to-pink-500 px-6 py-4 text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all"
          >
            {loading ? (
              <>
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                  <Loader className="h-4 w-4" />
                </motion.span>
                Sending...
              </>
            ) : submitted && submitStatus === 'success' ? (
              <>
                <CheckCircle className="h-4 w-4" />
                Message Sent!
              </>
            ) : (
              <>
                Send Message
                <MessageCircle className="h-4 w-4" />
              </>
            )}
          </motion.button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-2"
      >
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 p-8">
          <h3 className="text-xl font-bold text-gradient-rainbow">Let's Connect</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Open to collaborations, training, internships, and exciting engineering challenges.
          </p>

          <div className="mt-8 space-y-4">
            {contactDetails.map((detail, i) => (
              <motion.a
                key={detail.label}
                href={detail.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 8, scale: 1.02 }}
                className={`flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-zinc-400 transition-all duration-300 hover:shadow-xl ${detail.color}`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${detail.gradient}`}>
                  <detail.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{detail.label}</p>
                  <p className="text-xs text-zinc-500">{detail.value}</p>
                </div>
              </motion.a>
            ))}

            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + contactDetails.length) * 0.1 }}
                whileHover={{ x: 8, scale: 1.02 }}
                className={`flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-zinc-400 transition-all duration-300 hover:shadow-xl ${link.color}`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${link.gradient}`}>
                  <link.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{link.label}</p>
                  <p className="text-xs text-zinc-500">
                    {link.label === 'LinkedIn' ? 'sanjay-s-3116a8296' : 'Sanjay19102005'}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
