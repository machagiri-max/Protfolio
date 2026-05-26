import { motion } from 'framer-motion'
import { Mail, Phone, Link2, GitBranch, Heart } from 'lucide-react'

const links = [
  { icon: Mail, href: 'mailto:nirudumachagiri0@gmail.com', label: 'Email' },
  { icon: Phone, href: 'tel:+919014879830', label: 'Phone' },
  { icon: Link2, href: 'https://www.linkedin.com/in/nirudu/', label: 'LinkedIn' },
  { icon: GitBranch, href: 'https://github.com/machagiri-max', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '3rem 0',
      position: 'relative', zIndex: 1,
    }}>
      <div className="container">
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '1.5rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: '1.1rem',
              fontWeight: 700, letterSpacing: '-0.02em',
              display: 'flex', alignItems: 'center', gap: '8px',
              marginBottom: '6px',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)', display: 'inline-block' }} />
              Nirudu Machagiri
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              AI & DevOps Engineer · Hyderabad, India
            </div>
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {links.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -3, color: 'var(--cyan)' }}
                title={label}
                style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-muted)', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: '2rem', paddingTop: '1.5rem',
          borderTop: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '1rem',
          fontSize: '0.78rem', color: 'var(--text-muted)',
        }}>
          <span>© 2025 Nirudu Machagiri. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            Built with React + Vite + Django <Heart size={11} fill="currentColor" color="#f43f5e" />
          </span>
        </div>
      </div>
    </footer>
  )
}
