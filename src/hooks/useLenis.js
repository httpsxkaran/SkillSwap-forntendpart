import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenis() {
  useEffect(() => {
    let lenis

    try {
      ScrollTrigger.getAll().forEach(t => t.kill())
      gsap.ticker.lagSmoothing(0)

      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
      })

      lenis.on('scroll', ScrollTrigger.update)

      const tickerFn = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(tickerFn)

      return () => {
        gsap.ticker.remove(tickerFn)
        lenis.destroy()
      }
    } catch (e) {
      console.warn('Lenis init error:', e)
    }
  }, [])
}
