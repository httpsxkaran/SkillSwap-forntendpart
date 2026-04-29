import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  'Photography','Web Development','Guitar Lessons','Graphic Design',
  'French Language','Video Editing','Yoga & Wellness','Data Science',
  'UI/UX Design','Public Speaking','Illustration','Music Production',
  'Machine Learning','Pottery','Filmmaking','Content Writing',
]

export default function Marquee() {
  return (
    <motion.div
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
      className="marquee-wrapper"
      style={{ padding: '36px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}
    >
      <div className="marquee-track" style={{ display: 'flex', width: 'max-content' }}>
        {[...skills, ...skills].map((skill, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '0 48px', whiteSpace: 'nowrap' }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#7A5E28', flexShrink: 0, display: 'block' }} />
            <span style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#7A7670', fontFamily: 'DM Sans, sans-serif' }}>{skill}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
