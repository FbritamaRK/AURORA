import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
export default function Tagline() {
  const ref = useRef()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(p, [0, .5, 1], ['-8%', '0%', '4%']), x2 = useTransform(p, [0, .5, 1], ['8%', '0%', '-4%'])
  const opacity = useTransform(p, [.1, .35, .7, .9], [0, 1, 1, 0]), draw = useTransform(p, [.15, .6], [0, 1])
  return (
    <section ref={ref} className="relative overflow-clip px-6 py-48 text-center">
      <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-40">
        <defs><linearGradient id="tg"><stop stopColor="#6EE7B7" stopOpacity="0"/><stop offset=".5" stopColor="#8DD8F5"/><stop offset="1" stopColor="#A78BFA" stopOpacity="0"/></linearGradient></defs>
        <motion.path d="M0 140C300 200 480 20 760 90S1180 180 1440 40" fill="none" stroke="url(#tg)" strokeWidth="1.5" style={{ pathLength: draw }}/>
      </svg>
      <motion.p style={{ opacity }} className="relative">
        <motion.span style={{ x: x1 }} className="block text-3xl tracking-tight text-snow/80 sm:text-6xl">The sky never repeats itself.</motion.span>
        <motion.span style={{ x: x2 }} className="mt-3 block bg-linear-to-r from-aurora via-ice to-violet bg-clip-text pb-2 font-serif text-5xl text-transparent sm:text-8xl">Be there when it dances.</motion.span>
      </motion.p>
    </section>
  )
}
