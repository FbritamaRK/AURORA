import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
// Peralihan antar section: pita aurora yang bergeser mengikuti scroll
export default function Wave({ flip }) {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], flip ? ['-25%', '0%'] : ['0%', '-25%'])
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none relative -my-20 h-56 overflow-hidden">
      <motion.svg style={{ x }} className="h-full w-[140%] blur-md" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <defs><linearGradient id="w"><stop stopColor="#6EE7B7" stopOpacity="0"/><stop offset=".4" stopColor="#6EE7B7" stopOpacity=".45"/><stop offset=".7" stopColor="#A78BFA" stopOpacity=".4"/><stop offset="1" stopColor="#8DD8F5" stopOpacity="0"/></linearGradient></defs>
        {[0, 25, 50].map(y => <path key={y} transform={`translate(0 ${y})`} d="M0 90C240 10 480 170 720 90S1200 10 1440 90" fill="none" stroke="url(#w)" strokeWidth={24 - y / 3}/>)}
      </motion.svg>
    </div>
  )
}
