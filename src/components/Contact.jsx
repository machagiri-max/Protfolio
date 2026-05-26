import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, Link2, GitBranch, Send, CheckCircle } from 'lucide-react'
import axios from 'axios'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'nirudumachagiri0@gmail.com', href: 'mailto:nirudumachagiri0@gmail.com', accent: 'var(--cyan)' },
  { icon: Phone, label: 'Phone', value: '+91 9014879830', href: 'tel:+919014879830', accent: 'var(--emerald)' },
  { icon: Link2, label: 'LinkedIn', value: 'linkedin.com/in/nirudu', href: 'https://www.linkedin.com/in/nirudu/', accent: 'var(--violet)' },
  { icon: GitBranch, label: 'GitHub', value: 'github.com/machagiri-max', href: 'https://github.com/machagiri-max', accent: '#f59e0b' },
]

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/contact/`, form)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setError('Failed to send. Please email me directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" style={{ padding: '6rem 0' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '3.5rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.75rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--violet)', letterSpacing: '0.12em' }}>
              04 / CONTACT
            </span>
            <div style={{ height: '1px', width: '40px', background: 'rgba(167,139,250,0.4)' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Get In Touch
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem', maxWidth: '480px' }}>
            Open to collaborations, freelance work, or just a good conversation about AI and systems.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text)' }}>
              Direct Channels
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactInfo.map(({ icon: Icon, label, value, href, accent }) => (
                <motion.a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  whileHover={{ x: 6, borderColor: accent }}
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem 1.25rem', textDecoration: 'none', transition: 'border-color 0.3s' }}
                >
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: `${accent}15`, border: `1px solid ${accent}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent, flexShrink: 0 }}>
                    <Icon size={17} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginBottom: '2px' }}>{label}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-dim)', fontWeight: 400 }}>{value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '2rem' }}
          >
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', padding: '2rem 0' }}>
                <CheckCircle size={48} color="var(--emerald)" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--emerald)' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.9rem' }}>Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setSent(false)} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-dim)', padding: '8px 20px', cursor: 'pointer', fontSize: '0.85rem' }}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text)' }}>Send a Message</h3>
                {[{ key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' }, { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' }].map(({ key, label, type, placeholder }) => (
                  <div key={key} style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginBottom: '6px' }}>{label}</label>
                    <input type={type} placeholder={placeholder} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s' }}
                      onFocus={e => e.target.style.borderColor = 'var(--border-bright)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginBottom: '6px' }}>Message</label>
                  <textarea placeholder="What's on your mind?" rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none', resize: 'vertical', transition: 'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor = 'var(--border-bright)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
                {error && <p style={{ color: '#f87171', fontSize: '0.82rem', marginBottom: '1rem' }}>{error}</p>}
                <motion.button onClick={handleSubmit} disabled={loading} whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(56,189,248,0.25)' }} whileTap={{ scale: 0.97 }}
                  style={{ width: '100%', background: 'linear-gradient(135deg, var(--cyan), #0ea5e9)', border: 'none', borderRadius: '8px', color: '#050810', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.92rem', padding: '12px', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
                </motion.button>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
