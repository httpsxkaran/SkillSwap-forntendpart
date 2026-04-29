import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useScroll, useMotionValueEvent } from 'framer-motion'

const LINKS = ['Browse', 'How it Works', 'Community', 'Blog']

export default function Navbar({ onJoin }) {
  const [scrolled, setScrolled] = useState(false)
  const firstScrollFired = useRef(false)
  const prevScrollY = useRef(0)
  const { scrollY } = useScroll()

  const navRef = useRef(null)
  const lineRef = useRef(null)
  const logoRef = useRef(null)
  const linksRef = useRef([])
  const ctaRef = useRef(null)

  // Mount animation — runs once after DOM is ready
  useEffect(() => {
    const nav = navRef.current
    const logo = logoRef.current
    const links = linksRef.current
    const cta = ctaRef.current
    if (!nav || !logo || !links.length || !cta) return

    // Set initial hidden states
    gsap.set(nav,   { y: -80, opacity: 0 })
    gsap.set(logo,  { opacity: 0, letterSpacing: '0.5em' })
    gsap.set(links, { opacity: 0, y: -16 })
    gsap.set(cta,   { opacity: 0, scale: 0.88 })

    const tl = gsap.timeline({ delay: 0.2 })
    tl.to(nav,   { y: 0, opacity: 1, duration: 0.85, ease: 'power4.out' })
    tl.to(logo,  { opacity: 1, letterSpacing: '0.15em', duration: 0.9, ease: 'power3.out' }, 0.15)
    tl.to(links, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, 0.32)
    tl.to(cta,   { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.58)
  }, [])

  // Scroll behaviour
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = prevScrollY.current

    // Hide/show navbar
    if (latest > 120 && latest > prev + 3) {
      gsap.to(navRef.current, { y: -90, duration: 0.45, ease: 'power3.in', overwrite: true })
    } else if (latest < prev - 3) {
      gsap.to(navRef.current, { y: 0, duration: 0.55, ease: 'power3.out', overwrite: true })
    }

    // Background blur state
    setScrolled(latest > 60)

    // First scroll dramatic effect — fires once
    if (!firstScrollFired.current && latest > 6) {
      firstScrollFired.current = true
      fireFirstScrollEffect()
    }

    prevScrollY.current = latest
  })

  function fireFirstScrollEffect() {
    const line = lineRef.current
    const logo = logoRef.current
    const links = linksRef.current
    const cta = ctaRef.current
    if (!line || !logo) return

    const tl = gsap.timeline()

    // 1. Gold sweep line races left → right → disappears
    tl.fromTo(line,
      { scaleX: 0, transformOrigin: 'left center', opacity: 1 },
      { scaleX: 1, duration: 0.45, ease: 'power4.out' }
    )
    tl.to(line,
      { scaleX: 0, transformOrigin: 'right center', duration: 0.3, ease: 'power2.in' },
      '+=0.06'
    )

    // 2. Logo flashes brighter
    tl.to(logo,
      { filter: 'brightness(2.2)', duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1 },
      0.04
    )

    // 3. Links micro-bounce
    if (links.length) {
      tl.to(links,
        { y: -5, duration: 0.18, ease: 'power2.out', stagger: 0.05, yoyo: true, repeat: 1 },
        0.08
      )
    }

    // 4. CTA button gold glow pulse
    if (cta) {
      tl.to(cta,
        { boxShadow: '0 0 18px rgba(201,168,76,0.65)', duration: 0.28, ease: 'power2.out', yoyo: true, repeat: 1 },
        0.12
      )
    }
  }

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 48px',
        background: scrolled ? 'rgba(8,8,8,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'background 0.4s, border-bottom 0.4s',
        // opacity starts at 0 via gsap.set — no flash
        opacity: 0,
      }}
    >
      {/* Sweep line */}
      <div ref={lineRef} style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(to right, transparent, #E8C96A 30%, #C9A84C 50%, #E8C96A 70%, transparent)',
        transform: 'scaleX(0)', pointerEvents: 'none',
      }} />

      {/* Logo */}
      <div
        ref={logoRef}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, letterSpacing: '0.5em', textTransform: 'uppercase', cursor: 'pointer', opacity: 0 }}
        onMouseEnter={() => gsap.to(logoRef.current, { letterSpacing: '0.22em', duration: 0.35, ease: 'power2.out' })}
        onMouseLeave={() => gsap.to(logoRef.current, { letterSpacing: '0.15em', duration: 0.35, ease: 'power2.out' })}
      >
        <span style={{ color: '#C9A84C' }}>Skill</span>
        <span style={{ color: '#F0EDE8' }}>Swap</span>
      </div>

      {/* Links */}
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none', margin: 0, padding: 0 }}>
        {LINKS.map((item, i) => (
          <li key={item} ref={el => linksRef.current[i] = el} style={{ opacity: 0 }}>
            <a
              href="#"
              style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B8B3AA', textDecoration: 'none', fontFamily: 'DM Sans, sans-serif', display: 'inline-block' }}
              onMouseEnter={e => gsap.to(e.currentTarget, { color: '#C9A84C', y: -2, duration: 0.18 })}
              onMouseLeave={e => gsap.to(e.currentTarget, { color: '#B8B3AA', y: 0, duration: 0.18 })}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        ref={ctaRef}
        style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.55)', padding: '10px 24px', background: 'transparent', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', opacity: 0 }}
        onMouseEnter={e => gsap.to(e.currentTarget, { backgroundColor: '#C9A84C', color: '#080808', scale: 1.04, duration: 0.22 })}
        onMouseLeave={e => gsap.to(e.currentTarget, { backgroundColor: 'transparent', color: '#C9A84C', scale: 1, duration: 0.22 })}
        onClick={onJoin}
      >
        Join Free
      </button>
    </nav>
  )
}
