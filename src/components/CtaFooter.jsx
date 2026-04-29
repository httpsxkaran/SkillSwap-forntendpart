import React from 'react'
import { motion } from 'framer-motion'

export default function CtaFooter() {
  return (
    <>
      <section style={{ position: 'relative', padding: '140px 48px', textAlign: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 60%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 10 }}>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16,1,0.3,1] }} viewport={{ once: true }}>
            <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontWeight: 500, marginBottom: 28 }}>Get Started Today</div>

            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(48px,6.5vw,80px)', lineHeight: 1.08, maxWidth: 700, margin: '0 auto 20px' }}>
              Ready to <em style={{ color: '#C9A84C' }}>exchange</em><br />something great?
            </h2>

            <p style={{ color: '#B8B3AA', fontWeight: 300, fontSize: 15, marginBottom: 48, fontFamily: 'DM Sans, sans-serif' }}>
              Join thousands already swapping skills across India and beyond.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} viewport={{ once: true }}
              style={{ display: 'flex', maxWidth: 440, margin: '0 auto', border: '1px solid rgba(201,168,76,0.3)' }}
            >
              <input type="email" placeholder="Enter your email address"
                style={{ flex: 1, padding: '16px 20px', background: 'transparent', border: 'none', color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
              />
              <motion.button
                whileHover={{ backgroundColor: '#E8C96A' }} whileTap={{ scale: 0.97 }}
                style={{ background: '#C9A84C', color: '#080808', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, padding: '16px 28px', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', whiteSpace: 'nowrap', transition: 'background 0.2s' }}
              >Get Early Access</motion.button>
            </motion.div>

            <p style={{ fontSize: 11, color: '#7A7670', marginTop: 16, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
              No spam. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '40px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C9A84C' }}>SkillSwap</div>
          <ul style={{ display: 'flex', gap: 28, listStyle: 'none' }}>
            {['Privacy','Terms','Contact','Blog'].map(item => (
              <li key={item}><a href="#" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7A7670', textDecoration: 'none', fontFamily: 'DM Sans, sans-serif' }}>{item}</a></li>
            ))}
          </ul>
          <div style={{ fontSize: 11, color: '#7A7670', fontFamily: 'DM Sans, sans-serif' }}>© 2025 SkillSwap. All rights reserved.</div>
        </div>
      </footer>
    </>
  )
}
