import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Bot, ShoppingBag, ExternalLink, GitBranch } from 'lucide-react'

const projects = [
  {
    id: 1,
    icon: Shield,
    tag: 'Security / ML',
    title: 'Intrusion Detection System',
    desc: 'Real-time network threat detection using machine learning models. Analyzes packet data to classify attacks (DoS, DDoS, port scanning) with high accuracy and low false-positive rates.',
    stack: ['Python', 'Scikit-learn', 'TensorFlow', 'Wireshark', 'FastAPI'],
    accent: 'var(--cyan)',
    accentDim: 'rgba(56,189,248,0.07)',
    glow: 'rgba(56,189,248,0.15)',
  },
  {
    id: 2,
    icon: Bot,
    tag: 'AI / NLP',
    title: 'AI Assistant',
    desc: 'Conversational AI assistant with context-aware responses, document understanding, and multi-turn dialogue. Built with LLM integration and a custom orchestration layer.',
    stack: ['Python', 'LangChain', 'Django', 'React', 'OpenAI API'],
    accent: 'var(--emerald)',
    accentDim: 'rgba(16,217,160,0.07)',
    glow: 'rgba(16,217,160,0.15)',
  },
  {
    id: 3,
    icon: ShoppingBag,
    tag: 'Full Stack',
    title: 'Zepto Clone',
    desc: 'Feature-rich grocery delivery platform with real-time order tracking, product catalog, cart management, and seamless checkout — mimicking Zepto\'s sub-10-minute delivery UX.',
    stack: ['React', 'Django', 'PostgreSQL', 'Redis', 'Celery'],
    accent: 'var(--violet)',
    accentDim: 'rgba(167,139,250,0.07)',
    glow: 'rgba(167,139,250,0.15)',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = project.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, borderColor: project.accent }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '2rem',
        transition: 'border-color 0.3s',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Glow corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '200px', height: '200px',
        background: `radial-gradient(circle at top right, ${project.glow} 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Tag */}
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        color: project.accent,
        background: project.accentDim,
        border: `1px solid ${project.accent}30`,
        borderRadius: '4px',
        padding: '3px 10px',
        letterSpacing: '0.08em',
        display: 'inline-block', marginBottom: '1.25rem',
      }}>
        {project.tag}
      </span>

      {/* Icon + title */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '12px',
          background: project.accentDim,
          border: `1px solid ${project.accent}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          color: project.accent,
        }}>
          <Icon size={22} />
        </div>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem', fontWeight: 700,
            letterSpacing: '-0.02em', color: 'var(--text)',
          }}>
            {project.title}
          </h3>
        </div>
      </div>

      <p style={{
        color: 'var(--text-dim)', fontSize: '0.9rem',
        lineHeight: 1.7, marginBottom: '1.5rem',
      }}>
        {project.desc}
      </p>

      {/* Stack pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
        {project.stack.map((tech) => (
          <span key={tech} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '4px 10px',
          }}>
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        <a href="https://github.com/machagiri-max" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            color: 'var(--text-muted)', fontSize: '0.82rem',
            textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = project.accent}
          onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
        >
          <GitBranch size={14} /> GitHub
        </a>
        <a href="#" style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          color: 'var(--text-muted)', fontSize: '0.82rem',
          textDecoration: 'none', transition: 'color 0.2s',
        }}
          onMouseEnter={e => e.target.style.color = project.accent}
          onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
        >
          <ExternalLink size={14} /> Live Demo
        </a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" style={{ padding: '6rem 0' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.75rem' }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
              color: 'var(--cyan)', letterSpacing: '0.12em',
            }}>
              02 / PROJECTS
            </span>
            <div style={{ height: '1px', width: '40px', background: 'var(--border-bright)' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, letterSpacing: '-0.03em',
          }}>
            What I've Built
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem', maxWidth: '480px' }}>
            A selection of projects spanning security, AI, and full-stack engineering.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
