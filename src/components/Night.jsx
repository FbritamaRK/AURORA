import { useEffect, useRef } from 'react'
import Comet from './Comet'
// Langit malam di belakang konten: bintang acak yang berkelip dan berputar pelan (seperti rotasi bumi)
export default function Night() {
  const ref = useRef()
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, R, stars, frame, visible = true
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = Math.hypot(w / 2, h * 1.25) // pusat putaran di atas layar
      stars = Array.from({ length: Math.min(900, Math.round(R * R * Math.PI / 6500)) }, () => ({
        r: Math.sqrt(Math.random()) * R, a: Math.random() * Math.PI * 2, size: Math.random() * 1.2 + .3,
        speed: Math.random() * 1.8 + .5, phase: Math.random() * 7, glow: Math.random() < .12,
      }))
      draw(performance.now())
    }
    const draw = (now) => {
      const t = now / 1000, turn = still ? 0 : t * .0025
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const x = w / 2 + Math.cos(s.a + turn) * s.r, y = -h * .25 + Math.sin(s.a + turn) * s.r
        if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue
        ctx.globalAlpha = still ? .5 : .15 + .75 * (.5 + .5 * Math.sin(t * s.speed + s.phase)) ** (s.glow ? 3 : 1)
        ctx.fillStyle = s.glow ? '#8DD8F5' : '#fff'
        ctx.beginPath(); ctx.arc(x, y, s.glow ? s.size + .7 : s.size, 0, Math.PI * 2); ctx.fill()
      }
    }
    const loop = (now) => { if (visible) draw(now); frame = requestAnimationFrame(loop) }
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    seen.observe(canvas); resize(); addEventListener('resize', resize)
    if (!still) frame = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(frame); seen.disconnect(); removeEventListener('resize', resize) }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={ref} className="h-full w-full"/>
      <Comet min={2} max={6}/>
      <Comet min={5} max={11}/>
    </div>
  )
}
