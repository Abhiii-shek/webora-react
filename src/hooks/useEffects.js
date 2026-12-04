import { useEffect } from 'react'

// Scroll progress, wireframe wipe, cursor glow, magnetic buttons and reveals
export default function useEffects() {
  useEffect(() => {
    const $ = (id) => document.getElementById(id)
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ac = new AbortController()
    const opts = { passive: true, signal: ac.signal }

    const onScroll = () => {
      const h = document.documentElement
      $('prog').style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - innerHeight) || 0})`
      const r = $('work').getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))
      $('frame').style.setProperty('--p', calm ? '100%' : `${8 + p * 100}%`)
    }
    addEventListener('scroll', onScroll, opts)
    addEventListener('resize', onScroll, opts)
    onScroll()

    if (!calm && matchMedia('(pointer: fine)').matches) {
      addEventListener('pointermove', (e) => {
        $('glow').animate({ translate: `${e.clientX}px ${e.clientY}px` }, { duration: 900, fill: 'forwards' })
      }, opts)
      document.querySelectorAll('.mag').forEach((b) => {
        b.addEventListener('pointermove', (e) => {
          const r = b.getBoundingClientRect()
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`
        }, opts)
        b.addEventListener('pointerleave', () => { b.style.translate = '' }, opts)
      })
    }

    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.2 },
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))

    return () => { ac.abort(); io.disconnect() }
  }, [])
}
