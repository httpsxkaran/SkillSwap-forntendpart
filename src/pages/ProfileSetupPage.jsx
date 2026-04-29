import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { useApp } from '../context/AppContext'
import API from '../api/api'

const SKILL_SUGGESTIONS = [
  'React','Python','Guitar','Photography','Graphic Design','Video Editing',
  'Spanish','French','Japanese','Yoga','Data Science','UI/UX Design',
  'Excel','Drawing','Writing','Music Production','Public Speaking','Cooking',
  'Machine Learning','Figma','After Effects','3D Modeling','SEO','Finance',
]
const STEPS = ['About You', 'Skills You Offer', 'Skills to Learn', 'Avatar']
const AVATAR_COLORS = ['#C9A84C','#5B8DEF','#E85D75','#5DC8A5','#B07FD4','#EF8B4A']

export default function ProfileSetupPage() {
  const { completeSetup, user } = useApp()
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [profile, setProfile] = useState({
    username: user?.username || '',
    bio: '', location: '',
    email: user?.email || '',
    skillsOffer: [], skillsWant: [],
    avatarColor: '#C9A84C',
  })
  const progressRef = useRef(null)

  useEffect(() => {
    document.documentElement.style.overflow = 'auto'
    document.body.style.overflow = 'auto'
    gsap.fromTo('.setup-card', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' })
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (progressRef.current) {
      gsap.to(progressRef.current, { width: `${(step / (STEPS.length - 1)) * 100}%`, duration: 0.5, ease: 'power2.out' })
    }
  }, [step])

  const animateStep = (dir, fn) => {
    gsap.to('.setup-card', { x: dir * -28, opacity: 0, duration: 0.18, ease: 'power2.in', onComplete: () => {
      fn()
      gsap.fromTo('.setup-card', { x: dir * 28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }})
  }

  const next = async () => {
    if (step < STEPS.length - 1) {
      animateStep(1, () => setStep(s => s + 1))
    } else {
      // Final step — save to backend
      setSaving(true)
      setError('')
      try {
        const { data } = await API.put('/users/profile', {
          username: profile.username,
          bio: profile.bio,
          location: profile.location,
          skillsOffer: profile.skillsOffer,
          skillsWant: profile.skillsWant,
          avatarColor: profile.avatarColor,
        })
        completeSetup(data.user)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to save profile. Try again.')
        setSaving(false)
      }
    }
  }

  const back = () => { if (step > 0) animateStep(-1, () => setStep(s => s - 1)) }

  const canNext = () => {
    if (step === 0) return profile.username.trim().length > 2
    if (step === 1) return profile.skillsOffer.length > 0
    if (step === 2) return profile.skillsWant.length > 0
    return true
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%', background: '#080808', fontFamily: 'DM Sans, sans-serif', padding: '40px 16px 80px', boxSizing: 'border-box' }}>
      <div style={{ position: 'fixed', top: '20%', left: '50%', transform: 'translate(-50%,0)', width: '60vw', height: '60vw', maxWidth: 600, maxHeight: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            <span style={{ color: '#C9A84C' }}>Skill</span><span style={{ color: '#F0EDE8' }}>Swap</span>
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            {STEPS.map((s, i) => (
              <span key={s} style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: i <= step ? '#C9A84C' : '#3a3830', transition: 'color 0.4s' }}>{s}</span>
            ))}
          </div>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', position: 'relative' }}>
            <div ref={progressRef} style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'linear-gradient(to right, #7A5E28, #C9A84C)', width: '0%' }} />
            {STEPS.map((_, i) => (
              <div key={i} style={{ position: 'absolute', top: '50%', left: `${(i / (STEPS.length - 1)) * 100}%`, transform: 'translate(-50%,-50%)', width: 10, height: 10, borderRadius: '50%', background: i <= step ? '#C9A84C' : '#1e1c17', border: `1px solid ${i <= step ? '#C9A84C' : 'rgba(255,255,255,0.1)'}`, transition: 'all 0.4s' }} />
            ))}
          </div>
        </div>

        <div className="setup-card" style={{ background: '#111111', border: '1px solid rgba(201,168,76,0.15)', padding: '48px' }}>
          {step === 0 && <StepAbout profile={profile} setProfile={setProfile} />}
          {step === 1 && <SkillStep title="Skills You Offer" subtitle="What can you teach? Add up to 10 skills." field="skillsOffer" profile={profile} setProfile={setProfile} />}
          {step === 2 && <SkillStep title="Skills You Want to Learn" subtitle="What do you want to learn? This helps us find matches." field="skillsWant" profile={profile} setProfile={setProfile} />}
          {step === 3 && <StepAvatar profile={profile} setProfile={setProfile} />}

          {error && <p style={{ fontSize: 12, color: '#E24B4A', marginTop: 12, textAlign: 'center' }}>{error}</p>}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 36, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <button onClick={back} disabled={step === 0}
              style={{ background: 'none', border: 'none', color: step === 0 ? '#2a2824' : '#7A7670', fontSize: 13, letterSpacing: '0.08em', cursor: step === 0 ? 'default' : 'pointer', transition: 'color 0.2s', padding: '8px 0', fontFamily: 'DM Sans, sans-serif' }}
              onMouseEnter={e => { if (step > 0) e.currentTarget.style.color = '#C9A84C' }}
              onMouseLeave={e => { if (step > 0) e.currentTarget.style.color = '#7A7670' }}
            >← Back</button>

            <div style={{ display: 'flex', gap: 6 }}>
              {STEPS.map((_, i) => (
                <div key={i} style={{ width: i === step ? 22 : 6, height: 6, borderRadius: 3, background: i === step ? '#C9A84C' : i < step ? 'rgba(201,168,76,0.35)' : 'rgba(255,255,255,0.1)', transition: 'all 0.3s' }} />
              ))}
            </div>

            <motion.button onClick={next} disabled={!canNext() || saving}
              whileHover={canNext() ? { backgroundColor: '#E8C96A' } : {}}
              whileTap={canNext() ? { scale: 0.97 } : {}}
              style={{ padding: '12px 32px', background: canNext() && !saving ? '#C9A84C' : 'rgba(201,168,76,0.15)', color: canNext() && !saving ? '#080808' : '#555', border: 'none', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600, cursor: canNext() && !saving ? 'pointer' : 'not-allowed', transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif' }}
            >{saving ? 'Saving...' : step === STEPS.length - 1 ? 'Launch →' : 'Continue →'}</motion.button>
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: 14, fontSize: 11, color: '#3a3830' }}>Step {step + 1} of {STEPS.length}</p>
      </div>
    </div>
  )
}

function StepAbout({ profile, setProfile }) {
  return (
    <div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 300, color: '#F0EDE8', marginBottom: 4 }}>Tell us about you</h2>
      <p style={{ fontSize: 13, color: '#7A7670', marginBottom: 28 }}>This is your public profile on SkillSwap</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Field label="Username" value={profile.username} onChange={v => setProfile(p => ({...p, username: v}))} placeholder="@yourname" />
        <Field label="Email" type="email" value={profile.email} onChange={v => setProfile(p => ({...p, email: v}))} placeholder="you@example.com" />
        <Field label="Location" value={profile.location} onChange={v => setProfile(p => ({...p, location: v}))} placeholder="Mumbai, India" />
        <div />
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 8 }}>Bio</label>
          <textarea value={profile.bio} onChange={e => setProfile(p => ({...p, bio: e.target.value}))} placeholder="A short intro about yourself..." rows={3}
            style={{ width: '100%', padding: '12px 14px', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.07)', color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', resize: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
            onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.45)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
          />
        </div>
      </div>
    </div>
  )
}

function SkillStep({ title, subtitle, field, profile, setProfile }) {
  const [input, setInput] = useState('')
  const selected = profile[field]
  const add = (skill) => {
    if (!selected.includes(skill) && selected.length < 10) setProfile(p => ({ ...p, [field]: [...p[field], skill] }))
    setInput('')
  }
  const remove = (skill) => setProfile(p => ({ ...p, [field]: p[field].filter(s => s !== skill) }))
  const filtered = SKILL_SUGGESTIONS.filter(s => !selected.includes(s) && (input === '' || s.toLowerCase().includes(input.toLowerCase())))

  return (
    <div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 300, color: '#F0EDE8', marginBottom: 4 }}>{title}</h2>
      <p style={{ fontSize: 13, color: '#7A7670', marginBottom: 24 }}>{subtitle}</p>
      <input value={input} onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && input.trim()) add(input.trim()) }}
        placeholder="Type a skill or pick below..."
        style={{ width: '100%', padding: '12px 14px', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.07)', color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', boxSizing: 'border-box', marginBottom: 14, transition: 'border-color 0.2s' }}
        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.45)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
        {filtered.slice(0, 18).map(skill => (
          <button key={skill} onClick={() => add(skill)}
            style={{ padding: '5px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA', fontSize: 12, cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = '#C9A84C' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#B8B3AA' }}
          >{skill}</button>
        ))}
      </div>
      {selected.length > 0 && (
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 10 }}>Selected ({selected.length}/10)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            <AnimatePresence>
              {selected.map(skill => (
                <motion.div key={skill} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '6px 12px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', fontSize: 12, color: '#C9A84C' }}>
                  {skill} <span onClick={() => remove(skill)} style={{ cursor: 'pointer', opacity: 0.6 }}>×</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  )
}

function StepAvatar({ profile, setProfile }) {
  const initials = profile.username ? profile.username.slice(0, 2).toUpperCase() : 'SK'
  return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 300, color: '#F0EDE8', marginBottom: 4 }}>Choose your look</h2>
      <p style={{ fontSize: 13, color: '#7A7670', marginBottom: 32 }}>Pick an accent colour for your avatar</p>
      <motion.div style={{ width: 90, height: 90, borderRadius: '50%', background: profile.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', fontSize: 30, fontWeight: 500, color: '#080808', fontFamily: 'Cormorant Garamond, serif' }}
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >{initials}</motion.div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
        {AVATAR_COLORS.map(c => (
          <motion.div key={c} onClick={() => setProfile(p => ({...p, avatarColor: c}))}
            whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
            style={{ width: 38, height: 38, borderRadius: '50%', background: c, cursor: 'pointer', border: profile.avatarColor === c ? '3px solid #F0EDE8' : '3px solid transparent', transition: 'border 0.2s', boxSizing: 'border-box' }}
          />
        ))}
      </div>
      <p style={{ fontSize: 13, color: '#7A7670' }}>You'll appear as <span style={{ color: '#C9A84C' }}>@{profile.username || 'you'}</span></p>
    </div>
  )
}

function Field({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 7 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '12px 14px', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.07)', color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.45)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
      />
    </div>
  )
}
