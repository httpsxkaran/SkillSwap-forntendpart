import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import API from '../../api/api'

export default function HomeTab({ desktop }) {
  const { user } = useApp()
  const [people, setPeople] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/users/matches')
      .then(res => setPeople(res.data.matches || []))
      .catch(() => setPeople([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {!desktop && (
        <div style={{ padding: '20px 20px 0', marginBottom: 20 }}>
          <p style={{ fontSize: 12, color: '#7A7670', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Good evening</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 400, color: '#F0EDE8' }}>
            {user?.username ? `@${user.username}` : user?.name || 'Welcome back'}
          </h1>
        </div>
      )}

      {/* Banner */}
      <div style={{ marginBottom: 28, padding: desktop ? '20px 24px' : '16px 20px', background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, color: '#C9A84C', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 3 }}>✦ Top matches today</div>
          <div style={{ fontSize: 14, color: '#B8B3AA' }}>
            {loading ? 'Finding your matches...' : `${people.length} people match your skills`}
          </div>
        </div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 44, color: '#C9A84C', lineHeight: 1 }}>
          {loading ? '...' : people.length}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: desktop ? 0 : '0 20px 20px' }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ height: 100, background: '#111', border: '1px solid rgba(255,255,255,0.05)', animation: 'pulse 1.5s ease-in-out infinite' }} />
          ))}
        </div>
      )}

      {/* No matches yet */}
      {!loading && people.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 48, color: 'rgba(201,168,76,0.3)', marginBottom: 16 }}>◈</div>
          <p style={{ fontSize: 14, color: '#7A7670', marginBottom: 8 }}>No matches yet</p>
          <p style={{ fontSize: 12, color: '#555' }}>More users will appear as the community grows!</p>
        </div>
      )}

      {/* People grid/list */}
      {!loading && people.length > 0 && (
        desktop ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
            {people.map((p, i) => <PersonCard key={p._id} p={p} i={i} desktop />)}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 20px 20px' }}>
            {people.map((p, i) => <PersonCard key={p._id} p={p} i={i} />)}
          </div>
        )
      )}
    </div>
  )
}

function PersonCard({ p, i, desktop }) {
  const [requested, setRequested] = useState(false)
  const initials = p.username ? p.username.slice(0,2).toUpperCase() : p.name?.slice(0,2).toUpperCase() || 'SK'
  const colors = ['#5B8DEF','#C9A84C','#E85D75','#5DC8A5','#B07FD4','#EF8B4A']
  const color = p.avatarColor || colors[i % colors.length]

  const handleSwap = async (e) => {
    e.stopPropagation()
    if (requested) return
    try {
      await API.post('/swaps', {
        to: p._id,
        skillOffered: p.skillsWant?.[0] || 'My skill',
        skillWanted: p.skillsOffer?.[0] || 'Their skill',
        message: `Hi! I'd love to swap skills with you.`,
      })
      setRequested(true)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      whileHover={{ y: -3, borderColor: 'rgba(201,168,76,0.3)' }}
      style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.06)', padding: desktop ? '20px 24px' : '18px 20px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', transition: 'border-color 0.2s' }}
    >
      <div style={{ width: 52, height: 52, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 600, color: '#080808', flexShrink: 0 }}>{initials}</div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: 15, fontWeight: 500, color: '#F0EDE8' }}>{p.name || p.username}</span>
          {p.matchPercent && (
            <span style={{ fontSize: 11, color: '#C9A84C', background: 'rgba(201,168,76,0.1)', padding: '2px 8px', border: '1px solid rgba(201,168,76,0.2)' }}>{p.matchPercent}% match</span>
          )}
        </div>
        <div style={{ fontSize: 11, color: '#7A7670', marginBottom: 8 }}>
          {p.location || 'India'} {p.totalRatings > 0 ? `· ${(p.rating/p.totalRatings).toFixed(1)}★` : '· New'}
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {(p.skillsOffer || []).slice(0,2).map(s => (
            <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}>{s}</span>
          ))}
          {(p.skillsOffer || []).length > 0 && (p.skillsWant || []).length > 0 && <span style={{ fontSize: 10, color: '#555' }}>→</span>}
          {(p.skillsWant || []).slice(0,2).map(s => (
            <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA' }}>{s}</span>
          ))}
        </div>
      </div>

      <motion.button
        whileHover={!requested ? { backgroundColor: '#C9A84C', color: '#080808' } : {}}
        whileTap={!requested ? { scale: 0.95 } : {}}
        onClick={handleSwap}
        style={{ flexShrink: 0, padding: '9px 18px', background: requested ? 'rgba(93,200,165,0.1)' : 'transparent', border: `1px solid ${requested ? 'rgba(93,200,165,0.4)' : 'rgba(201,168,76,0.4)'}`, color: requested ? '#5DC8A5' : '#C9A84C', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: requested ? 'default' : 'pointer', transition: 'all 0.2s' }}
      >{requested ? 'Sent ✓' : 'Swap'}</motion.button>
    </motion.div>
  )
}
