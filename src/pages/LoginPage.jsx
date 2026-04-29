import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { useApp } from '../context/AppContext'
import API from '../api/api'

export default function LoginPage() {
  const { login, setScreen } = useApp()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const containerRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    document.documentElement.style.overflow = 'auto'
    document.body.style.overflow = 'auto'
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 40, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', delay: 0.1 }
    )
    gsap.to(glowRef.current, { scale: 1.15, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    if (mode === 'signup' && !form.name) { setError('Please enter your name.'); return }
    setLoading(true)
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register'
      const body = mode === 'login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password }
      const { data } = await API.post(endpoint, body)
      login(data.user, data.token)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (m) => { setMode(m); setError(''); setForm({ name: '', email: '', password: '' }) }

  return (
    <div style={{ minHeight: '100vh', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', fontFamily: 'DM Sans, sans-serif' }}>
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        onClick={() => setScreen('landing')}
        style={{ position: 'absolute', top: 28, left: 48, background: 'none', border: 'none', color: '#7A7670', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
        onMouseEnter={e => gsap.to(e.currentTarget, { color: '#C9A84C', x: -3, duration: 0.2 })}
        onMouseLeave={e => gsap.to(e.currentTarget, { color: '#7A7670', x: 0, duration: 0.2 })}
      >
        ← <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, letterSpacing: '0.12em' }}>Skill<span style={{ color: '#C9A84C' }}>Swap</span></span>
      </motion.button>

      <div ref={glowRef} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div ref={containerRef} style={{ width: '100%', maxWidth: 440, opacity: 0 }}>
        <div style={{ background: '#111111', border: '1px solid rgba(201,168,76,0.15)', padding: '52px 48px' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ width: 40, height: 1, background: 'rgba(201,168,76,0.4)', margin: '0 auto 20px' }} />
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 300, color: '#F0EDE8', marginBottom: 8 }}>
              {mode === 'login' ? 'Welcome back' : 'Join SkillSwap'}
            </h1>
            <p style={{ fontSize: 13, color: '#7A7670' }}>
              {mode === 'login' ? 'Sign in to your account' : 'Create your free account'}
            </p>
          </div>

          {/* Toggle */}
          <div style={{ display: 'flex', background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 32, position: 'relative' }}>
            <motion.div
              animate={{ x: mode === 'login' ? 0 : '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'absolute', top: 0, left: 0, width: '50%', height: '100%', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.25)', pointerEvents: 'none' }}
            />
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => switchMode(m)}
                style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', color: mode === m ? '#C9A84C' : '#7A7670', transition: 'color 0.3s', position: 'relative', zIndex: 1 }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AnimatePresence>
              {mode === 'signup' && (
                <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}>
                  <InputField label="Full Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} placeholder="Your full name" />
                </motion.div>
              )}
            </AnimatePresence>
            <InputField label="Email" type="email" value={form.email} onChange={v => setForm(p => ({ ...p, email: v }))} placeholder="you@example.com" />
            <InputField label="Password" type="password" value={form.password} onChange={v => setForm(p => ({ ...p, password: v }))} placeholder="••••••••" />

            {error && <p style={{ fontSize: 12, color: '#E24B4A', letterSpacing: '0.03em' }}>{error}</p>}

            <motion.button type="submit" whileHover={{ backgroundColor: '#E8C96A' }} whileTap={{ scale: 0.98 }} disabled={loading}
              style={{ marginTop: 8, padding: '16px', background: loading ? 'rgba(201,168,76,0.5)' : '#C9A84C', color: '#080808', border: 'none', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'background 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              {loading ? <LoadingDots /> : (mode === 'login' ? 'Sign In' : 'Create Account')}
            </motion.button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '28px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontSize: 11, color: '#7A7670', letterSpacing: '0.1em' }}>or continue with</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {['Google', 'GitHub'].map(p => (
              <button key={p}
                style={{ padding: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA', fontSize: 12, letterSpacing: '0.06em', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.color = '#F0EDE8' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#B8B3AA' }}
              >{p}</button>
            ))}
          </div>
        </div>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#7A7670', marginTop: 20, letterSpacing: '0.06em' }}>
          By continuing you agree to our <span style={{ color: '#C9A84C', cursor: 'pointer' }}>Terms</span> & <span style={{ color: '#C9A84C', cursor: 'pointer' }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  )
}

function InputField({ label, type = 'text', value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 8 }}>{label}</label>
      <input type={type} value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: '100%', padding: '13px 16px', background: '#0d0d0d', border: `1px solid ${focused ? 'rgba(201,168,76,0.45)' : 'rgba(255,255,255,0.07)'}`, color: '#F0EDE8', fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
      />
    </div>
  )
}

function LoadingDots() {
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {[0,1,2].map(i => (
        <motion.div key={i} animate={{ opacity: [0.3,1,0.3], y: [0,-4,0] }} transition={{ duration: 0.8, delay: i*0.15, repeat: Infinity }}
          style={{ width: 5, height: 5, borderRadius: '50%', background: '#080808' }} />
      ))}
    </div>
  )
}
