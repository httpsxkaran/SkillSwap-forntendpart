import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import API from '../../api/api'

const CATEGORIES = [
  { name: 'Tech', skills: ['React','Python','Machine Learning','UI/UX Design','Data Science','Node.js','Figma','SQL','Flutter'] },
  { name: 'Creative', skills: ['Photography','Graphic Design','Video Editing','Drawing','Music Production','After Effects','Illustration'] },
  { name: 'Language', skills: ['French','Spanish','Japanese','German','Mandarin','Hindi','Arabic'] },
  { name: 'Wellness', skills: ['Yoga','Meditation','Fitness','Nutrition','Dance'] },
  { name: 'Business', skills: ['Finance','SEO','Marketing','Public Speaking','Excel','Writing','Copywriting'] },
]

export default function SearchTab() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState(null)
  const inputRef = useRef(null)

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 300)
  }, [])

  const searchSkill = async (skill) => {
    setSelectedSkill(skill)
    setLoading(true)
    try {
      const { data } = await API.get(`/users/search?skill=${encodeURIComponent(skill)}`)
      setResults(data.users || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleQuerySearch = async () => {
    if (!query.trim()) return
    searchSkill(query.trim())
  }

  const categories = ['All', ...CATEGORIES.map(c => c.name)]
  const filteredSkills = CATEGORIES
    .filter(c => activeCategory === 'All' || c.name === activeCategory)
    .flatMap(c => c.skills)
    .filter(s => query === '' || s.toLowerCase().includes(query.toLowerCase()))

  return (
    <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 400, color: '#F0EDE8', marginBottom: 16 }}>Find a Skill</h2>

      <div style={{ position: 'relative', marginBottom: 20, display: 'flex', gap: 8 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#7A7670', fontSize: 14 }}>⌕</span>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleQuerySearch()}
            placeholder="Search any skill..."
            style={{ width: '100%', padding: '13px 16px 13px 38px', background: '#111111', border: '1px solid rgba(255,255,255,0.08)', color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
          />
        </div>
        <button onClick={handleQuerySearch}
          style={{ padding: '13px 20px', background: '#C9A84C', border: 'none', color: '#080808', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
          Search
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 20, paddingBottom: 4 }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            style={{ flexShrink: 0, padding: '7px 16px', background: activeCategory === cat ? '#C9A84C' : 'transparent', border: `1px solid ${activeCategory === cat ? '#C9A84C' : 'rgba(255,255,255,0.08)'}`, color: activeCategory === cat ? '#080808' : '#B8B3AA', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}
          >{cat}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <AnimatePresence mode="wait">
          {selectedSkill ? (
            <motion.div key="results" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <button onClick={() => { setSelectedSkill(null); setResults([]) }}
                  style={{ background: 'none', border: 'none', color: '#7A7670', cursor: 'pointer', fontSize: 16 }}>←</button>
                <span style={{ fontSize: 12, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  People offering: {selectedSkill}
                </span>
              </div>

              {loading && <div style={{ fontSize: 13, color: '#7A7670', padding: '20px 0' }}>Searching...</div>}

              {!loading && results.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ fontSize: 14, color: '#7A7670' }}>No one offering "{selectedSkill}" yet</p>
                  <p style={{ fontSize: 12, color: '#555', marginTop: 8 }}>Be the first to offer this skill!</p>
                </div>
              )}

              {!loading && results.map((r, i) => {
                const initials = r.username?.slice(0,2).toUpperCase() || r.name?.slice(0,2).toUpperCase() || 'SK'
                const colors = ['#5B8DEF','#C9A84C','#E85D75','#5DC8A5','#B07FD4','#EF8B4A']
                return (
                  <motion.div key={r._id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: '#111111', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 10, cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.25)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                  >
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: r.avatarColor || colors[i % colors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, color: '#080808' }}>{initials}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: '#F0EDE8', marginBottom: 2 }}>{r.name || r.username}</div>
                      <div style={{ fontSize: 11, color: '#7A7670' }}>{r.location || 'India'} {r.totalRatings > 0 ? `· ${(r.rating/r.totalRatings).toFixed(1)}★` : ''}</div>
                    </div>
                    <button
                      style={{ padding: '7px 14px', background: 'transparent', border: '1px solid rgba(201,168,76,0.35)', color: '#C9A84C', fontSize: 11, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase' }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#C9A84C'; e.currentTarget.style.color = '#080808' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C9A84C' }}
                    >Swap</button>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div key="skills" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 12 }}>
                {filteredSkills.length} skills — click to find people
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {filteredSkills.map((skill, i) => (
                  <motion.button key={skill} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }}
                    onClick={() => searchSkill(skill)}
                    style={{ padding: '9px 18px', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA', fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = '#C9A84C' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#B8B3AA' }}
                  >{skill}</motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
