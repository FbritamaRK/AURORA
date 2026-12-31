import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
// Kartu kaca: miring mengikuti kursor, ada kilau dan bingkai warna-warni
export default function Glass({ children, className = '', ...props }) {
  const rx = useSpring(0), ry = useSpring(0), gx = useMotionValue(50), gy = useMotionValue(0)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.22), transparent 55%)`
  const move = (e) => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; rx.set((.5 - y) * 11); ry.set((x - .5) * 11); gx.set(x * 100); gy.set(y * 100) }
  return (
    <motion.div layout onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, borderRadius: 8 }} className={`rim p-px ${className}`} {...props}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-[7px] bg-navy/40 p-7 backdrop-blur-xl backdrop-saturate-150">{children}<motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0"/></div>
    </motion.div>
  )
}
