import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'

export default function SkillsTab() {
  const { user } = useApp()
  const [tab, setTab] = useState('offering')
  const [newSkill, setNewSkill] = useState('')

  const offering = user?.skillsOffer || ['React', 'TypeScript', 'Node.js']
  const wanting = user?.skillsWant || ['Guitar', 'French', 'Photography']

  const active = tab === 'offering' ? offering : wanting
  const accent = tab === 'offering' ? '#C9A84C' : '#5B8DEF'

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 400, color: '#F0EDE8', marginBottom: 4 }}>My Skills</h2>
      <p style={{ fontSize: 12, color: '#7A7670', marginBottom: 20 }}>Manage what you teach and what you want to learn</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Skills Offered', value: offering.length, color: '#C9A84C' },
          { label: 'Skills Wanted', value: wanting.length, color: '#5B8DEF' },
          { label: 'Swaps Done', value: 3, color: '#5DC8A5' },
          { label: 'Avg Rating', value: '4.9★', color: '#B07FD4' },
        ].map(s => (
          <div key={s.label} style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.06)', padding: '14px 16px' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 500, color: s.color, lineHeight: 1, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#7A7670', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tab toggle */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: 20 }}>
        {['offering', 'wanting'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, padding: '10px 0', background: 'none', border: 'none', borderBottom: tab === t ? `2px solid ${accent}` : '2px solid transparent', color: tab === t ? accent : '#7A7670', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.25s', marginBottom: -1 }}
          >{t === 'offering' ? '↑ I Offer' : '↓ I Want'}</button>
        ))}
      </div>

      {/* Skills list */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <AnimatePresence>
          {active.map((skill, i) => (
            <motion.div key={skill}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
              transition={{ delay: i * 0.06 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: '#111111', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 8 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: accent }} />
                <span style={{ fontSize: 14, color: '#F0EDE8' }}>{skill}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 10, padding: '3px 8px', background: `${accent}18`, border: `1px solid ${accent}35`, color: accent, letterSpacing: '0.05em' }}>
                  {tab === 'offering' ? 'Teaching' : 'Learning'}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Add skill input */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <input value={newSkill} onChange={e => setNewSkill(e.target.value)}
            placeholder={`Add a skill you ${tab === 'offering' ? 'offer' : 'want'}...`}
            style={{ flex: 1, padding: '11px 14px', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.07)', color: '#F0EDE8', fontSize: 13, outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
            onFocus={e => e.target.style.borderColor = `${accent}70`}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
          />
          <button onClick={() => { if (newSkill.trim()) setNewSkill('') }}
            style={{ padding: '11px 16px', background: accent, border: 'none', color: '#080808', fontSize: 16, cursor: 'pointer' }}>+</button>
        </div>
      </div>
    </div>
  )
}
