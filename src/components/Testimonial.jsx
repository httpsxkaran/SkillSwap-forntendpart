import React from 'react'
import { motion } from 'framer-motion'

export default function Testimonial() {
  return (
    <motion.section
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.9 }} viewport={{ once: true, margin: '-100px' }}
      style={{ padding: '112px 48px', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'center', background: '#111111', overflow: 'hidden' }}
    >
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.7 }} viewport={{ once: true }}
        style={{ width: 48, height: 1, background: '#7A5E28', margin: '0 auto 32px' }} />

      <motion.blockquote
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16,1,0.3,1] }} viewport={{ once: true }}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontStyle: 'italic', fontSize: 'clamp(26px,3.8vw,46px)', lineHeight: 1.4, maxWidth: 820, margin: '0 auto 36px', color: '#F0EDE8' }}
      >
        "I taught someone React for three months.<br />
        In return, I learned fluent French.<br />
        <em style={{ color: '#C9A84C', fontStyle: 'normal' }}>No fees. Just trust.</em>"
      </motion.blockquote>

      <div style={{ fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#7A7670', fontFamily: 'DM Sans, sans-serif' }}>
        <strong style={{ color: '#C9A84C', fontWeight: 400 }}>Neha Sharma</strong> · Full-Stack Developer, Pune
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} viewport={{ once: true }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginTop: 36 }}
      >
        {['SR','AK','PM','RJ','MS'].map((init, i) => (
          <motion.div key={i}
            initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 + i * 0.06, type: 'spring', stiffness: 200 }} viewport={{ once: true }}
            style={{ width: 32, height: 32, borderRadius: '50%', background: '#181818', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 500, color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', marginLeft: i > 0 ? -8 : 0, position: 'relative', zIndex: 5 - i }}
          >{init}</motion.div>
        ))}
        <span style={{ fontSize: 12, color: '#7A7670', marginLeft: 12, fontFamily: 'DM Sans, sans-serif' }}>+8,200 successful swaps</span>
      </motion.div>
    </motion.section>
  )
}
