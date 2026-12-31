import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Compass, ShieldCheck, Camera, Headphones } from 'lucide-react'
const items = [
 [Compass,'Expert Guides','Guides who know the routes and the night sky.',['Route planning','Sky watching']],
 [ShieldCheck,'Safe Travel','Trip planning with clear safety information.',['Weather updates','Clear briefing']],
 [Camera,'Unforgettable Moments','Time and help to capture the experience.',['Photo tips','Unhurried stops']],
 [Headphones,'Customer Support','An easy way to reach our team.',['WhatsApp','Before and during trip']],
]
export default function WhyUs() {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  return (
    <section ref={ref} className="wrap !max-w-7xl grid gap-12 lg:grid-cols-2">
      <div className="h-fit lg:sticky lg:top-32">
        <h2 className="text-5xl sm:text-6xl">Why choose us</h2><p className="mt-4 text-snow/70">From the first message to the flight home.</p>
        <div aria-hidden="true" className="relative mt-12 hidden size-80 lg:block">
          <motion.div style={{ rotate }} className="absolute inset-0 rounded-full border border-dashed border-aurora/50"><span className="absolute -top-2 left-1/2 size-4 rounded-full bg-aurora shadow-[0_0_24px_#6EE7B7]"/></motion.div>
          <motion.div style={{ rotate: useTransform(rotate, r => -r) }} className="absolute inset-10 rounded-full rim p-px"><div className="size-full rounded-full bg-navy"/></motion.div>
          <motion.div style={{ rotate }} className="absolute inset-0 grid place-items-center text-aurora"><Compass size={110} strokeWidth={.6}/></motion.div>
        </div>
      </div>
      <ol className="relative space-y-24 pl-12 lg:py-24">
        <span className="absolute left-3 top-0 h-full w-px bg-snow/15"/><motion.span style={{ scaleY: scrollYProgress }} className="absolute left-3 top-0 h-full w-px origin-top bg-linear-to-b from-aurora via-ice to-violet"/>
        {items.map(([Icon, title, desc, chips], n) => (
          <motion.li key={title} initial={{ opacity: 0, x: 80, filter: 'blur(10px)' }} whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }} viewport={{ amount: .5, once: true }} transition={{ duration: .7 }} className="relative">
            <span className="absolute -left-12 top-1 grid size-6 place-items-center rounded-full border border-aurora bg-navy text-[10px]">{n + 1}</span>
            <Icon size={56} strokeWidth={1} className="text-aurora drop-shadow-[0_0_14px_currentColor]"/>
            <h3 className="mt-5 text-4xl">{title}</h3><p className="mt-3 text-lg text-snow/75">{desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">{chips.map(c => <span key={c} className="rounded-full bg-snow/10 px-3 py-1 text-xs">{c}</span>)}</div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
