import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import HomeTab from './app/HomeTab'
import SearchTab from './app/SearchTab'
import ChatTab from './app/ChatTab'
import SkillsTab from './app/SkillsTab'
import ProfileTab from './app/ProfileTab'
import { useApp } from '../context/AppContext'

const TABS = [
  { id: 'home',    label: 'Discover', icon: HomeIcon },
  { id: 'search',  label: 'Search',   icon: SearchIcon },
  { id: 'chat',    label: 'Chat',     icon: ChatIcon },
  { id: 'skills',  label: 'Skills',   icon: SkillsIcon },
  { id: 'profile', label: 'Profile',  icon: ProfileIcon },
]

export default function MainApp() {
  const [activeTab, setActiveTab] = useState('home')
  const [prevTab, setPrevTab]     = useState(null)
  const [isMobile, setIsMobile]   = useState(() => window.innerWidth < 768)
  const { user } = useApp()
  const shellRef = useRef(null)

  // Lock body scroll only while this component is mounted on desktop
  useEffect(() => {
    const lock = () => {
      if (window.innerWidth >= 768) {
        document.documentElement.style.overflow = 'hidden'
        document.body.style.overflow = 'hidden'
      }
    }
    lock()
    window.addEventListener('resize', lock)
    return () => {
      // Always unlock on unmount
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      window.removeEventListener('resize', lock)
    }
  }, [])

  useEffect(() => {
    gsap.fromTo(shellRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
    )
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const switchTab = (tab) => {
    if (tab === activeTab) return
    setPrevTab(activeTab)
    setActiveTab(tab)
  }

  const tabIndex  = TABS.findIndex(t => t.id === activeTab)
  const prevIndex = TABS.findIndex(t => t.id === prevTab)
  const direction = tabIndex > prevIndex ? 1 : -1

  const initials    = user?.username ? user.username.slice(0,2).toUpperCase() : (user?.name?.slice(0,2).toUpperCase() || 'SK')
  const avatarColor = user?.avatarColor || '#C9A84C'

  if (isMobile) {
    return (
      <div style={{ height: '100vh', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif' }}>
        <div ref={shellRef} style={{ width: '100%', maxWidth: 420, height: '100vh', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <MobileStatusBar />
          <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={activeTab}
                initial={{ x: direction * 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction * -30, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}
              >
                <TabContent activeTab={activeTab} />
              </motion.div>
            </AnimatePresence>
          </div>
          <MobileBottomNav tabs={TABS} activeTab={activeTab} switchTab={switchTab} />
        </div>
      </div>
    )
  }

  return (
    <div ref={shellRef} style={{ height: '100vh', background: '#080808', display: 'flex', fontFamily: 'DM Sans, sans-serif', overflow: 'hidden' }}>

      {/* LEFT SIDEBAR */}
      <aside style={{ width: 240, flexShrink: 0, background: '#0d0d0d', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <div style={{ padding: '28px 28px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            <span style={{ color: '#C9A84C' }}>Skill</span><span style={{ color: '#F0EDE8' }}>Swap</span>
          </div>
          <div style={{ fontSize: 11, color: '#7A7670', letterSpacing: '0.1em', marginTop: 4 }}>Premium Skill Exchange</div>
        </div>

        <nav style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 4, overflowY: 'auto' }}>
          {TABS.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <motion.button key={tab.id} onClick={() => switchTab(tab.id)}
                whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: isActive ? 'rgba(201,168,76,0.1)' : 'transparent', border: isActive ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent', cursor: 'pointer', width: '100%', textAlign: 'left', position: 'relative', transition: 'background 0.2s' }}
              >
                {isActive && (
                  <motion.div layoutId="sidebar-active"
                    style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: '#C9A84C' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon active={isActive} size={20} />
                <span style={{ fontSize: 13, letterSpacing: '0.06em', color: isActive ? '#C9A84C' : '#7A7670', fontWeight: isActive ? 500 : 400, transition: 'color 0.2s' }}>{tab.label}</span>
                {tab.id === 'chat' && <span style={{ marginLeft: 'auto', width: 18, height: 18, borderRadius: '50%', background: '#C9A84C', color: '#080808', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>}
              </motion.button>
            )
          })}
        </nav>

        <div style={{ margin: '0 16px 24px', padding: '14px 16px', background: '#111', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#080808', flexShrink: 0 }}>{initials}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, color: '#F0EDE8', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name || 'SkillSwapper'}</div>
            <div style={{ fontSize: 11, color: '#7A7670' }}>@{user?.username || 'username'}</div>
          </div>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#5DC8A5', marginLeft: 'auto', flexShrink: 0 }} />
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <header style={{ flexShrink: 0, height: 64, borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', background: 'rgba(8,8,8,0.9)', backdropFilter: 'blur(16px)' }}>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 400, color: '#F0EDE8' }}>
            {TABS.find(t => t.id === activeTab)?.label}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', color: '#7A7670' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
              <span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: '#C9A84C', borderRadius: '50%' }} />
            </motion.button>
            <motion.div whileHover={{ scale: 1.05 }} onClick={() => switchTab('profile')}
              style={{ width: 34, height: 34, borderRadius: '50%', background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#080808', cursor: 'pointer' }}
            >{initials}</motion.div>
          </div>
        </header>

        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}
            >
              <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 32px 40px' }}>
                <TabContent activeTab={activeTab} desktop />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* RIGHT PANEL */}
      <RightPanel user={user} avatarColor={avatarColor} initials={initials} />
    </div>
  )
}

function TabContent({ activeTab, desktop }) {
  if (activeTab === 'home')    return <HomeTab desktop={desktop} />
  if (activeTab === 'search')  return <SearchTab desktop={desktop} />
  if (activeTab === 'chat')    return <ChatTab desktop={desktop} />
  if (activeTab === 'skills')  return <SkillsTab desktop={desktop} />
  if (activeTab === 'profile') return <ProfileTab desktop={desktop} />
  return null
}

function RightPanel({ user, avatarColor, initials }) {
  const offers = user?.skillsOffer || ['React', 'TypeScript']
  const wants  = user?.skillsWant  || ['Guitar', 'French']
  return (
    <aside style={{ width: 260, flexShrink: 0, borderLeft: '1px solid rgba(255,255,255,0.05)', padding: '24px 18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20, background: '#080808', height: '100vh' }}>
      <div style={{ background: '#111', border: '1px solid rgba(201,168,76,0.12)', padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: '#080808' }}>{initials}</div>
          <div>
            <div style={{ fontSize: 13, color: '#F0EDE8', fontWeight: 500 }}>{user?.name || 'SkillSwapper'}</div>
            <div style={{ fontSize: 11, color: '#C9A84C' }}>@{user?.username || 'username'}</div>
          </div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 10, color: '#7A7670', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>I Offer</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {offers.map(s => <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}>{s}</span>)}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10, color: '#7A7670', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>I Want</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {wants.map(s => <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA' }}>{s}</span>)}
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 12 }}>Trending Skills</div>
        {['Machine Learning','Figma','Spanish','Video Editing','React Native'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, color: '#7A5E28', fontWeight: 600, width: 14 }}>#{i+1}</span>
              <span style={{ fontSize: 13, color: '#B8B3AA' }}>{s}</span>
            </div>
            <span style={{ fontSize: 10, color: '#5DC8A5' }}>↑ {[12,8,15,6,9][i]}%</span>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 12 }}>Community Today</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[{ n: '34', l: 'New Swaps' },{ n: '127', l: 'Active Now' },{ n: '8', l: 'New Members' },{ n: '4.9★', l: 'Avg Rating' }].map(s => (
            <div key={s.l} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.05)', padding: '10px 12px' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, color: '#C9A84C', lineHeight: 1, marginBottom: 3 }}>{s.n}</div>
              <div style={{ fontSize: 10, color: '#7A7670', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

function MobileStatusBar() {
  return (
    <div style={{ padding: '12px 24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: '#F0EDE8' }}>9:41</span>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A84C' }}>SkillSwap</div>
      <div style={{ width: 14, height: 7, border: '1px solid rgba(255,255,255,0.4)', borderRadius: 2, position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 1, right: 3, background: '#5DC8A5', borderRadius: 1 }} />
      </div>
    </div>
  )
}

function MobileBottomNav({ tabs, activeTab, switchTab }) {
  return (
    <div style={{ flexShrink: 0, background: 'rgba(10,10,10,0.97)', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', backdropFilter: 'blur(20px)' }}>
      {tabs.map(tab => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        return (
          <motion.button key={tab.id} onClick={() => switchTab(tab.id)} whileTap={{ scale: 0.88 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '10px 4px 8px', background: 'none', border: 'none', cursor: 'pointer', position: 'relative', gap: 4 }}>
            <AnimatePresence>
              {isActive && (
                <motion.div layoutId="pill-mobile"
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }}
                  style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 28, height: 2, background: '#C9A84C' }}
                />
              )}
            </AnimatePresence>
            <motion.div animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -1 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
              <Icon active={isActive} size={22} />
            </motion.div>
            <span style={{ fontSize: 10, letterSpacing: '0.06em', color: isActive ? '#C9A84C' : '#555', textTransform: 'uppercase' }}>{tab.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

function HomeIcon({ active, size=22 })    { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#C9A84C':'#555'} strokeWidth="1.5" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> }
function SearchIcon({ active, size=22 })  { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#C9A84C':'#555'} strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> }
function ChatIcon({ active, size=22 })    { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#C9A84C':'#555'} strokeWidth="1.5" strokeLinecap="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> }
function SkillsIcon({ active, size=22 })  { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#C9A84C':'#555'} strokeWidth="1.5" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> }
function ProfileIcon({ active, size=22 }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#C9A84C':'#555'} strokeWidth="1.5" strokeLinecap="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> }
