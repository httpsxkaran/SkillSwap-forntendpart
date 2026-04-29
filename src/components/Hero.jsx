import React, { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.3 } },
}

const stats = [
  { number: '12K+', label: 'Active Members' },
  { number: '340+', label: 'Skill Categories' },
  { number: '8,200', label: 'Swaps Completed' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const glowMainRef = useRef(null)
  const glowSideRefs = useRef([])
  const gridRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Only GSAP for parallax background layers — NOT for content visibility
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (glowMainRef.current) {
        gsap.to(glowMainRef.current, {
          y: -200, ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
      }
      glowSideRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.to(el, {
          y: i === 0 ? -120 : -90, ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.4 },
        })
      })
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          y: -60, ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 2 },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

      {/* BG layers */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div ref={glowMainRef} style={{ position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)', width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.13) 0%, transparent 65%)', filter: 'blur(55px)', willChange: 'transform' }} />
        <div ref={el => glowSideRefs.current[0] = el} style={{ position: 'absolute', bottom: 60, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)', filter: 'blur(65px)', willChange: 'transform' }} />
        <div ref={el => glowSideRefs.current[1] = el} style={{ position: 'absolute', bottom: 120, right: -40, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(100,70,200,0.07) 0%, transparent 70%)', filter: 'blur(65px)', willChange: 'transform' }} />
        <svg ref={gridRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '120%', top: '-10%', opacity: 0.03 }} xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M 80 0 L 0 0 0 80" fill="none" stroke="#C9A84C" strokeWidth="0.5" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.035, pointerEvents: 'none' }}>
          <line x1="0" y1="100%" x2="38%" y2="0" stroke="#C9A84C" strokeWidth="0.5" />
          <line x1="100%" y1="100%" x2="62%" y2="0" stroke="#C9A84C" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Content — Framer Motion handles ALL visibility animations */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, position: 'relative', zIndex: 10, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '128px 48px 80px', willChange: 'transform, opacity' }}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
          <span style={{ display: 'block', width: 44, height: 1, background: 'rgba(201,168,76,0.45)' }} />
          <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>Exchange Knowledge. Grow Together.</span>
          <span style={{ display: 'block', width: 44, height: 1, background: 'rgba(201,168,76,0.45)' }} />
        </motion.div>

        {/* Title */}
        <motion.h1 variants={fadeUp} style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(56px, 9vw, 108px)', lineHeight: 1.03, letterSpacing: '-0.015em', marginBottom: 28, maxWidth: 1000 }}>
          Trade Your Skills.<br />
          <em style={{ color: '#C9A84C', fontStyle: 'italic' }}>Unlock New Ones.</em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p variants={fadeUp} style={{ color: '#B8B3AA', fontWeight: 300, fontSize: 16, lineHeight: 1.8, maxWidth: 500, marginBottom: 52, fontFamily: 'DM Sans, sans-serif' }}>
          A curated platform where talented people exchange expertise — no money, no middlemen. Just meaningful, human-to-human learning.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={fadeUp} style={{ display: 'flex', gap: 16, marginBottom: 80 }}>
          <motion.button whileHover={{ backgroundColor: '#E8C96A', scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ background: '#C9A84C', color: '#080808', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, padding: '16px 44px', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'background 0.2s' }}>
            Start Swapping
          </motion.button>
          <motion.button whileHover={{ borderColor: 'rgba(201,168,76,0.5)', color: '#F0EDE8' }} whileTap={{ scale: 0.97 }}
            style={{ background: 'transparent', color: '#B8B3AA', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '16px 44px', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s' }}>
            Explore Skills
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp} style={{ display: 'flex', gap: 64, paddingTop: 48, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1 }} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 40, fontWeight: 500, color: '#C9A84C', lineHeight: 1, marginBottom: 8 }}>{s.number}</div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7670', fontFamily: 'DM Sans, sans-serif' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 20 }}>
        <span style={{ fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#7A7670' }}>Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, #7A5E28, transparent)' }} />
      </motion.div>
    </section>
  )
}
