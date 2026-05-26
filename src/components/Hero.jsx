import { motion } from 'framer-motion'
import { ArrowDown, Terminal, Cpu, GitBranch } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

const floatIcons = [
  { icon: Terminal, x: '10%', y: '25%', delay: 0 },
  { icon: Cpu, x: '85%', y: '20%', delay: 0.3 },
  { icon: GitBranch, x: '78%', y: '70%', delay: 0.6 },
]

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Floating icons */}
      {floatIcons.map(({ icon: Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.18, scale: 1, y: [0, -12, 0] }}
          transition={{ opacity: { duration: 0.5, delay }, scale: { duration: 0.5, delay }, y: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay } }}
          style={{
            position: 'absolute', left: x, top: y,
            color: i === 1 ? 'var(--emerald)' : 'var(--cyan)',
            pointerEvents: 'none',
          }}
        >
          <Icon size={40} />
        </motion.div>
      ))}

      {/* Big glowing circle */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '750px' }}>
          {/* Badge */}
          <motion.div {...fadeUp(0.1)} style={{ marginBottom: '1.5rem' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--cyan-dim)',
              border: '1px solid rgba(56,189,248,0.2)',
              borderRadius: '100px', padding: '6px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem', color: 'var(--cyan)',
              letterSpacing: '0.08em',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--emerald)', boxShadow: '0 0 8px var(--emerald)', display: 'inline-block' }} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1 {...fadeUp(0.2)} style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 7vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
          }}>
            Building
            <br />
            <span style={{
              background: 'linear-gradient(135deg, var(--cyan), var(--emerald))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Intelligent
            </span>
            <br />
            Systems
          </motion.h1>

          {/* Subtitle */}
          <motion.p {...fadeUp(0.35)} style={{
            fontSize: '1.15rem', color: 'var(--text-dim)',
            fontWeight: 300, lineHeight: 1.7,
            maxWidth: '520px', marginBottom: '2.5rem',
          }}>
            AI & DevOps Engineer crafting secure, scalable solutions — from intrusion detection to intelligent assistants.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(56,189,248,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, var(--cyan), #0ea5e9)',
                border: 'none', borderRadius: '8px',
                color: '#050810', fontFamily: 'var(--font-body)',
                fontWeight: 600, fontSize: '0.95rem',
                padding: '14px 28px', cursor: 'pointer',
                letterSpacing: '0.02em',
              }}
            >
              View Projects
            </motion.button>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04, borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'transparent',
                border: '1px solid var(--border-bright)', borderRadius: '8px',
                color: 'var(--text-dim)', fontFamily: 'var(--font-body)',
                fontWeight: 500, fontSize: '0.95rem',
                padding: '14px 28px', cursor: 'pointer',
                transition: 'all 0.2s', letterSpacing: '0.02em',
              }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Stat row */}
          <motion.div {...fadeUp(0.65)} style={{
            display: 'flex', gap: '2.5rem', marginTop: '4rem',
            paddingTop: '2rem', borderTop: '1px solid var(--border)',
            flexWrap: 'wrap',
          }}>
            {[
              { num: '3+', label: 'Major Projects' },
              { num: 'AI & MLOps', label: 'Specialization' },
              { num: 'Full Stack', label: 'Capability' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem', fontWeight: 700,
                  color: 'var(--cyan)', letterSpacing: '-0.02em',
                }}>{num}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400, marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity } }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em' }}>SCROLL</span>
        <ArrowDown size={14} />
      </motion.div>
    </section>
  )
}
