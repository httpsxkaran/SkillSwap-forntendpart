import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const skills = [
  { category: 'Design', name: 'Brand Identity & Logo Design', wants: 'Python Basics', user: 'Sofia R.', initials: 'SR', city: 'Mumbai', rating: '4.9' },
  { category: 'Music', name: 'Classical Guitar, Beginner–Intermediate', wants: 'Video Editing', user: 'Aryan K.', initials: 'AK', city: 'Delhi', rating: '5.0' },
  { category: 'Technology', name: 'React & Full-Stack Web Dev', wants: 'Spanish Language', user: 'Priya M.', initials: 'PM', city: 'Bangalore', rating: '4.8' },
  { category: 'Photography', name: 'Portrait & Street Photography', wants: 'Excel / Finance', user: 'Rajan J.', initials: 'RJ', city: 'Pune', rating: '4.7' },
  { category: 'Language', name: 'Fluent Japanese Conversation', wants: 'Graphic Design', user: 'Meera S.', initials: 'MS', city: 'Chennai', rating: '4.9' },
  { category: 'Wellness', name: 'Yoga & Mindfulness Coaching', wants: 'Web Development', user: 'Kabir T.', initials: 'KT', city: 'Jaipur', rating: '5.0' },
  { category: 'Finance', name: 'Stock Market & Investing 101', wants: 'Photography', user: 'Ananya V.', initials: 'AV', city: 'Hyderabad', rating: '4.6' },
  { category: 'Writing', name: 'Copywriting & Content Strategy', wants: 'UI/UX Design', user: 'Dev P.', initials: 'DP', city: 'Kolkata', rating: '4.8' },
]

export default function FeaturedSkills() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px 112px' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        style={{ marginBottom: 52 }}
      >
        <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontWeight: 500, marginBottom: 20 }}>Featured Listings</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(36px,4.5vw,58px)', lineHeight: 1.15 }}>
            Skills <em style={{ color: '#C9A84C' }}>available</em> right now
          </h2>
          <button style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7A7670', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>View All →</button>
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.25)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
          >
            <div style={{ padding: '28px 24px' }}>
              <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.5)', marginBottom: 12, fontFamily: 'DM Sans, sans-serif' }}>{skill.category}</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 19, fontWeight: 500, lineHeight: 1.3, marginBottom: 10 }}>{skill.name}</h3>
              <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', fontFamily: 'DM Sans, sans-serif', marginTop: 12 }}>
                Wants: <span style={{ color: '#B8B3AA' }}>{skill.wants}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#181818', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 500, color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', flexShrink: 0 }}>{skill.initials}</div>
                <div>
                  <div style={{ fontSize: 13, color: '#B8B3AA', fontFamily: 'DM Sans, sans-serif' }}>{skill.user}</div>
                  <div style={{ fontSize: 11, color: '#7A7670', fontFamily: 'DM Sans, sans-serif' }}>{skill.city} · {skill.rating}★</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
