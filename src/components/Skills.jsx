import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  {
    category: 'Artificial Intelligence',
    accent: 'var(--cyan)',
    accentDim: 'rgba(56,189,248,0.08)',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'TensorFlow', level: 82 },
      { name: 'PyTorch', level: 78 },
      { name: 'Scikit-learn', level: 88 },
      { name: 'LangChain', level: 80 },
      { name: 'OpenCV', level: 72 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    accent: 'var(--emerald)',
    accentDim: 'rgba(16,217,160,0.08)',
    skills: [
      { name: 'Docker', level: 85 },
      { name: 'Kubernetes', level: 72 },
      { name: 'CI/CD (GitHub Actions)', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Linux / Bash', level: 88 },
      { name: 'Terraform', level: 65 },
    ],
  },
  {
    category: 'Backend & Databases',
    accent: 'var(--violet)',
    accentDim: 'rgba(167,139,250,0.08)',
    skills: [
      { name: 'Django', level: 90 },
      { name: 'Django REST Framework', level: 88 },
      { name: 'FastAPI', level: 82 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Redis', level: 78 },
      { name: 'MongoDB', level: 70 },
    ],
  },
  {
    category: 'Frontend & Tools',
    accent: '#f59e0b',
    accentDim: 'rgba(245,158,11,0.08)',
    skills: [
      { name: 'React', level: 85 },
      { name: 'JavaScript / TypeScript', level: 80 },
      { name: 'Vite', level: 82 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Networking / Security', level: 78 },
      { name: 'REST APIs', level: 88 },
    ],
  },
]

function SkillBar({ name, level, accent, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} style={{ marginBottom: '0.85rem' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        marginBottom: '6px',
      }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 400 }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: accent }}>{level}%</span>
      </div>
      <div style={{
        height: '4px', background: 'rgba(255,255,255,0.05)',
        borderRadius: '100px', overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%', borderRadius: '100px',
            background: `linear-gradient(90deg, ${accent}, ${accent}aa)`,
            boxShadow: `0 0 8px ${accent}66`,
          }}
        />
      </div>
    </div>
  )
}

function SkillCard({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px', padding: '1.75rem',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        marginBottom: '1.5rem',
      }}>
        <div style={{
          width: '10px', height: '10px', borderRadius: '50%',
          background: group.accent,
          boxShadow: `0 0 10px ${group.accent}`,
        }} />
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem', fontWeight: 700,
          color: group.accent, letterSpacing: '-0.01em',
        }}>
          {group.category}
        </h3>
      </div>
      {group.skills.map((skill, i) => (
        <SkillBar key={skill.name} name={skill.name} level={skill.level} accent={group.accent} delay={i * 0.08} />
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="skills" style={{
      padding: '6rem 0',
      background: 'linear-gradient(180deg, transparent, rgba(9,13,26,0.6), transparent)',
    }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '3.5rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.75rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--emerald)', letterSpacing: '0.12em' }}>
              03 / SKILLS
            </span>
            <div style={{ height: '1px', width: '40px', background: 'rgba(16,217,160,0.4)' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800, letterSpacing: '-0.03em',
          }}>
            Technical Arsenal
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem', maxWidth: '480px' }}>
            Proficiencies across the AI, DevOps, and full-stack engineering stack.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
