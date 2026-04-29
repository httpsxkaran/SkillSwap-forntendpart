import React from 'react'
import { motion } from 'framer-motion'

const steps = [
  { num: '01', icon: '◈', title: 'Build Your Profile', desc: 'List the skills you can teach and the ones you want to learn. Be specific — detail attracts the right matches.' },
  { num: '02', icon: '⟡', title: 'Find Your Match', desc: 'Our algorithm surfaces compatible swap partners based on complementary needs — what you give, what they need.' },
  { num: '03', icon: '✦', title: 'Start Learning', desc: 'Connect, schedule sessions, and begin exchanging. Rate your experience to build trust in the community.' },
]

export default function HowItWorks() {
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '112px 48px' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        style={{ marginBottom: 72 }}
      >
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontWeight: 500, marginBottom: 20 }}>The Process</div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(36px,4.5vw,58px)', lineHeight: 1.15, maxWidth: 500 }}>
          Three steps to your next <em style={{ color: '#C9A84C' }}>skill</em>
        </h2>
      </motion.div>

      {/* Progress line */}
      <motion.div
        initial={{ scaleX: 0, transformOrigin: 'left center' }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: true }}
        style={{ height: 1, background: 'linear-gradient(to right, #7A5E28, #C9A84C, #7A5E28)', marginBottom: 48 }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            style={{ background: '#111111', padding: '48px 40px', position: 'relative', overflow: 'hidden', transition: 'background 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#181818'}
            onMouseLeave={e => e.currentTarget.style.background = '#111111'}
          >
            <div style={{ position: 'absolute', top: 24, right: 28, fontFamily: 'Cormorant Garamond, serif', fontSize: 88, fontWeight: 300, color: 'rgba(201,168,76,0.07)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>{step.num}</div>
            <div style={{ width: 44, height: 44, border: '1px solid rgba(201,168,76,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A84C', fontSize: 18, marginBottom: 28 }}>{step.icon}</div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 500, marginBottom: 14, letterSpacing: '0.01em' }}>{step.title}</h3>
            <p style={{ color: '#B8B3AA', fontSize: 14, lineHeight: 1.75, fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
